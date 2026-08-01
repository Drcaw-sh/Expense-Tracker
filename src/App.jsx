import { useState } from 'react'
import styles from "./App.module.scss"
import { Routes, Route, Navigate } from 'react-router-dom'
import { NavLink } from 'react-router-dom';
import { transactions } from "./data/mock";
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Reports from './pages/Reports';
import Categories from './pages/Categories';
import Wallets from './pages/Wallets';

import MainContent from './components/layout/MainContent';
import Login from './pages/Login';
import { useAuth } from './context/AuthContext';
import Settings from './pages/Settings';

function App() { 

  const [transaction, setTransaction] = useState(transactions);

  const { user } = useAuth();

  return (
    <div className={styles.fullPage}>
    <MainContent />
    <Routes>
        <Route path='/' element={user ? (<Dashboard transaction={transaction}/>):
      (<Navigate to="/login"/>)} />
        <Route path='/login' element={<Login />} />
        <Route path='/transaction' element={<Transactions setTransaction={setTransaction} transaction={transaction}/>} />
        <Route path='/reports' element={<Reports />} />
        <Route path='/categories' element={<Categories />} />
        <Route path='/wallets' element={<Wallets />} />
        <Route path='/settings' element={<Settings />} />
    </Routes>
    </div>
  )
}

export default App
