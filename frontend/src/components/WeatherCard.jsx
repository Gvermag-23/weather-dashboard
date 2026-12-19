import { formatHumidity, formatTemperature, formatUpdatedAt, formatWind } from '../utils/format.js'

export default function WeatherCard({ weather }) {
  return (
    <article className="weather-card" aria-live="polite">
      <div className="weather-header">
        <div>
          <h2 className="city">{weather.city}</h2>
          <p className="condition">{weather.condition}</p>
        </div>
        <div className="temperature">{formatTemperature(weather.temperature)}</div>
      </div>

      <div className="metrics">
        <div className="metric">
          <span className="metric-label">Humidity</span>
          <span className="metric-value">{formatHumidity(weather.humidity)}</span>
        </div>
        <div className="metric">
          <span className="metric-label">Wind speed</span>
          <span className="metric-value">{formatWind(weather.windSpeed)}</span>
        </div>
        <div className="metric">
          <span className="metric-label">Condition</span>
          <span className="metric-value">{weather.condition}</span>
        </div>
      </div>

      <p className="meta">Last updated: {formatUpdatedAt(weather.updatedAt)}</p>
    </article>
  )
}
