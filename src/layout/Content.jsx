import React, { useState } from 'react'

const Content = ({data, onChangeCountry, founds, filterRegion}) => {
  const [countryId, setCountryId]=useState(null)
  
  function handleCard(id){
    setCountryId(countryId?.numericCode)
    const singleCountry=data.find(item => item.numericCode===id)
    onChangeCountry(singleCountry)
  }
  
  let dataToRender = founds?.length>0 ? founds : data

  if (filterRegion){
    dataToRender = dataToRender?.filter((country)=>country.region===filterRegion)
  }  

  return (
    <section id='content' className='w-7/10 bg-[inherit] flex items-center justify-center flex-wrap mt-8 pb-10 gap-19 sm:w-full'>
      {dataToRender && dataToRender.map((country)=>(
        <article onClick={()=>{handleCard(country.numericCode)}} key={country.numericCode} className='w-full max-w-3xs rounded-lg shadow-lg bg-[var(--white)] text-[var(--grey-950)] cursor-pointer hover:scale-97 transition-all'>
          <img className='w-full h-44 rounded-t-lg' src={country.flags.png} alt="dropdown" />
          <div className='p-6'>
            <h2 className='nunito-sans-800 text-lg mb-4'>{country.name}</h2>
            <p className='nunito-sans-300 flex gap-2 text-sm mb-2'><span className='nunito-sans-600 '>Population:</span>{country.population?.toLocaleString("en-US")}</p>
            <p className='nunito-sans-300 flex gap-2 text-sm mb-2'><span className='nunito-sans-600 '>Region:</span>{country.region}</p>
            <p className='nunito-sans-300 flex gap-2 text-sm mb-2'><span className='nunito-sans-600 '>Capital:</span>{country.capital}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

export default Content
