import { useState } from 'react'
import SearchBar from '../components/SearchBar.jsx'
import WeatherCard from '../components/WeatherCard.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/StatusMessage.jsx'
import { getWeatherByCity } from '../features/weather/api.js'

export default function Dashboard() {
  const [city, setCity] = useState('London')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeCity, setActiveCity] = useState('')

  async function handleSearch(event) {
    event.preventDefault()
    const trimmed = city.trim()

    if (!trimmed) {
      setError('Please enter a city name.')
      setWeather(null)
      return
    }

    setLoading(true)
    setError('')
    setActiveCity(trimmed)

    try {
      const data = await getWeatherByCity(trimmed)
      setWeather(data)
    } catch (err) {
      setWeather(null)
      setError(err.message || 'Unable to load weather right now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page">
      <header className="hero">
        <span className="eyebrow">Phase 1 - Frontend</span>
        <h1>Weather Dashboard</h1>
        <p className="subtitle">
          Search for a city to view current conditions. This version uses mock data and is ready
          to connect to a backend API next.
        </p>
      </header>

      <section className="panel" aria-label="Weather search">
        <SearchBar
          value={city}
          onChange={setCity}
          onSubmit={handleSearch}
          loading={loading}
        />

        {loading && <LoadingState city={activeCity} />}
        {!loading && error && <ErrorState message={error} />}
        {!loading && !error && weather && <WeatherCard weather={weather} />}
        {!loading && !error && !weather && <EmptyState />}

        <p className="footer-note">
          API contract (Phase 2): <code>GET /api/weather?city=London</code>
        </p>
      </section>
    </main>
  )
}
