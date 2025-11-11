export async function api(path, { method = "GET", params, body, headers } = {}) {
  const qs = params ? `?${new URLSearchParams(params).toString()}` : "";
  const url = `${path}${qs}`;

  const h = new Headers({ Accept: "application/json", ...headers });
  let payload = body;

  const res = await fetch(url, {
    method,
    headers: h,
    body: payload,
    credentials: "include",
    cache: "no-store",
  });

  const txt = await res.text();
  const data = txt ? JSON.parse(txt) : null;
  return data;
}

api.get  = (path, opts) => api(path, { ...opts, method: "GET" });
api.post = (path, body, opts = {}) => api(path, { ...opts, method: "POST", body });