const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8000/api";

let tokensListener = () => {};

const storage = {
  read() {
    return {
      access: window.localStorage.getItem("access_token"),
      refresh: window.localStorage.getItem("refresh_token"),
    };
  },
  write({ access, refresh }) {
    if (access) {
      window.localStorage.setItem("access_token", access);
    }
    if (refresh) {
      window.localStorage.setItem("refresh_token", refresh);
    }
    tokensListener({ access, refresh });
  },
  clear() {
    window.localStorage.removeItem("access_token");
    window.localStorage.removeItem("refresh_token");
    tokensListener({ access: null, refresh: null });
  },
};

export function onTokensChange(cb) {
  tokensListener = cb || (() => {});
}

export function getStoredTokens() {
  return storage.read();
}

export function setStoredTokens({ access, refresh }) {
  storage.write({ access, refresh });
}

export function clearStoredTokens() {
  storage.clear();
}

async function refreshAccessToken() {
  const { refresh } = storage.read();
  if (!refresh) return null;

  const res = await fetch(`${API_BASE}/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) {
    storage.clear();
    return null;
  }

  const data = await res.json();
  if (data?.access) {
    storage.write({ access: data.access, refresh });
    return data.access;
  }

  return null;
}

export async function api(path, { method = "GET", params, body, headers, auth = true } = {}) {
  const qs = params ? `?${new URLSearchParams(params).toString()}` : "";
  const url = `${API_BASE}${path}${qs}`;

  const h = new Headers({ Accept: "application/json", ...headers });
  let payload = body;

  if (body && !(body instanceof FormData) && typeof body === "object") {
    h.set("Content-Type", "application/json");
    payload = JSON.stringify(body);
  }

  const { access, refresh } = storage.read();
  if (auth && access) {
    h.set("Authorization", `Bearer ${access}`);
  }

  let res = await fetch(url, { method, headers: h, body: payload, credentials: "include" });

  if (res.status === 401 && auth && refresh) {
    const newAccess = await refreshAccessToken();
    if (newAccess) {
      h.set("Authorization", `Bearer ${newAccess}`);
      res = await fetch(url, { method, headers: h, body: payload, credentials: "include" });
    }
  }

  if (res.status === 401) {
    storage.clear();
  }

  const txt = await res.text();
  let data = null;
  if (txt) {
    try {
      data = JSON.parse(txt);
    } catch (_e) {
      data = null;
    }
  }

  if (!res.ok) {
    const msg = data?.detail || "Request failed";
    throw new Error(msg);
  }

  return data;
}

api.get    = (path, opts)            => api(path, { ...opts, method: "GET" });
api.post   = (path, body, opts = {}) => api(path, { ...opts, method: "POST", body });
api.patch  = (path, body, opts = {}) => api(path, { ...opts, method: "PATCH", body });
