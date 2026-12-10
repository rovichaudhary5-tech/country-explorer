const BASE_URL = 'https://api.restcountries.com/countries/v5'
const API_KEY = import.meta.env.VITE_RC_KEY

export async function fetchCountriesPage(offset = 0){
    const fields = 'name.common,capitals,region,population,flag.url_png,codes.alpha_3'
    const url = `${BASE_URL}?limit=100&offset=${offset}&response_fields=${fields}`

    const response = await fetch(url,{
        headers: { Authorization: `Bearer ${API_KEY}` },
    })

    if(!response.ok){
        throw new Error(`Request failed with status ${response.status} `)
    }
    const json = await response.json()
    return json.data
}