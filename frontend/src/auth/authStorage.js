const AUTH_STORAGE_KEY = "cf_auth_user_v1";
const USERS_STORAGE_KEY = "cf_users_v1";

function safeJsonParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function getStoredUser() {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  return safeJsonParse(raw, null);
}

export function setStoredUser(user) {
  if (!user) {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return;
  }
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

export function getStoredUsers() {
  const raw = localStorage.getItem(USERS_STORAGE_KEY);
  const users = safeJsonParse(raw, []);
  return Array.isArray(users) ? users : [];
}

export function setStoredUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

export function ensureSeedAdmin() {
  const users = getStoredUsers();
  const hasAdmin = users.some((u) => u && u.role === "admin");
  if (hasAdmin) return;

  const seeded = {
    id: `user_${Date.now()}`,
    name: "Admin",
    email: "admin@clearflow.com",
    password: "Admin@123",
    role: "admin",
    createdAt: new Date().toISOString(),
  };

  setStoredUsers([seeded, ...users]);
}

