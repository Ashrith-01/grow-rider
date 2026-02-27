const BASE = "http://localhost:5000";

async function request(path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = options.headers || {};
  headers["Content-Type"] = headers["Content-Type"] || "application/json";
  if (token) {
    headers["Authorization"] = "Bearer " + token;
  }
  const res = await fetch(BASE + path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || "Request failed");
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  login: (creds) => request("/auth/login", { method: "POST", body: JSON.stringify(creds) }),
  register: (creds) => request("/auth/register", { method: "POST", body: JSON.stringify(creds) }),
  getProfile: () => request("/auth/me"),
  updateProfile: (body) => request("/auth/me", { method: "PUT", body: JSON.stringify(body) }),
  getTasks: () => request("/tasks"),
  createTask: (task) => request("/tasks", { method: "POST", body: JSON.stringify(task) }),
  updateTask: (id, updates) => request(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(updates) }),
};
