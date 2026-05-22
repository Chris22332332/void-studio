import Map "mo:core/Map";

module {

  // ─── UserProfile ──────────────────────────────────────────────────────────
  // Stores identity information for a VOID Studio user.
  // `provider` is a freeform tag: "google", "github", "passkey", "email", etc.
  public type UserProfile = {
    principalId : Text;
    displayName : Text;
    email       : Text;
    avatarUrl   : Text;
    provider    : Text;
    linkedAt    : Int;
  };

  // ─── UserSettings ─────────────────────────────────────────────────────────
  // Stores the user's IDE settings and API keys as opaque JSON blobs.
  // `apiKeysJson` should be encrypted by the client before storing.
  public type UserSettings = {
    settingsJson : Text;
    apiKeysJson  : Text;
    updatedAt    : Int;
  };

};
