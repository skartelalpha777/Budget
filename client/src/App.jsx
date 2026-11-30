import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './Navbabr';
import './App.css'
import { useState } from 'react';
import Transations from './Transactions';
import Register from './Register';

function App() {
  const [transactions, setTrasactions] = useState([]);
  return (
    <>
      < Navbar />
      < Transations transactions={transactions} setTransactions={setTrasactions} />
      <Register />
    </>
  )
}

export default App
