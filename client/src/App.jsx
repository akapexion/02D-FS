import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import LandingScreen from './pages/LandingScreen'
import Feedback from './pages/Feedback'
import AdminListing from './pages/AdminListing'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AppLayout />}>
            <Route index element={<LandingScreen />} />
            <Route path='/feedback' element={<Feedback />} />
            <Route path='/admin-feedbacks' element={<AdminListing />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App