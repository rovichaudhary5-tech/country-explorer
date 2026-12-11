import { useEffect, useState } from 'react'
import { fetchAllCountries } from './services/countriesApi'
import CountryCard from './components/CountryCard'

function App() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchAllCountries()
      .then((data) => setCountries(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading countries...</p>
  if (error) return <p>Something went wrong: {error}</p>
  const filteredCountries = countries.filter((country) =>
    country.names.common.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <div>
      <h1>Country Explorer</h1>
      <input
        type="text"
        placeholder="Search for a country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="country-grid">
        {filteredCountries.map((country) => (
          <CountryCard key={country.codes?.alpha_3 || country.names.common} country={country} />
        ))}
      </div>
    </div>
  )
}

export default App