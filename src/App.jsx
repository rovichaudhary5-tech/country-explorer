import { useEffect } from 'react'
import { fetchAllCountries } from './services/countriesApi'

function App() {
  useEffect(() => {
    fetchAllCountries()
      .then((data) => console.log(data.length))
      .catch((error) => console.log('Error:', error.message))
  }, [])

  return (
    <div>
      <h1>Country Explorer</h1>
    </div>
  )
}

export default App