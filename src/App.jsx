import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login'
import Admin from './Pages/Admin'




const App = () => {
  return (
    <div className='bg-amber-600'>

       <Login/>
       {/* <Admin/> */}

    </div>
  )
}

export default App