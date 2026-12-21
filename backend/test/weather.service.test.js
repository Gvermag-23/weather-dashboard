import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import { getWeatherByCity } from '../src/services/weather.service.js'

const originalFetch = globalThis.fetch
const originalKey = process.env.OPENWEATHER_API_KEY

afterEach(() => {
  globalThis.fetch = originalFetch
  if (originalKey === undefined) {
    delete process.env.OPENWEATHER_API_KEY
  } else {
    process.env.OPENWEATHER_API_KEY = originalKey
  }
})

function jsonResponse(status, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  }
}

describe('weather service (OpenWeatherMap)', () => {
  it('returns the contract shape for a known city', async () => {
    process.env.OPENWEATHER_API_KEY = 'test-key'
    globalThis.fetch = async (url) => {
      assert.match(url, /q=London/)
      assert.match(url, /appid=test-key/)
      assert.match(url, /units=metric/)
      return jsonResponse(200, {
        name: 'London',
        weather: [{ main: 'Clouds', description: 'overcast clouds' }],
        main: { temp: 18.4, humidity: 65 },
        wind: { speed: 3.5 },
        dt: 1766160000,
      })
    }

    const weather = await getWeatherByCity('London')
    assert.deepEqual(weather, {
      city: 'London',
      temperature: 18.4,
      condition: 'Overcast clouds',
      humidity: 65,
      windSpeed: 12.6,
      updatedAt: new Date(1766160000 * 1000).toISOString(),
    })
  })

  it('rejects blank city', async () => {
    await assert.rejects(() => getWeatherByCity('   '), (error) => {
      assert.equal(error.status, 400)
      assert.equal(error.code, 'BAD_REQUEST')
      return true
    })
  })

  it('rejects city names longer than 100 characters', async () => {
    await assert.rejects(() => getWeatherByCity('a'.repeat(101)), (error) => {
      assert.equal(error.status, 400)
      assert.equal(error.code, 'INVALID_CITY')
      return true
    })
  })

  it('returns 404 when provider cannot find city', async () => {
    process.env.OPENWEATHER_API_KEY = 'test-key'
    globalThis.fetch = async () => jsonResponse(404, { message: 'city not found' })

    await assert.rejects(() => getWeatherByCity('NoSuchCity'), (error) => {
      assert.equal(error.status, 404)
      assert.equal(error.code, 'CITY_NOT_FOUND')
      return true
    })
  })

  it('returns 500 when API key is missing', async () => {
    delete process.env.OPENWEATHER_API_KEY
    await assert.rejects(() => getWeatherByCity('London'), (error) => {
      assert.equal(error.status, 500)
      assert.equal(error.code, 'WEATHER_CONFIG_ERROR')
      return true
    })
  })

  it('maps provider failures to 502', async () => {
    process.env.OPENWEATHER_API_KEY = 'test-key'
    globalThis.fetch = async () => jsonResponse(401, { message: 'Invalid API key' })

    await assert.rejects(() => getWeatherByCity('London'), (error) => {
      assert.equal(error.status, 502)
      assert.equal(error.code, 'WEATHER_PROVIDER_ERROR')
      return true
    })
  })
})
