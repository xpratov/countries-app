import { useEffect, useState } from 'react'
import './App.css'
import Header from './layout/Header'
import Home from './pages/Home'
import fetchData from './service/api'
import Country from './pages/Country'

function App() {
  const [data, setData]=useState(null)
  const [dark, setDark]=useState(false)
  const [country, setCountry]=useState({})

  function onChangeCountry(country){
    setCountry(country)
  }

  function onChangeTheme(bool){
    setDark(bool)
  }

  useEffect(()=>{
    async function getData() {
      const data = await fetchData()
      setData(data)
    }
    getData()
  }, [])      

  return (
    <div id='app' className='w-full h-full flex flex-col items-center max-w-[1540px] bg-[var(--grey-50)]'>
      <Header onChangeTheme={onChangeTheme}/>
      {Object.keys(country).length!=0?
        <Country country={country} setCountry={setCountry}/>
      : <Home data={data} onChangeCountry={onChangeCountry}/>
      }
      <h6 className='bg-inherit w-full flex gap-2 justify-center text-[var(--grey-400)] pb-6 tracking-wider'>by<a className='text-[var(--grey-950)] hover:underline' href="https://pratov.uz">PRATOV.UZ</a></h6>
    </div>
  )
}

export default App
