export function LoadingState({ city }) {
  return (
    <div className="status loading" role="status" aria-live="polite">
      Fetching weather{city ? ` for ${city}` : ''}...
    </div>
  )
}

export function ErrorState({ message }) {
  return (
    <div className="status error" role="alert">
      {message}
    </div>
  )
}

export function EmptyState() {
  return (
    <div className="status">
      Search for a city to see the current weather.
    </div>
  )
}
