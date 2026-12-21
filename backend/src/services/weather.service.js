const OPENWEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather'

function createHttpError(status, message, code) {
  const error = new Error(message)
  error.status = status
  error.code = code
  return error
}

function normalizeCondition(weather) {
  const value = weather?.description || weather?.main || 'Unknown'
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export async function getWeatherByCity(city) {
  const trimmed = typeof city === 'string' ? city.trim() : ''
  if (!trimmed) {
    throw createHttpError(400, 'City is required.', 'BAD_REQUEST')
  }
  if (trimmed.length > 100) {
    throw createHttpError(400, 'City name must be 100 characters or fewer.', 'INVALID_CITY')
  }

  const apiKey = process.env.OPENWEATHER_API_KEY?.trim()
  if (!apiKey) {
    throw createHttpError(
      500,
      'Weather service is not configured. Missing OPENWEATHER_API_KEY.',
      'WEATHER_CONFIG_ERROR',
    )
  }

  const url = `${OPENWEATHER_URL}?q=${encodeURIComponent(trimmed)}&appid=${encodeURIComponent(apiKey)}&units=metric`

  let response
  try {
    response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(10000),
    })
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw createHttpError(504, 'Weather service timed out. Please try again.', 'WEATHER_PROVIDER_TIMEOUT')
    }
    throw createHttpError(502, 'Weather service is unavailable. Please try again.', 'WEATHER_PROVIDER_ERROR')
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw createHttpError(404, `City "${trimmed}" was not found.`, 'CITY_NOT_FOUND')
    }
    if (response.status === 401) {
      throw createHttpError(502, 'Weather service authentication failed. Check the API key.', 'WEATHER_PROVIDER_ERROR')
    }
    const providerMessage = typeof data?.message === 'string' ? data.message : 'Weather provider request failed.'
    throw createHttpError(502, providerMessage, 'WEATHER_PROVIDER_ERROR')
  }

  const temperature = data?.main?.temp
  const humidity = data?.main?.humidity
  const windSpeedMs = data?.wind?.speed
  const dt = data?.dt

  if (
    typeof temperature !== 'number' ||
    typeof humidity !== 'number' ||
    typeof windSpeedMs !== 'number' ||
    typeof dt !== 'number'
  ) {
    throw createHttpError(502, 'Weather provider returned incomplete data.', 'WEATHER_PROVIDER_ERROR')
  }

  return {
    city: data?.name || trimmed,
    temperature,
    condition: normalizeCondition(data?.weather?.[0]),
    humidity,
    windSpeed: Number((windSpeedMs * 3.6).toFixed(1)),
    updatedAt: new Date(dt * 1000).toISOString(),
  }
}
