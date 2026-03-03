
import { Suspense } from 'react'
import './App.css'
import Countries from './components/countries/Countries'

const countriesList = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json());
function App() {


  return (
    <>
      <Suspense fallback={<p>kicu ekta hobe.....</p>}>
        <Countries countriesList={countriesList}></Countries>
      </Suspense>
    </>
  )
}

export default App
