import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Paises from './components/paises'
import { Outlet } from 'react-router-dom'

function App() {
  

  return (
    <div className="w-screen h-screen border">
       <Outlet />
    </div>


  )
}

export default App
