const API_BASE = '/api/auth'

async function request(url, options = {}) {
  const res = await fetch(`${API_BASE}${url}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const err = new Error(data?.error || 'Request failed')
    err.status = res.status
    err.details = data?.details
    throw err
  }
  return data
}

export function register(data) {
  return request('/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function login(data) {
  return request('/login', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function logout() {
  return request('/logout', {
    method: 'POST',
  })
}

export function getProfile() {
  return request('/profile')
}
