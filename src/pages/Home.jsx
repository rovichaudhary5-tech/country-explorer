import { useEffect, useState } from 'react'
import { fetchAllCountries } from '../services/countriesApi'
import CountryCard from '../components/CountryCard'

function Home() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('')

  useEffect(() => {
    fetchAllCountries()
      .then((data) => setCountries(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading countries...</p>
  if (error) return <p>Something went wrong: {error}</p>
  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.names.common
      .toLowerCase()
      .includes(search.toLowerCase())
    const matchesRegion = region === '' || country.region === region
    return matchesSearch && matchesRegion
  })
  return (
    <div>
      <h1>Country Explorer</h1>
      <div className="controls">
      <input
        type="text"
        placeholder="Search for a country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={region} onChange={(e) => setRegion(e.target.value)}>
        <option value="">All regions</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
      </div >
      {filteredCountries.length === 0 ? (
        <p className="no-results">No countries found.</p>
      ) : (
        <div className="country-grid">
          {filteredCountries.map((country) => (
            <CountryCard key={country.codes?.alpha_3 || country.names.common} country={country} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home