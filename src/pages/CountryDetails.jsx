import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { fetchCountryByCode } from '../services/countriesApi'

function CountryDetails() {
    const { code } = useParams()
    const [result, setResult] = useState({ code: null, country: null, error: null })

    useEffect(() => {
        let ignore = false

        fetchCountryByCode(code)
            .then((data) => {
                if (!ignore) setResult({ code, country: data, error: null })
            })
            .catch((err) => {
                if (!ignore) setResult({ code, country: null, error: err.message })
            })

        return () => {
            ignore = true
        }
    }, [code])

    const { country, error } = result
    const loading = result.code !== code

    if (loading) return <p className="status">Loading country...</p>

    if (error) {
        return (
            <div className="details">
                <Link to="/" className="back-link">← Back to all countries</Link>
                <p>Something went wrong: {error}</p>
            </div>
        )
    }

    const capitals = country.capitals?.map((c) => c.name).join(', ') || 'N/A'
    const languages = country.languages?.map((l) => l.name).join(', ') || 'N/A'
    const currencies =
        country.currencies?.map((c) => `${c.name} (${c.symbol})`).join(', ') || 'N/A'
    const borders = country.borders ?? []

    return (
        <div className="details">
            <Link to="/" className="back-link">← Back to all countries</Link>

            <div className="details-layout">
                {country.flag?.url_png && (
                    <img
                        src={country.flag.url_png}
                        alt={country.flag.description || `Flag of ${country.names.common}`}
                    />
                )}

                <div className="details-info">
                    <h1>{country.names.common}</h1>
                    <p><strong>Official name:</strong> {country.names.official}</p>
                    <p><strong>Capital:</strong> {capitals}</p>
                    <p><strong>Region:</strong> {country.region}</p>
                    <p><strong>Subregion:</strong> {country.subregion ?? 'N/A'}</p>
                    <p><strong>Population:</strong> {country.population?.toLocaleString() ?? 'N/A'}</p>
                    <p><strong>Languages:</strong> {languages}</p>
                    <p><strong>Currencies:</strong> {currencies}</p>
                    <p><strong>Top-level domain:</strong> {country.tlds?.join(', ') || 'N/A'}</p>

                    <div className="borders">
                        <strong>Border countries:</strong>
                        {borders.length === 0 ? (
                            <span> No land borders</span>
                        ) : (
                            borders.map((b) => (
                                <Link key={b} to={`/country/${b}`} className="border-link">{b}</Link>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CountryDetails