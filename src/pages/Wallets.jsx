import React from 'react';
import { wallets } from '../data/walletMock';
import WalletCard from '../components/wallets/WalletCard';
import { RiBankLine } from 'react-icons/ri';
import { AiOutlineCreditCard } from 'react-icons/ai';
import { IoMdCash } from 'react-icons/io';
import styles from "./Wallets.module.scss"
import TransferForm from '../components/wallets/TransferForm';
import { useWallet } from '../context/WalletContext';

const Wallets = ({title, value, icon}) => {

  const { wallet } = useWallet()

  return (
    <div className={styles.walPg}>
      <div className={styles.cardCon}>
      {wallet.map((item) => (
        <WalletCard
        key={item.id}
        title={item.name}
        value={item.balance}
        icon={
          item.name === "Bank" ? <RiBankLine /> :
          item.name ==="Cash" ? <IoMdCash /> :
          <AiOutlineCreditCard />
        } />
      ))}
    </div>

    <div>
      <TransferForm />
    </div>
    </div>
  )
}

export default Wallets