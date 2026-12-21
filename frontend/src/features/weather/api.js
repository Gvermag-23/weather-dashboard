import { request } from '../../services/http.js'

// Calls the backend API (proxied to http://localhost:3000 in dev).
export async function getWeatherByCity(city) {
  const trimmed = city.trim()
  if (!trimmed) {
    const error = new Error('City is required.')
    error.code = 'BAD_REQUEST'
    throw error
  }
  if (trimmed.length > 100) {
    const error = new Error('City name must be 100 characters or fewer.')
    error.code = 'INVALID_CITY'
    throw error
  }

  return request(`/weather?city=${encodeURIComponent(trimmed)}`)
}
