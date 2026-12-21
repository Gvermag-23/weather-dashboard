import { useState } from 'react'
import SearchBar from '../components/SearchBar.jsx'
import WeatherCard from '../components/WeatherCard.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/StatusMessage.jsx'
import { getWeatherByCity } from '../features/weather/api.js'
import { getWeatherTheme } from '../utils/format.js'

export default function Dashboard() {
  const [city, setCity] = useState('London')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeCity, setActiveCity] = useState('')

  const skyTheme = getWeatherTheme(weather?.condition || '')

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
    <>
      <div className={`sky-decor theme-${skyTheme}`} aria-hidden="true">
        <div className="sun-orb" />
        <div className="cloud one" />
        <div className="cloud two" />
        <div className="cloud three" />
        <div className="precip">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <main className="page">
        <header className="hero">
          <span className="eyebrow">Live weather</span>
          <h1>Weather Dashboard</h1>
          <p className="subtitle">
            Search for a city to view current conditions. Results are fetched from the backend API.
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
          {!loading && !error && weather && <WeatherCard key={weather.updatedAt + weather.city} weather={weather} />}
          {!loading && !error && !weather && <EmptyState />}

          <p className="footer-note">
            API: <code>GET /api/weather?city=London</code>
          </p>
        </section>
      </main>
    </>
  )
}
