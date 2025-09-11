import { useState } from 'react'
import { Button } from "@/components/ui/button"
import Navbar from './page/Navbar/Navbar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  document.body.classList.add('dark');
  
  return (
    <>
      <Navbar/>
    </>
  )
}

export default App
