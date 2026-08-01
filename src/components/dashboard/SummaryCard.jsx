import React, { ReactNode } from 'react';
import styles from "./SummaryCard.module.scss";

const SummaryCard = ({title, value, icon, variant, className}) => {
  return (
    <div className={`${styles.card} ${className || ""}`}>
   
        <div className={styles.titleContainer}>
          <h5 className={styles.title}>{title}</h5>
        </div>
      
        <div className={styles.amount}>
            <h5 className={styles.value}>{value}</h5>
            <div className={`${styles.icon} ${styles[variant]}`}>{icon}</div>
        </div>
    </div>
  )
}

export default SummaryCard;