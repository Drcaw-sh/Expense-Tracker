import React from 'react';
import { useForm } from "react-hook-form";
import { useNotif } from '../../context/NotifContext';
import styles from "./AddReminderModal.module.scss";

const AddReminderModal = ({isOpen, onClose}) => {
  if(!isOpen) return null;

  const { addReminder, removeReminder } = useNotif();

  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    addReminder({
      id: Date.now(),
      title: data.title,
      dueDate: data.dueDate,
    });

    onclose();
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>

        <div className={styles.btnCon}>
          <button onClick={onClose}>X</button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}
        className={styles.remForm}>

          <h3>Add Reminder</h3>

          <input {...register("title")}/>

          <input {...register("dueDate")}/>

          
          <button type='submit'>Add</button>
          

        </form>

      </div>
    </div>
  )
}

export default AddReminderModal