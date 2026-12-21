import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import { getWeatherByCity } from '../src/features/weather/api.js'

const originalFetch = globalThis.fetch

afterEach(() => {
  globalThis.fetch = originalFetch
})

describe('weather API client', () => {
  it('rejects empty city without network call', async () => {
    globalThis.fetch = async () => {
      throw new Error('fetch should not be called')
    }
    await assert.rejects(() => getWeatherByCity('  '), (error) => {
      assert.equal(error.code, 'BAD_REQUEST')
      return true
    })
  })

  it('rejects city names longer than 100 characters without network call', async () => {
    globalThis.fetch = async () => {
      throw new Error('fetch should not be called')
    }
    await assert.rejects(() => getWeatherByCity('a'.repeat(101)), (error) => {
      assert.equal(error.code, 'INVALID_CITY')
      return true
    })
  })

  it('encodes city and returns JSON', async () => {
    globalThis.fetch = async (url) => {
      assert.equal(url, '/api/weather?city=New%20York')
      return {
        ok: true,
        headers: { get: () => 'application/json' },
        json: async () => ({ city: 'New York', temperature: 22 }),
      }
    }
    const result = await getWeatherByCity('New York')
    assert.equal(result.city, 'New York')
    assert.equal(result.temperature, 22)
  })

  it('surfaces backend error message', async () => {
    globalThis.fetch = async () => ({
      ok: false,
      headers: { get: () => 'application/json' },
      json: async () => ({ message: 'City is required.', code: 'BAD_REQUEST' }),
    })
    await assert.rejects(() => getWeatherByCity('London'), (error) => {
      assert.equal(error.message, 'City is required.')
      assert.equal(error.code, 'BAD_REQUEST')
      return true
    })
  })
})
