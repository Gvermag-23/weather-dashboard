export function formatUpdatedAt(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Unknown time'
  return date.toLocaleString()
}

export function formatTemperature(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '--'
  return `${Math.round(value)}°C`
}

export function formatWind(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '--'
  return `${Math.round(value)} km/h`
}

export function formatHumidity(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '--'
  return `${Math.round(value)}%`
}
