export function LoadingState({ city }) {
  return (
    <div className="loading-wrap" role="status" aria-live="polite" aria-label="Loading weather">
      <p className="loading-text">
        <span className="loading-dot" aria-hidden="true" />
        Fetching weather{city ? ` for ${city}` : ''}...
      </p>
      <div className="skeleton-card" aria-hidden="true">
        <div className="skeleton-top">
          <div>
            <div className="skel skel-title" />
            <div className="skel skel-sub" />
          </div>
          <div className="skel skel-temp" />
        </div>
        <div className="skeleton-metrics">
          <div className="skel skel-metric" />
          <div className="skel skel-metric" />
          <div className="skel skel-metric" />
        </div>
      </div>
    </div>
  )
}

export function ErrorState({ message }) {
  return (
    <div className="status error" role="alert">
      <span className="status-icon" aria-hidden="true">!</span>
      <span>{message}</span>
    </div>
  )
}

export function EmptyState() {
  return (
    <div className="status empty">
      <span className="status-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" focusable="false">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4 4" strokeLinecap="round" />
        </svg>
      </span>
      <span>Search for a city to see the current weather.</span>
    </div>
  )
}
