import React from 'react'
import ExpenseLineChart from '../components/charts/ExpenseLineChart'
import ExpensePieChart from '../components/charts/ExpensePieChart'
import { useExpense } from '../context/ExpenseContext'
import styles from "./Reports.module.scss"
import SummaryCard from '../components/dashboard/SummaryCard'
import WalletCard from '../components/wallets/WalletCard'
import { useWallet } from '../context/WalletContext'

const Reports = ({title, value, className}) => {

  const { transactions, income, expense, balance } = useExpense();

  const { wallet } = useWallet()

  return (
    <div className={styles.reportPg}>

      <div className={styles.chartCon}>
        <div className={styles.line}>
          <ExpenseLineChart />
        </div>

        <div className={styles.pie}>
          <ExpensePieChart />
        </div>
      </div>

      <div className={styles.sumCardCon}>
        <SummaryCard 
        title="Total Balance"
        value={balance}
        className={styles.reportCard}/>

        <SummaryCard 
        title="Income"
        value={income}
        className={styles.reportCard}/>

        <SummaryCard 
        title="Expense"
        value={expense}
        className={styles.reportCard}/>
      </div>

      <div className={styles.walCon}>
        {wallet.map((item) => (
          <WalletCard key={item.id} 
          title={item.name}
          value={item.balance}
          className={styles.reportCard}/>
        ))}
      </div>
    </div>
  )
}

export default Reports