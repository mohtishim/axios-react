import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Screens/Home'
import SingleData from './Screens/SingleData'
import AddUser from './Screens/AddUser'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/singledata/:id' element={<SingleData />}/>
      <Route path='/adduser' element={<AddUser />}/>
    </Routes>
  )
}

export default App
