import { useState } from 'react'
import styles from "./App.module.scss"
import { Routes, Route } from 'react-router-dom'
import { NavLink } from 'react-router-dom';
import { transactions } from "./data/mock";
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Reports from './pages/Reports';
import Categories from './pages/Categories';
import Wallets from './pages/Wallets';
import Settings from './pages/Settings';
import MainContent from './components/layout/MainContent';
import Login from './pages/Login';
import Profile from './pages/Profile';

function App() {

  const [transaction, setTransaction] = useState(transactions);

  return (
    <div className={styles.fullPage}>
    <MainContent />
    <Routes>
        <Route path='/' element={<Dashboard transaction={transaction}/>} />
        <Route path='/transaction' element={<Transactions setTransaction={setTransaction} transaction={transaction}/>} />
        <Route path='/auth'element={<Login />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/report' element={<Reports />} />
        <Route path='/categories' element={<Categories />} />
        <Route path='/wallets' element={<Wallets />} />
        <Route path='/setting' element={<Settings />} />
    </Routes>
    </div>
  )
}

export default App
