import React from 'react'

const Country = ({country, setCountry}) => {
  return (
    <div id='country' className='text-[var(--blue-950)] h-5/6 max-w-4/5 md:max-w-9/10 md:w-full'>
      <button onClick={()=>{setCountry({})}} className='nunito-sans-300 w-26 h-8 flex items-center justify-center gap-2 text-sm bg-[var(--white)] shadow-sm rounded-sm cursor-pointer mb-16'>
        <img className='w-4.5' src="/images/back.svg" alt="icon-back" />
        Back
      </button>
      <article className='w-full flex flex-col gap-11 md:flex-row md:gap-36'>
        <img className='rounded w-full max-w-[560px]' src={country.flags.png} alt={country.name} />
        <section className='w-full pt-10'>
          <h2 className='nunito-sans-800 text-2xl mb-4 sm:text-3xl sm:mb-6'>{country.name}</h2>
          <div className='nunito-sans-400 w-full flex flex-col text-sm gap-8 mb-8.5 sm:flex-row sm:justify-between '>
            <ul className='text-sm flex flex-col gap-2'>
              <li className='flex gap-2'><span className='nunito-sans-600 sm:text-base'>Native Name:</span>{country.name}</li>
              <li className='flex gap-2'><span className='nunito-sans-600 sm:text-base'>Population:</span>{(country.population).toLocaleString("en-US")}</li>
              <li className='flex gap-2'><span className='nunito-sans-600 sm:text-base'>Region:</span>{country.region}</li>
              <li className='flex gap-2'><span className='nunito-sans-600 sm:text-base'>Sub Region:</span>{country.subregion}</li>
              <li className='flex gap-2'><span className='nunito-sans-600 sm:text-base'>Capital:</span>{country.capital}</li>
            </ul>
            <ul className='text-sm flex flex-col gap-2'>
              <li className='flex gap-2'><span className='nunito-sans-600 sm:text-base'>Top Level Domain:</span>{country.topLevelDomain[0]}</li>
              <li className='flex gap-2'><span className='nunito-sans-600 sm:text-base'>Currencies:</span>{country.currencies[0].code}</li>
              <li className='flex gap-2'><span className='nunito-sans-600 sm:text-base'>Languages:</span>{country.languages.map((lang)=>(lang.name + ", "))}</li>
            </ul>
          </div>
          <section>
            <label className='nunito-sans-600 text-base sm:text-xl'>Border Countries:</label>
            <div className='nunito-sans-300 text-xs flex flex-wrap gap-2.5 mt-4 mb-16'>
              {country.borders?.map((border)=>(
                <button key={border} className='w-24 h-7 flex items-center justify-center rounded bg-[var(--white)] shadow-sm cursor-pointer '>{border}</button>
              ))}
            </div>
          </section>
        </section>
      </article>
    </div>
  )
}

export default Country
