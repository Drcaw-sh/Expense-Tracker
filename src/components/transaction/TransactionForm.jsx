import React from 'react';
import { useForm } from "react-hook-form";
import styles from "./TransactionForm.module.scss";
import { useCategory } from '../../context/CategoryContext';
import { useExpense } from '../../context/ExpenseContext';

const TransactionForm = () => {

    const { categories } = useCategory();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            type: "expense",
            date: new Date().toISOString().split("T")[0],
        },
    });

    const onSubmit = async (data) => {
        console.log(data);

        addTransaction(data);

        reset({
            type: "expense",
            date: new Date().toISOString().split("T")[0],
        });
    };

    const { addTransaction } = useExpense();

  return (
    <form onSubmit={handleSubmit(onSubmit)}
     className={styles.Form}>
        
        <div className={styles.first}>
            <input className={styles.titleInp}
        placeholder='Title'
        {...register("title", {required: true})}
        />


        <input className={styles.amountInp}
        type='number'
        placeholder='Amount'
        {...register("amount", {required: true})}
        />
        </div>


        <div className={styles.second}>
            <select {...register("type")} className={styles.typeSel}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
        </select>


        <select {...register("category", {required: true})}
        className={styles.categorySel}> 
            <option>Select Category</option>  
            {categories.map( category => (
                <option
                key={category.id}
                value={category.name}
                >
                    {category.name}
                </option>
            ))}
        </select>


        <select {...register("wallet", {required: true})}
        className={styles.walletSel}>
            <option value="">Select Wallet</option>
            <option value="cash">Cash</option>
            <option value="bank">Bank</option>
            <option value="credit">Credit Card</option>
        </select>


        <input type="date" {...register("date")}
        className={styles.dateInp}/>

        </div>

        
        <div className={styles.third}>


        <button type="submit" disabled={isSubmitting}
        className={styles.btn}>
            {isSubmitting ? "Saving..." : "Save Transaction"}
        </button>
        </div>
    </form>
  ) 
}
export default TransactionForm