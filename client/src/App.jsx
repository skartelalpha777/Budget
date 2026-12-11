import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Register from './Register';
import Login from './login.jsx';
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'
import Transations from './Transactions.jsx';

function App() {
  const queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          < Navbar />
          <Routes>
            <Route path="/login" element={< Login />} />
            <Route path="/register" element={<Register />} />
            <Route path='/transactions' element={<Transations />} ></Route>
          </Routes>
        </BrowserRouter>

      </ QueryClientProvider>
    </>
  )
}

export default App
