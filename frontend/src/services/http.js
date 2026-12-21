const BASE_URL = (import.meta.env?.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

export async function request(path, options = {}) {
  const url = `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
  let response

  try {
    response = await fetch(url, {
      ...options,
      headers: { 'Accept': 'application/json', ...(options.headers || {}) },
      signal: options.signal ?? AbortSignal.timeout(10000),
    })
  } catch {
    throw new Error('Unable to reach the server. Please try again.')
  }

  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json') ? await response.json() : null

  if (!response.ok) {
    const message = data && data.message ? data.message : 'Something went wrong while fetching weather data.'
    const error = new Error(message)
    error.code = data && data.code ? data.code : 'REQUEST_FAILED'
    throw error
  }

  return data
}
