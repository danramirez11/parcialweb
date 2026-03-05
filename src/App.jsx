import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

function App() {
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [data, setData] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchCharacters = async () => {
    setLoading(true)
    setError(null)

      try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${search}`)
        
        const data = await response.json()
        console.log(data)
        setData(data.results || [])

        if(data.error){
          setError(new Error(data.error))
        }
      } catch (error) {
        console.error(error)
        setError(error)
        setData([])
      } finally {
        setLoading(false)
      }
    }

  useEffect(() => {
    if (!search) return;

    fetchCharacters()
  }, [search])

  const handleSubmit = (e) => {
    console.log('hola')
    e.preventDefault();
    if(input){
      setSearch(input)
    }

  }

  const borrarResultados = () => {
    setData([])
    setInput('')
    setSearch('')
    setLoading(false)
    setError(null)
  }

  return (
    <>
        <h1>Character Search</h1>
        <form action="">
          <input type="text" onChange={(e) => setInput(e.target.value)}/>
          <button onClick={(e) => handleSubmit(e)}>search</button>
        </form>
        <button onClick={() => borrarResultados()}>Borrar resultados</button>

        {loading && <p>cargando...</p>}

        {error && <p>Ocurrió un error: {error.message}</p>}

        {!input && !search && <p>Busca algo</p>}

        {error && <p>{error.message}</p>}

        {data.length > 0 && <p>Total resultados: {data.length}</p>}

        {data.map((c) => (
          <Card image={c.image} name={c.name} especie={c.species}/>
        ))}

    </>
  )
}

export default App
