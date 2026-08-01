import React, { useState } from 'react'
import { useNotif } from '../../context/NotifContext';
import styles from "./Notification.module.scss";
import { FaPlus } from "react-icons/fa6";
import AddReminderModal from './AddReminderModal';

const Notification = () => {

    const { notif, removeReminder } = useNotif();

    const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className={styles.notifList}>

        <div className={styles.btnCon}>
            <button onClick={() => setModalOpen(true)}>
                <FaPlus />
                Add Reminder
            </button>
        </div>

        <div className={styles.notifTab}>
            <table className={styles.table}>
                <tbody>
                    {notif.map((N) => (
                        <tr key={N.id}>
                            <td>{N.title}</td>
                            <td>{N.dueDate}</td>
                            <td>
                                <button onClick={() => removeReminder(N.id)}>
                                    Remove
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        <AddReminderModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}/>

    </div>
  )
}

export default Notification