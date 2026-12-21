export default function SearchBar({ value, onChange, onSubmit, loading }) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="city">City name</label>
        <div className="input-wrap">
          <span className="input-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" focusable="false">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
          </span>
          <input
            id="city"
            name="city"
            type="text"
            placeholder="e.g. London"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            autoComplete="address-level2"
            maxLength={100}
            disabled={loading}
            spellCheck="false"
            enterKeyHint="search"
          />
        </div>
      </div>
      <button className="button" type="submit" disabled={loading}>
        <span className="button-inner">
          {loading ? (
            <>
              <span className="btn-spinner" aria-hidden="true" />
              Searching
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Get weather
            </>
          )}
        </span>
      </button>
    </form>
  )
}
