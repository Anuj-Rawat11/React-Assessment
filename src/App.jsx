import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Navbar from './components/Navbar'
import Rental from './components/Rental'
import DropDown from './components/DropDown'


function App() {


  return (
    <>
    <Navbar />
    <DropDown />
    <Rental />
     
    </>
  )
}

export default App
