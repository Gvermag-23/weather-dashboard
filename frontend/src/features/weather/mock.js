// Phase 1 mock data. The shape matches the planned backend contract so the UI
// can switch to a real API call later with minimal changes.
const MOCK_WEATHER = {
  london: {
    city: 'London',
    temperature: 18,
    condition: 'Cloudy',
    humidity: 65,
    windSpeed: 12,
    updatedAt: '2026-12-18T10:00:00Z',
  },
  'new york': {
    city: 'New York',
    temperature: 22,
    condition: 'Sunny',
    humidity: 48,
    windSpeed: 9,
    updatedAt: '2026-12-18T10:05:00Z',
  },
  mumbai: {
    city: 'Mumbai',
    temperature: 30,
    condition: 'Humid',
    humidity: 78,
    windSpeed: 14,
    updatedAt: '2026-12-18T10:10:00Z',
  },
  tokyo: {
    city: 'Tokyo',
    temperature: 16,
    condition: 'Light rain',
    humidity: 72,
    windSpeed: 11,
    updatedAt: '2026-12-18T10:15:00Z',
  },
}

const DEFAULT_BY_CONDITION = ['Clear', 'Partly cloudy', 'Breezy', 'Overcast']

function hashString(value) {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0
  }
  return hash
}

function titleCase(value) {
  return value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1).toLowerCase())
    .join(' ')
}

export function getMockWeather(city) {
  const normalized = city.trim().toLowerCase()
  if (MOCK_WEATHER[normalized]) {
    return { ...MOCK_WEATHER[normalized], updatedAt: new Date().toISOString() }
  }

  // Deterministic fallback so any city returns stable-looking mock data.
  const seed = hashString(normalized || 'city')
  return {
    city: titleCase(city),
    temperature: 12 + (seed % 20),
    condition: DEFAULT_BY_CONDITION[seed % DEFAULT_BY_CONDITION.length],
    humidity: 35 + (seed % 50),
    windSpeed: 5 + (seed % 20),
    updatedAt: new Date().toISOString(),
  }
}
