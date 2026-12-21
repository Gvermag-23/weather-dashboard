import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { formatTemperature, formatHumidity, formatWind, getWeatherTheme, getWeatherIcon } from '../src/utils/format.js'

describe('format helpers', () => {
  it('formats temperature', () => {
    assert.equal(formatTemperature(18.4), '18\u00B0C')
    assert.equal(formatTemperature('bad'), '--')
  })

  it('formats humidity and wind', () => {
    assert.equal(formatHumidity(65.2), '65%')
    assert.equal(formatWind(12.6), '13 km/h')
    assert.equal(formatHumidity(null), '--')
  })

  it('maps conditions to weather themes and icons', () => {
    assert.equal(getWeatherTheme('light rain'), 'rain')
    assert.equal(getWeatherTheme('overcast clouds'), 'overcast')
    assert.equal(getWeatherTheme('clear sky'), 'sunny')
    assert.equal(getWeatherIcon('thunderstorm'), '⛈️')
  })
})
