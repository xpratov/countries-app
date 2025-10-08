import React, { useState } from 'react'
import Hero from '../layout/Hero'
import Content from '../layout/Content'

const Home = ({data, onChangeCountry}) => {
  const [founds, setFounds]=useState(null)
  const [filterRegion, setFilterRegion]=useState("")

  function onChangeValue(value){
    const founds=data?.filter((country)=>country.name?.toLowerCase().includes(value.toLowerCase()))
    setFounds(founds)    
  }

  function onChangeRegion(region){
    setFilterRegion(region)
  }

  return (
    <>
      <Hero onChangeRegion={onChangeRegion} onChangeValue={onChangeValue}/>
      <Content filterRegion={filterRegion} founds={founds} data={data} onChangeCountry={onChangeCountry}/>
    </>
  )
}

export default Home
