import { useEffect, useState } from 'react'
import { fetchAllCountries } from './services/countriesApi'
import CountryCard from './components/countrycard'

function App() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchAllCountries()
      .then((data) => setCountries(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading countries...</p>
  if (error) return <p>Something went wrong: {error}</p>

  return (
    <div>
      <h1>Country Explorer</h1>
      <div className="country-grid">
        {countries.map((country) => (
          <CountryCard key={country.codes?.alpha_3 || country.names.common} country={country} />
        ))}
      </div>
    </div>
  )
}

export default App