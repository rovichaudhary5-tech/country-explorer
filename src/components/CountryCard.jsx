function CountryCard({ country }){
    const name = country.names.common
    const capital = country.capitals?.[0]?.name ?? 'N/A'
    const population = country.population?.toLocaleString() ?? 'N/A'
    const flag = country.flag?.url_png

    return (
        <div className="country-card">
            {flag ? (
                <img src={flag} alt={`Flag of ${name}`} />   
            ) : (
                <div className="no-flag">No flag available</div>
            )}
            <div className = "countary-card-body">
            <h2>{name}</h2>
            <p>Region: {country.region}</p>
            <p>Capital: {capital}</p>
            <p>Population: {population}</p>
            </div>
        </div>
    )
}
export default CountryCard