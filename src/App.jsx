import { useEffect } from 'react'
import { fetchCountriesPage } from './services/countriesApi'

function App() {
  useEffect(() => {
    fetchCountriesPage(0)
      .then((data) => console.log(data))
      .catch((error) => console.log('Error:', error.message))
  }, [])

  return (
    <div>
      <h1>Country Explorer</h1>
    </div>
  )
}

export default App