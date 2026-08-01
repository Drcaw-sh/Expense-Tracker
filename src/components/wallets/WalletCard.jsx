import React from 'react';
import { wallets } from '../../data/walletMock';
import styles from "./WalletCard.module.scss";

const WalletCard = ({title, value, icon, className}) => {
  return (
    <div className={`${styles.container} ${className || ""}`}>
        <div className={styles.titleCon}>
           <h4>
            {title}
           </h4>

           <div>
            {icon}
           </div>
        </div>

        <h4>
            {value}
        </h4>
    </div>
  )
}

export default WalletCard