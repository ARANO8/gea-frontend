const API_BASE = '/api/tasks'

async function request(url, options = {}) {
  const res = await fetch(`${API_BASE}${url}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (res.status === 204) return null
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const err = new Error(data?.error || 'Request failed')
    err.status = res.status
    err.details = data?.details
    throw err
  }
  return data
}

export function getTasks() {
  return request('/')
}

export function getTask(id) {
  return request(`/${id}`)
}

export function createTask(data) {
  return request('/', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateTask(id, data) {
  return request(`/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function partialUpdateTask(id, data) {
  return request(`/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

export function deleteTask(id) {
  return request(`/${id}`, {
    method: 'DELETE',
  })
}
