const BASE_URL = 'https://api.restcountries.com/countries/v5'
const API_KEY = import.meta.env.VITE_RC_KEY

export async function fetchCountriesPage(offset = 0){
    const fields = 'names.common,capitals,region,population,flag.url_png,codes.alpha_3'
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
export async function fetchAllCountries() {
  const countries = []
  let offset = 0
  let hasMore = true

  while (hasMore) {
    const page = await fetchCountriesPage(offset)
    countries.push(...page.objects)
    hasMore = page.meta.more
    offset += page.meta.limit
  }

  return countries
}
export async function fetchCountryByCode(code) {
  const fields =
    'names.common,names.official,capitals,population,region,subregion,languages,currencies,borders,tlds,codes.alpha_3,flag.url_png,flag.description'
  const url = `${BASE_URL}/codes.alpha_3/${encodeURIComponent(code)}?response_fields=${fields}`

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${API_KEY}` },
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const json = await response.json()
  const country = json.data.objects[0]

  if (!country) {
    throw new Error('Country not found')
  }

  return country
}