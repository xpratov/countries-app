import React, { useEffect, useRef, useState } from 'react'

const regions=["Africa", "Americas", "Asia", "Europe", "Oceania"]

const Hero = ({onChangeValue, onChangeRegion}) => {
  const [isOpen, setIsOpen]=useState(false)
  const dropdownRef = useRef(null);
  const [inputCountry, setInputCountry]=useState("")

  function handleFounds(value){
    setInputCountry(value)
    onChangeValue(value)
  }

  function handleRegion(region){
    onChangeRegion(region)
    setIsOpen(false)
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} id='hero' className='nunito-sans-300 w-9/10 flex flex-col gap-10 text-[var(--grey-950)] sm:flex-row sm:w-full sm:px-20 sm:justify-between'>
      <section className='w-full flex items-center gap-6 px-8 py-4 bg-[var(--white)] rounded-lg shadow-sm sm:max-w-[480px]'>
        <img className='w-4' src="/images/search.svg" alt="search icon" />
        <input value={inputCountry} onChange={(v)=>{handleFounds(v.target.value)}} className='nunito-sans-300 w-full text-xs outline-0 text-[var(--blue-950)] placeholder:text-[var(--grey-400)] sm:text-sm' type="text" placeholder='Search for a country...' />
      </section>
      <section className='w-full relative max-w-52 bg-[var(--white)] shadow-sm rounded-lg text-xs'>
        <button onClick={()=>{setIsOpen(!isOpen)}} className='w-full flex items-center justify-between px-6 py-3.5 cursor-pointer sm:text-sm'>
          <span>
            Filter by Region
          </span>
          <img className='w-2.5 sm:w-3' src="/images/dropdown.svg" alt="Drop down" />
        </button>
        {isOpen &&
        <ul className='absolute top-13 right-0 flex flex-col gap-1 w-full p-2 max-w-52 bg-[var(--white)] z-20 rounded-lg shadow-sm text-left sm:text-sm sm:top-14'>
          {regions.map((region)=>(
            <li onClick={()=>{handleRegion(region)}} key={region} className='cursor-pointer hover:bg-[var(--grey-50)] rounded-sm px-6 py-1'>{region}</li>
          ))}
        </ul>
        }
      </section>
    </div>
  )
}

export default Hero
