// The API returns the secret only on creation. Keep each copy scoped to its owner.
const prefix = (owner) => `scrobble:token:${owner}:`;

export function rememberToken(owner, id, secret) {
  try {
    localStorage.setItem(prefix(owner) + id, secret);
    return true;
  } catch {
    return false;
  }
}

export function readToken(owner, id) {
  try {
    return localStorage.getItem(prefix(owner) + id);
  } catch {
    return null;
  }
}

export function forgetToken(owner, id) {
  try {
    localStorage.removeItem(prefix(owner) + id);
  } catch { /* Storage disabled */ }
}

export function clearTokens(owner) {
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(prefix(owner))) localStorage.removeItem(key);
    }
    localStorage.removeItem('scrobble:webhook-token');
  } catch { /* Storage disabled */ }
}
