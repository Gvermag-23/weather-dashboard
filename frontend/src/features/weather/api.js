import { getMockWeather } from './mock.js'

// Phase 1: serve mock data behind the same interface the real backend will use.
// Phase 2 swap: replace this body with a real request, e.g.
//   return request(`/weather?city=${encodeURIComponent(city.trim())}`)
export async function getWeatherByCity(city) {
  const trimmed = city.trim()
  if (!trimmed) {
    const error = new Error('City is required.')
    error.code = 'BAD_REQUEST'
    throw error
  }

  // Simulate network latency so loading state is visible.
  await new Promise((resolve) => setTimeout(resolve, 450))
  return getMockWeather(trimmed)
}
