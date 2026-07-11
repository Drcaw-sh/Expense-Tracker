import React from 'react'
import SummaryCard from '../components/dashboard/SummaryCard'
import { MdAccountBalanceWallet } from "react-icons/md";
import { GoArrowUpRight } from "react-icons/go";
import { GoArrowDownRight } from "react-icons/go";
import { useState } from 'react';
import styles from "./Dashboard.module.scss";
import TransactionList from '../components/transaction/TransactionList';
import { useExpense } from '../context/ExpenseContext';
import {LineChart, PieChart} from 'recharts';
import ExpenseLineChart from '../components/charts/ExpenseLineChart';
import ExpensePieChart from '../components/charts/ExpensePieChart';
import useTheme from '../context/ThemeContext';



const Dashboard = () => {

  const { transactions, expense, balance, income } = useExpense();


  return (
    <div className={styles.pageContainer}>
    <div className={styles.cardContainer}>
      <SummaryCard
      title="Total Balance"
      value={balance}
      icon={<MdAccountBalanceWallet/>}
      />
      
      <SummaryCard 
      title="Total Income"
      value={income}
      icon={<GoArrowUpRight/>}
      />

      <SummaryCard
      title="Total Expense"
      value={expense}
      icon={<GoArrowDownRight/>}
      />
    </div>

    <div className={styles.chartContainer}>
      <ExpensePieChart />
      <ExpenseLineChart />
    </div>

    <div className={styles.fullTab}>
      <TransactionList 
      transactions = {transactions.slice(0, 4)}/>
    </div>
    </div>
  )
}

export default Dashboard