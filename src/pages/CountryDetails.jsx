import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { fetchCountryByCode } from '../services/countriesApi'

function CountryDetails() {
    const { code } = useParams()
    const [country, setCountry] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchCountryByCode(code)
            .then((data) => {
                console.log(JSON.stringify(data.languages[0]))
                console.log(JSON.stringify(data.currencies[0]))
                setCountry(data)
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false))
    }, [code])

    return (
        <div>
            <Link to="/">← Back to all countries</Link>
            {loading && <p>Loading country...</p>}
            {error && <p>Something went wrong: {error}</p>}
            {country && <h1>{country.names.common}</h1>}
        </div>
    )
}

export default CountryDetails