import React from 'react'
import SummaryCard from '../components/dashboard/SummaryCard'
import { MdAccountBalanceWallet } from "react-icons/md";
import { GoArrowUpRight } from "react-icons/go";
import { GoArrowDownRight } from "react-icons/go";
import { IoReceiptSharp } from "react-icons/io5";
import { useState } from 'react';
import styles from "./Dashboard.module.scss";
import TransactionList from '../components/transaction/TransactionList';
import { useExpense } from '../context/ExpenseContext';
import {LineChart, PieChart} from 'recharts';
import ExpenseLineChart from '../components/charts/ExpenseLineChart';
import ExpensePieChart from '../components/charts/ExpensePieChart';
import useTheme from '../context/ThemeContext';



const Dashboard = () => {

  const { transactions, expense, balance, income, transactionCount } = useExpense();


  return (
    <div className={styles.pageContainer}>
    <div className={styles.nameCon}><h2 className={styles.header}>Dashboard</h2></div>
    <div className={styles.cardContainer}>
      <SummaryCard
      title="Total Balance"
      value={balance}
      icon={<MdAccountBalanceWallet/>}
      variant="balance"
      />
      
      <SummaryCard 
      title="Total Income"
      value={income}
      icon={<GoArrowUpRight/>}
      variant="income"
      />

      <SummaryCard
      title="Total Expense"
      value={expense}
      icon={<GoArrowDownRight/>}
      variant="expense"
      />

      <SummaryCard 
      title="Transactions"
      value={transactionCount}
      icon={<IoReceiptSharp/>}
      variant="transactions"/>
    </div>

    <div className={styles.secRow}>
      <div className={styles.fullTab}>
        <TransactionList 
        transactions = {transactions.slice(0, 3)}/>
      </div>

      <div className={styles.charts}>
        <div className={styles.pieCon}>
          <ExpensePieChart />
        </div>

        <div className={styles.lineCon}>
          <ExpenseLineChart />
        </div>
      </div>
    </div>
  </div>
  )
}

export default Dashboard