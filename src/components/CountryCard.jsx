import {Link} from 'react-router'
function CountryCard({ country }){
    const code = country.codes?.aplpha_3
    const name = country.names.common
    const capital = country.capitals?.[0]?.name ?? 'N/A'
    const population = country.population?.toLocaleString() ?? 'N/A'
    const flag = country.flag?.url_png

    const card = (
        <div className="country-card">
            ...your existing JSX stays exactly as it is...
        </div>
    )
    if(!code) return card
    
    return(
        <Link to={'/country/&{code}' } className="card-link">
            {card}
        </Link>
    )
}
export default CountryCard