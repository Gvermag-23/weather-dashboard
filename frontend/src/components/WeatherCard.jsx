import { formatHumidity, formatTemperature, formatUpdatedAt, formatWind, getWeatherIcon, getWeatherTheme } from '../utils/format.js'

function Metric({ label, value, icon }) {
  return (
    <div className="metric">
      <div className="metric-top">
        <span className="metric-icon" aria-hidden="true">{icon}</span>
        <span className="metric-label">{label}</span>
      </div>
      <span className="metric-value">{value}</span>
    </div>
  )
}

export default function WeatherCard({ weather }) {
  const theme = getWeatherTheme(weather.condition)
  const icon = getWeatherIcon(weather.condition)

  return (
    <article className={`weather-card theme-${theme}`} aria-live="polite">
      <div className="weather-card-glow" aria-hidden="true" />
      <div className="weather-header">
        <div className="weather-heading">
          <p className="city-label">Current weather in</p>
          <h2 className="city">{weather.city}</h2>
          <p className="condition">
            <span className="condition-icon" aria-hidden="true">{icon}</span>
            <span>{weather.condition}</span>
          </p>
        </div>
        <div className="temp-block">
          <div className="temp-icon" aria-hidden="true">{icon}</div>
          <div className="temperature">{formatTemperature(weather.temperature)}</div>
        </div>
      </div>

      <div className="metrics">
        <Metric label="Humidity" value={formatHumidity(weather.humidity)} icon="💧" />
        <Metric label="Wind speed" value={formatWind(weather.windSpeed)} icon="💨" />
        <Metric label="Condition" value={weather.condition} icon="🌡️" />
      </div>

      <p className="meta">
        <span className="meta-dot" aria-hidden="true" />
        Updated {formatUpdatedAt(weather.updatedAt)}
      </p>
    </article>
  )
}
