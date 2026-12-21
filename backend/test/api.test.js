import assert from 'node:assert/strict'
import { after, afterEach, before, describe, it } from 'node:test'
import app from '../src/app.js'

const originalFetch = globalThis.fetch
const originalKey = process.env.OPENWEATHER_API_KEY

let server
let base

function jsonResponse(status, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  }
}

function mockProviderFetch(handler) {
  globalThis.fetch = async (url, options) => {
    const target = String(url)
    if (target.includes('api.openweathermap.org')) {
      return handler(target, options)
    }
    return originalFetch(url, options)
  }
}

describe('API integration (OpenWeatherMap)', () => {
  before(async () => {
    server = await new Promise((resolve) => {
      const instance = app.listen(0, () => resolve(instance))
    })
    base = `http://127.0.0.1:${server.address().port}`
  })

  after(async () => {
    await new Promise((resolve) => server.close(resolve))
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
    if (originalKey === undefined) {
      delete process.env.OPENWEATHER_API_KEY
    } else {
      process.env.OPENWEATHER_API_KEY = originalKey
    }
  })

  it('GET /api/health returns ok', async () => {
    const response = await fetch(`${base}/api/health`)
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { status: 'ok' })
  })

  it('GET /api/weather?city=London returns mapped weather contract', async () => {
    process.env.OPENWEATHER_API_KEY = 'test-key'
    mockProviderFetch(async () =>
      jsonResponse(200, {
        name: 'London',
        weather: [{ main: 'Clouds', description: 'overcast clouds' }],
        main: { temp: 18.4, humidity: 65 },
        wind: { speed: 3.5 },
        dt: 1766160000,
      }),
    )

    const response = await fetch(`${base}/api/weather?city=London`)
    assert.equal(response.status, 200)
    const data = await response.json()
    assert.equal(data.city, 'London')
    assert.equal(data.temperature, 18.4)
    assert.equal(data.condition, 'Overcast clouds')
    assert.equal(data.humidity, 65)
    assert.equal(data.windSpeed, 12.6)
    assert.ok(data.updatedAt)
  })

  it('GET /api/weather without city returns 400 JSON error', async () => {
    const response = await fetch(`${base}/api/weather`)
    assert.equal(response.status, 400)
    assert.deepEqual(await response.json(), { message: 'City is required.', code: 'BAD_REQUEST' })
  })

  it('GET /api/weather returns 404 for unknown city', async () => {
    process.env.OPENWEATHER_API_KEY = 'test-key'
    mockProviderFetch(async () => jsonResponse(404, { message: 'city not found' }))

    const response = await fetch(`${base}/api/weather?city=NoSuchCity`)
    assert.equal(response.status, 404)
    const data = await response.json()
    assert.equal(data.code, 'CITY_NOT_FOUND')
  })

  it('unknown route returns 404 JSON error', async () => {
    const response = await fetch(`${base}/api/unknown`)
    assert.equal(response.status, 404)
    assert.deepEqual(await response.json(), { message: 'Route not found.', code: 'NOT_FOUND' })
  })
})
