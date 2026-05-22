import Map       "mo:core/Map";
import Principal "mo:core/Principal";
import Types     "../types/user";
import Time "mo:core/Time";

module {

  // ─── saveUserProfile ──────────────────────────────────────────────────────
  // Insert or replace the profile keyed by `caller`.
  public func saveUserProfile(
    profiles : Map.Map<Principal, Types.UserProfile>,
    caller   : Principal,
    profile  : Types.UserProfile,
  ) : () {
    profiles.add(caller, profile);
  };

  // ─── getUserProfile ───────────────────────────────────────────────────────
  // Return the profile for `caller`, or null if none exists.
  public func getUserProfile(
    profiles : Map.Map<Principal, Types.UserProfile>,
    caller   : Principal,
  ) : ?Types.UserProfile {
    profiles.get(caller);
  };

  // ─── saveUserSettings ─────────────────────────────────────────────────────
  // Insert or replace the settings keyed by `caller`.
  public func saveUserSettings(
    settings     : Map.Map<Principal, Types.UserSettings>,
    caller       : Principal,
    settingsJson : Text,
    apiKeysJson  : Text,
  ) : () {
    let entry : Types.UserSettings = {
      settingsJson;
      apiKeysJson;
      updatedAt = Time.now();
    };
    settings.add(caller, entry);
  };

  // ─── getUserSettings ──────────────────────────────────────────────────────
  // Return the settings for `caller`, or null if none exists.
  public func getUserSettings(
    settings : Map.Map<Principal, Types.UserSettings>,
    caller   : Principal,
  ) : ?Types.UserSettings {
    settings.get(caller);
  };

  // ─── deleteUserData ───────────────────────────────────────────────────────
  // Remove the profile and settings for `caller`.
  public func deleteUserData(
    profiles : Map.Map<Principal, Types.UserProfile>,
    settings : Map.Map<Principal, Types.UserSettings>,
    caller   : Principal,
  ) : () {
    profiles.remove(caller);
    settings.remove(caller);
  };

};
