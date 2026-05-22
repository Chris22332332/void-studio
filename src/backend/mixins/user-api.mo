import Map       "mo:core/Map";
import Principal "mo:core/Principal";
import UserLib   "../lib/user";
import Types     "../types/user";

// ─── UserApiMixin ────────────────────────────────────────────────────────────
// Exposes the public user-profile and settings API.
// Receives the two stable Maps as injected state so main.mo owns them.
mixin (
  userProfiles : Map.Map<Principal, Types.UserProfile>,
  userSettings : Map.Map<Principal, Types.UserSettings>,
) {

  // Save or update the caller's profile.
  public shared ({ caller }) func saveUserProfile(
    profile : Types.UserProfile,
  ) : async () {
    UserLib.saveUserProfile(userProfiles, caller, profile);
  };

  // Return the caller's profile, or null if not yet saved.
  public shared ({ caller }) func getUserProfile() : async ?Types.UserProfile {
    UserLib.getUserProfile(userProfiles, caller);
  };

  // Save or update the caller's settings blobs.
  public shared ({ caller }) func saveUserSettings(
    settingsJson : Text,
    apiKeysJson  : Text,
  ) : async () {
    UserLib.saveUserSettings(userSettings, caller, settingsJson, apiKeysJson);
  };

  // Return the caller's settings, or null if not yet saved.
  public shared ({ caller }) func getUserSettings() : async ?Types.UserSettings {
    UserLib.getUserSettings(userSettings, caller);
  };

  // Delete the caller's profile and settings entirely.
  public shared ({ caller }) func deleteUserData() : async () {
    UserLib.deleteUserData(userProfiles, userSettings, caller);
  };

};
