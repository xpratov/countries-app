import React, { useState } from 'react'

const Header = ({onChangeTheme}) => {
  const [dark, setDark]=useState(false)

  function handleTheme(){
    setDark(!dark)
    onChangeTheme(!dark)
    document.body.classList.toggle("changing-theme")
  }

  return (
    <header className='w-full flex justify-between px-4 py-8 bg-[var(--white)] text-[var(--grey-950)] shadow-sm mb-6 sm:px-20 sm:py-6 '>
      <a href="/">
        <h1 className='nunito-sans-800 text-sm sm:text-2xl'>Where in the world?</h1>
      </a>
      <button onClick={handleTheme} className='nunito-sans-600 flex items-center gap-2 cursor-pointer text-xs sm:text-base'>
        <img className='w-4 h-4 sm:w-5' src="/images/theme.svg" alt="dark-light mode" />
        Dark Mode
      </button>
    </header>
  )
}

export default Header
