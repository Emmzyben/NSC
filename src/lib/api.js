const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost/NSE/php/api.php';

const TOKEN_KEY = 'nse_auth_token';
const USER_KEY = 'nse_current_user';

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getImageUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const base = API_BASE_URL.replace(/\/php\/api\.php.*$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}

export async function apiRequest(action, options = {}) {
  const { method = options.body ? 'POST' : 'GET', body, isFormData = false } = options;
  const isForm = isFormData || (typeof FormData !== 'undefined' && body instanceof FormData);
  const token = getAuthToken();

  const headers = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    headers['X-Auth-Token'] = token;
  }
  if (!isForm && body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  const url = `${API_BASE_URL}?action=${encodeURIComponent(action)}`;
  const response = await fetch(url, {
    method,
    headers,
    body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({
    success: false,
    message: 'Invalid server response.',
  }));

  if (!response.ok || data.success === false) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}
