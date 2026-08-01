import React from 'react'
import { useForm } from 'react-hook-form'
import { useWallet } from '../../context/WalletContext';
import styles from "./TransferForm.module.scss"

const TransferForm = () => {

    const { register, handleSubmit } = useForm();

    const { moneyTransfer } = useWallet();

    const onSubmit = (data) => {
        moneyTransfer(
            data.from,
            data.to,
            Number(data.amount)
        )
    }

  return (
    <div className={styles.formCon}>
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.fRow}>
                <select {...register("from")}>
                <option value="Cash">Cash</option>
                <option value="Bank">Bank</option>
                <option value="Credit Card">Credit Card</option>
            </select>

            <select {...register("to")}>
                <option value="Cash">Cash</option>
                <option value="Bank">Bank</option>
                <option value="Credit Card">Credit Card</option>
            </select>

            <input type='number'
            {...register("amount")}/>

            </div>
            <div className={styles.btnCon}>
                <button type="submit">Transfer</button>
            </div>
        </form>
    </div>
  )
}

export default TransferForm