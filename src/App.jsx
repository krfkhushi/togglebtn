import React, { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Register from './components/Register'


const App = () => {
  let [toggle , settoggle] = useState(true)
  return (
    <div className="App h-screen w-screen flex items-center justify-center bg-white">
        {
          toggle ? (
            <Login settoggle={settoggle}/>
          ):(
            <Register settoggle={settoggle}/>
          )
        }
    </div>
  )
}

export default App
