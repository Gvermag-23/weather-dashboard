export default function SearchBar({ value, onChange, onSubmit, loading }) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="city">City name</label>
        <input
          id="city"
          name="city"
          type="text"
          placeholder="e.g. London"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete="off"
          disabled={loading}
        />
      </div>
      <button className="button" type="submit" disabled={loading}>
        {loading ? 'Searching...' : 'Get weather'}
      </button>
    </form>
  )
}
