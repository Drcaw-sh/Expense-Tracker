import React from 'react'
import styles from "./SummaryCard.module.scss"

const SummaryCard = ({title, value, icon}) => {
  return (
    <div className={styles.card}>
   
        <h5 className={styles.title}>{title}</h5>
      
        <div className={styles.amount}>
            <h3 className={styles.value}>{value}</h3>
            <div className={styles.icon}>{icon}</div>
        </div>
    </div>
  )
}

export default SummaryCard;