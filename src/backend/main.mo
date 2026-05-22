import OutCall "mo:caffeineai-http-outcalls/outcall";
import Text "mo:core/Text";
import Error "mo:core/Error";
import Blob "mo:core/Blob";
import Nat64 "mo:core/Nat64";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import UserTypes "types/user";
import UserApiMixin "mixins/user-api";

actor {

    // ─── User state ───────────────────────────────────────────────────────────────────
  let userProfiles : Map.Map<Principal, UserTypes.UserProfile> = Map.empty();
  let userSettings : Map.Map<Principal, UserTypes.UserSettings> = Map.empty();
  include UserApiMixin(userProfiles, userSettings);

  // ─── Search / AI browsing state ─────────────────────────────────────────────
  var braveApiKey : Text = "";

  // ─── Brave API key management ────────────────────────────────────────────────

  public shared ({ caller = _ }) func setBraveApiKey(key : Text) : async () {
    braveApiKey := key;
  };

  public query func getBraveApiKey() : async Text {
    let k = braveApiKey;
    if (k.size() == 0) "" else "BSK-" # k.chars().foldLeft("", func (acc, _) = acc # "*");
  };

  // ─── webSearch ───────────────────────────────────────────────────────────────

  public func webSearch(searchQuery : Text) : async Text {
    let key = braveApiKey;
    if (key.size() == 0) {
      return "{\"error\":\"Brave API key not set. Add it in Settings > API Keys.\"}";
    };
    let url = "https://api.search.brave.com/res/v1/web/search?q=" # searchQuery # "&count=5";
    try {
      await OutCall.httpGetRequest(
        url,
        [
          { name = "Accept"; value = "application/json" },
          { name = "Accept-Encoding"; value = "gzip" },
          { name = "X-Subscription-Token"; value = key },
        ],
        transform,
      );
    } catch (e) {
      "{\"error\":\"" # e.message() # "\"}";
    };
  };

  // ─── imageSearch ─────────────────────────────────────────────────────────────

  public func imageSearch(searchQuery : Text) : async Text {
    let key = braveApiKey;
    if (key.size() == 0) {
      return "{\"error\":\"Brave API key not set. Add it in Settings > API Keys.\"}";
    };
    let url = "https://api.search.brave.com/res/v1/images/search?q=" # searchQuery # "&count=8";
    try {
      await OutCall.httpGetRequest(
        url,
        [
          { name = "Accept"; value = "application/json" },
          { name = "Accept-Encoding"; value = "gzip" },
          { name = "X-Subscription-Token"; value = key },
        ],
        transform,
      );
    } catch (e) {
      "{\"error\":\"" # e.message() # "\"}";
    };
  };

  // ─── fetchPageContent ─────────────────────────────────────────────────────────

  public func fetchPageContent(pageUrl : Text) : async Text {
    if (pageUrl.size() == 0) {
      return "{\"error\":\"URL must not be empty\"}";
    };
    try {
      let body = await OutCall.httpGetRequest(
        pageUrl,
        [{ name = "Accept"; value = "text/html,application/xhtml+xml,text/plain" }],
        transform,
      );
      if (body.size() <= 5000) body
      else body.chars().foldLeft("", func (acc, c) = if (acc.size() < 5000) acc # Text.fromChar(c) else acc);
    } catch (e) {
      "{\"error\":\"" # e.message() # "\"}";
    };
  };

// ─── Types ───────────────────────────────────────────────────────────────────

  public type DeployResult = {
    url          : Text;
    deploymentId : Text;
    status       : Text;
    logs         : Text;
    error        : Text;
  };

  public type RollbackResult = {
    success : Bool;
    message : Text;
  };

  public type ValidateResult = {
    valid    : Bool;
    username : Text;
    error    : Text;
  };

  // ─── Helpers ─────────────────────────────────────────────────────────────────

  func emptyDeploy(err : Text) : DeployResult = {
    url          = "";
    deploymentId = "";
    status       = "error";
    logs         = "";
    error        = err;
  };

  func bearerHeader(token : Text) : [OutCall.Header] = [
    { name = "Authorization"; value = "Bearer " # token },
    { name = "Content-Type";  value = "application/json" },
  ];

  // Required transform function for http outcalls
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Extract a JSON string value for a given key from a naive response body.
  // Works for flat string fields — good enough for the API responses we need.
  func extractField(body : Text, key : Text) : Text {
    let needle = "\"" # key # "\":\"";
    switch (body.split(#text needle).next()) {
      case null "";
      case (?_) {
        let parts = body.split(#text needle);
        ignore parts.next(); // skip everything before the key
        switch (parts.next()) {
          case null "";
          case (?after) {
            switch (after.split(#text "\"").next()) {
              case null "";
              case (?v) v;
            };
          };
        };
      };
    };
  };

  // IC management canister actor — used for arbitrary HTTP methods (PUT etc.)
  let ic : actor {
    http_request : shared {
      url             : Text;
      max_response_bytes : ?Nat64;
      headers         : [{ name : Text; value : Text }];
      body            : ?Blob;
      method          : { #get; #post; #head; #put; #delete };
      transform       : ?{
        function : shared query (OutCall.TransformationInput) -> async OutCall.TransformationOutput;
        context  : Blob;
      };
    } -> async { status : Nat16; headers : [{ name : Text; value : Text }]; body : Blob };
  } = actor "aaaaa-aa";

  // Helper: PUT a file to a Netlify deploy
  func putNetlifyFile(deployId : Text, path : Text, content : Text, token : Text) : async Bool {
    let url = "https://api.netlify.com/api/v1/deploys/" # deployId # "/files" # path;
    try {
      let resp = await ic.http_request({
        url             = url;
        max_response_bytes = ?Nat64.fromNat(4096);
        headers         = [
          { name = "Authorization"; value = "Bearer " # token },
          { name = "Content-Type";  value = "application/octet-stream" },
        ];
        body   = ?content.encodeUtf8();
        method = #put;
        transform = ?{
          function = transform;
          context  = Blob.fromArray([]);
        };
      });
      resp.status < 400;
    } catch (_) {
      false;
    };
  };

  // ─── deployToVercel ───────────────────────────────────────────────────────────

  public func deployToVercel(projectName : Text, vercelToken : Text) : async DeployResult {
    let body = "{\"name\":\"" # projectName # "\",\"target\":\"production\"}";
    try {
      let respBody = await OutCall.httpPostRequest(
        "https://api.vercel.com/v13/deployments",
        bearerHeader(vercelToken),
        body,
        transform,
      );
      let hasId = respBody.contains(#text "\"id\":");
      if (hasId) {
        let deployId     = extractField(respBody, "id");
        let deployUrl    = extractField(respBody, "url");
        let deployStatus = extractField(respBody, "readyState");
        {
          url          = if (deployUrl == "") "https://" # projectName # ".vercel.app" else "https://" # deployUrl;
          deploymentId = deployId;
          status       = if (deployStatus == "") "QUEUED" else deployStatus;
          logs         = "Deployment queued on Vercel.";
          error        = "";
        };
      } else {
        let errMsg = extractField(respBody, "message");
        emptyDeploy("Vercel error: " # (if (errMsg == "") respBody else errMsg));
      };
    } catch (e) {
      emptyDeploy("HTTP error: " # e.message());
    };
  };

  // ─── deployToNetlify ─────────────────────────────────────────────────────────

  public func deployToNetlify(siteName : Text, netlifyToken : Text) : async DeployResult {
    let body = "{\"name\":\"" # siteName # "\"}";
    try {
      let respBody = await OutCall.httpPostRequest(
        "https://api.netlify.com/api/v1/sites",
        bearerHeader(netlifyToken),
        body,
        transform,
      );
      let hasId = respBody.contains(#text "\"id\":");
      if (hasId) {
        let siteId  = extractField(respBody, "id");
        let siteUrl = extractField(respBody, "url");
        {
          url          = if (siteUrl == "") "https://" # siteName # ".netlify.app" else siteUrl;
          deploymentId = siteId;
          status       = "READY";
          logs         = "Site created on Netlify.";
          error        = "";
        };
      } else {
        let errMsg = extractField(respBody, "message");
        emptyDeploy("Netlify error: " # (if (errMsg == "") respBody else errMsg));
      };
    } catch (e) {
      emptyDeploy("HTTP error: " # e.message());
    };
  };

  // ─── deployFilesToNetlify ────────────────────────────────────────────────────
  //
  // Full file-upload flow:
  //   1. Create site  → POST /api/v1/sites         → site_id, default_domain
  //   2. Create deploy→ POST /api/v1/sites/{id}/deploys  → deploy_id
  //   3. Upload files → PUT  /api/v1/deploys/{id}/files/{path}  (× 3 files)
  //
  public func deployFilesToNetlify(
    siteName    : Text,
    netlifyToken: Text,
    indexHtml   : Text,
    cssContent  : Text,
    jsContent   : Text,
  ) : async DeployResult {
    // ── Step 1: create the site ───────────────────────────────────────────────
    let siteBody = "{\"name\":\"" # siteName # "\"}";
    let siteResp = try {
      await OutCall.httpPostRequest(
        "https://api.netlify.com/api/v1/sites",
        bearerHeader(netlifyToken),
        siteBody,
        transform,
      );
    } catch (e) {
      return emptyDeploy("Create site failed: " # e.message());
    };

    if (not siteResp.contains(#text "\"id\":")) {
      return emptyDeploy("Netlify rejected site creation: " # siteResp);
    };
    let siteId  = extractField(siteResp, "id");
    let siteUrl = extractField(siteResp, "ssl_url");
    let liveDomain = if (siteUrl == "") "https://" # siteName # ".netlify.app" else siteUrl;

    // ── Step 2: create a deploy with declared files ───────────────────────────
    // We use placeholder SHA1 values — Netlify will mark all files as "required"
    // and we then upload each one directly.
    let deployBody =
      "{\"files\":{" #
      "\"/index.html\":\"0000000000000000000000000000000000000001\"," #
      "\"/style.css\":\"0000000000000000000000000000000000000002\"," #
      "\"/app.js\":\"0000000000000000000000000000000000000003\"" #
      "}}";
    let deployResp = try {
      await OutCall.httpPostRequest(
        "https://api.netlify.com/api/v1/sites/" # siteId # "/deploys",
        bearerHeader(netlifyToken),
        deployBody,
        transform,
      );
    } catch (e) {
      return emptyDeploy("Create deploy failed: " # e.message());
    };

    if (not deployResp.contains(#text "\"id\":")) {
      return emptyDeploy("Netlify rejected deploy creation: " # deployResp);
    };
    let deployId = extractField(deployResp, "id");

    // ── Step 3: upload files via PUT ──────────────────────────────────────────
    let htmlOk = await putNetlifyFile(deployId, "/index.html", indexHtml,  netlifyToken);
    let cssOk  = await putNetlifyFile(deployId, "/style.css",  cssContent,  netlifyToken);
    let jsOk   = await putNetlifyFile(deployId, "/app.js",     jsContent,   netlifyToken);

    let uploadLog =
      "index.html: " # (if htmlOk "ok" else "failed") # " | " #
      "style.css: " # (if cssOk  "ok" else "failed") # " | " #
      "app.js: "    # (if jsOk   "ok" else "failed");

    {
      url          = liveDomain;
      deploymentId = deployId;
      status       = if (htmlOk or cssOk or jsOk) "READY" else "FAILED";
      logs         = "Site: " # siteId # " | Deploy: " # deployId # " | Uploads: " # uploadLog;
      error        = if (not htmlOk and not cssOk and not jsOk) "All file uploads failed" else "";
    };
  };

  // ─── getDeployStatus ─────────────────────────────────────────────────────────

  public func getDeployStatus(platform : Text, deploymentId : Text, token : Text) : async DeployResult {
    let url = if (platform == "vercel")
      "https://api.vercel.com/v13/deployments/" # deploymentId
    else
      "https://api.netlify.com/api/v1/deploys/" # deploymentId;
    try {
      let respBody = await OutCall.httpGetRequest(url, bearerHeader(token), transform);
      let hasId = respBody.contains(#text "\"id\":") or respBody.contains(#text "\"uid\":");
      if (hasId) {
        let deployUrl    = extractField(respBody, "url");
        let deployStatus = if (platform == "vercel")
          extractField(respBody, "readyState")
        else
          extractField(respBody, "state");
        {
          url          = if (deployUrl == "") "" else if (platform == "vercel") "https://" # deployUrl else deployUrl;
          deploymentId = deploymentId;
          status       = if (deployStatus == "") "UNKNOWN" else deployStatus;
          logs         = "Status fetched.";
          error        = "";
        };
      } else {
        let errMsg = extractField(respBody, "message");
        emptyDeploy(if (errMsg == "") respBody else errMsg);
      };
    } catch (e) {
      emptyDeploy("HTTP error: " # e.message());
    };
  };

  // ─── rollbackDeployment ───────────────────────────────────────────────────────

  public func rollbackDeployment(platform : Text, deploymentId : Text, token : Text) : async RollbackResult {
    let url = if (platform == "vercel")
      "https://api.vercel.com/v13/deployments/" # deploymentId # "/rollback"
    else
      "https://api.netlify.com/api/v1/deploys/" # deploymentId # "/restore";
    try {
      let respBody = await OutCall.httpPostRequest(url, bearerHeader(token), "{}", transform);
      let hasError = respBody.contains(#text "\"error\"");
      if (not hasError) {
        { success = true;  message = "Rollback initiated successfully." };
      } else {
        let errMsg = extractField(respBody, "message");
        { success = false; message = if (errMsg == "") respBody else errMsg };
      };
    } catch (e) {
      { success = false; message = "HTTP error: " # e.message() };
    };
  };

  // ─── validateApiToken ─────────────────────────────────────────────────────────

  public func validateApiToken(platform : Text, token : Text) : async ValidateResult {
    let url = if (platform == "vercel")
      "https://api.vercel.com/v2/user"
    else
      "https://api.netlify.com/api/v1/user";
    try {
      let respBody = await OutCall.httpGetRequest(url, bearerHeader(token), transform);
      let ok = not respBody.contains(#text "\"error\"") and respBody.size() > 10;
      if (ok) {
        let username = if (platform == "vercel")
          extractField(respBody, "name")
        else
          extractField(respBody, "full_name");
        {
          valid    = true;
          username = if (username == "") "authenticated" else username;
          error    = "";
        };
      } else {
        let errMsg = extractField(respBody, "message");
        {
          valid    = false;
          username = "";
          error    = if (errMsg == "") "Invalid token" else errMsg;
        };
      };
    } catch (e) {
      { valid = false; username = ""; error = "HTTP error: " # e.message() };
    };
  };

};

