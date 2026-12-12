import {useParams, Link } from 'react-router'

function CountryDetails(){
    const{code} = useParams()

    return(
        <div>
            <Link to="/">← Back to all countries</Link>
            <h1>Country code:{code} </h1>
        </div>
    )
}
export default CountryDetails