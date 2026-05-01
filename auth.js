const API = 'https://niji-backend.onrender.com';

let currentUser = null;

// ── CORE ──

export async function getUser() {
  if (currentUser) return currentUser;

  const res = await fetch(API + '/auth/me', {
    credentials: 'include'
  });

  if (!res.ok) return null;

  currentUser = await res.json();
  return currentUser;
}

export async function requireAuth() {
  const user = await getUser();

  if (!user) {
    window.location.href = '/login.html';
    return null;
  }

  return user;
}

export async function login(username, password) {
  const res = await fetch(API + '/auth/login', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  if (!res.ok) return false;

  currentUser = await getUser();
  return true;
}

export async function logout() {
  await fetch(API + '/auth/logout', {
    method: 'POST',
    credentials: 'include'
  });

  currentUser = null;
  window.location.href = '/login.html';
}

// ── PERMISSIONS ──

export function hasPerm(perm) {
  if (!currentUser) return false;
  return (currentUser.permissions || []).includes(perm);
}

// shorter alias
export const can = hasPerm;

// ── APP CONTROL ──

export async function requirePerm(perm) {
  const user = await requireAuth();

  if (!user.permissions.includes(perm)) {
    hideApp();
    return false;
  }

  return true;
}

export function hideApp() {
  document.body.style.display = 'none';
  window.location.href = '/noperms.html';
}

// ── ACCESS OBJECT (nice DX) ──

export const auth = {
  get user() {
    return currentUser;
  },
  getUser,
  requireAuth,
  login,
  logout,
  hasPerm,
  can,
  requirePerm,
  hideApp
};