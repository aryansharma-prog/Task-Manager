const BASE_URL = process.env.REACT_APP_API_URL || '/tasks';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }

  return data;
}

export const api = {
  getTasks: (status) => {
    const query = status ? `?status=${status}` : '';
    return request(query);
  },

  createTask: (title) =>
    request('', {
      method: 'POST',
      body: JSON.stringify({ title }),
    }),

  updateTask: (id, changes) =>
    request(`/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(changes),
    }),

  deleteTask: (id) =>
    request(`/${id}`, {
      method: 'DELETE',
    }),
};
