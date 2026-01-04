import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route}from 'react-router-dom'
import Card from'./Components/Card'
import Me from'./Components/Me'
import View from'./Pages/View'
import Form from'./Components/Form'
import Add from'./Pages/Add'
import { ToastContainer } from 'react-toastify'
import Edit from './Pages/Edit'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <ToastContainer/>
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<View/>}/>
        <Route path="/add" element={<Add/>}/>
        <Route path="/edit/:id" element={<Edit/>}/>
        
        </Routes>
        </BrowserRouter>

      </div>
        
      
    </>
  )
}

export default App
