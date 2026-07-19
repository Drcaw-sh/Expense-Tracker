import React, { useState } from 'react'
import styles from './TransactionList.module.scss'
import { useCategory } from '../../context/CategoryContext'
import { useExpense } from '../../context/ExpenseContext';

const TransactionList = ({transactions}) => {

    const { deleteTransaction } = useExpense();

  return (
    <>
        <table className={styles.tTab}>
            <tbody>
                {transactions.map((t) => (
                <tr key={t.id}>
                    <td>
                        {t.amount}
                    </td>
                    <td>
                        {t.category}
                    </td>
                    <td>
                        {t.date}
                    </td>
                    <td>
                        {t.title}
                    </td>
                    <td>
                        {t.type}
                    </td>
                    <td>
                        {t.wallet}
                    </td>
                    <td>
                        <button onClick={() => deleteTransaction(t.id)}
                            className={styles.remBtn}>
                            Remove
                        </button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    </>
  )
}

export default TransactionList