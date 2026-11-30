import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import { useState } from 'react';
import Transations from './Transactions';
import Register from './Register';
import Login from './login.jsx'

function App() {
  return (
    <>
      <BrowserRouter>
        < Navbar />
        <Routes>
          <Route path="/login" element={< Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
