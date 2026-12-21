export function formatUpdatedAt(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Unknown time'
  return date.toLocaleString()
}

export function formatTemperature(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '--'
  return `${Math.round(value)}\u00B0C`
}

export function formatWind(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '--'
  return `${Math.round(value)} km/h`
}

export function formatHumidity(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '--'
  return `${Math.round(value)}%`
}

export function getWeatherTheme(condition = '') {
  const c = condition.toLowerCase()
  if (c.includes('thunder') || c.includes('storm')) return 'storm'
  if (c.includes('rain') || c.includes('drizzle') || c.includes('shower')) return 'rain'
  if (c.includes('snow') || c.includes('sleet') || c.includes('ice')) return 'snow'
  if (c.includes('mist') || c.includes('fog') || c.includes('haze') || c.includes('smoke')) return 'fog'
  if (c.includes('overcast')) return 'overcast'
  if (c.includes('cloud')) return 'cloudy'
  if (c.includes('clear') || c.includes('sun')) return 'sunny'
  return 'default'
}

export function getWeatherIcon(condition = '') {
  const theme = getWeatherTheme(condition)
  const icons = {
    sunny: '☀️',
    cloudy: '⛅',
    overcast: '☁️',
    rain: '🌧️',
    storm: '⛈️',
    snow: '❄️',
    fog: '🌫️',
    default: '🌤️',
  }
  return icons[theme] || icons.default
}
