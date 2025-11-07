import React from 'react'
import Landing from './components/Landing'
import Home from './components/Home';
import Navbar from './components/subComponents/Navbar';
import {Routes, Route} from 'react-router-dom';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/nav' element={<Navbar/>}/>

      </Routes>
    </div>
  )
}

export default App
