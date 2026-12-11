// ### API base url
const API_URL = "http://localhost:4000/api/tasks";
// #### helder functions which helps to handle my requests
const request = async (url, options = {}) => {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  //  #### DELETE RETURN
  if (res.status === 204) return null;

  const data = await res.json();

  // ### Backend Errors
  if (!res.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
};

// ### getTasks : GET /api/tasks -> 200, all tasks
export const getTasks = () => request(API_URL);

// ### createTask : POST /api/tasks -> 201, new task
export const createTask = (task) =>
  request(API_URL, {
    method: "POST",
    body: JSON.stringify(task),
  });

// ### updateTask:  PUT /api/tasks/:id -> 200, updated task
export const updateTask = (id, task) =>
  request(`${API_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(task),
  });

// ### deleteTask :  DELETE /api/tasks/:id -> 204, no body
export const deleteTask = (id) =>
  request(`${API_URL}/${id}`, { method: "DELETE" });

// ### toggleTask :  PATCH  /api/tasks/:id/toggle  -> 200, updated task
export const toggleTask = (id) =>
  request(`${API_URL}/${id}/toggle`, { method: "PATCH" });

// ### Network error (if backend is not running) -> fetch itself throws, catch it in App
