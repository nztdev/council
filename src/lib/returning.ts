// Remembers, on this device only, that someone has signed in here before - so
// the sign-in page can say "Welcome back" to returning people and "Welcome to
// Council" to someone brand new (e.g. who just installed the app).
// It stores nothing about who they are.
const KEY = "council:signedInBefore";

export function hasSignedInBefore(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function markSignedInBefore() {
  try {
    window.localStorage.setItem(KEY, "1");
  } catch {
    // storage unavailable: the page just falls back to the new-visitor view
  }
}