import React, { createContext, useContext, useEffect, useState } from 'react';
import { wallets } from '../data/walletMock';

const WalletContext = createContext(); 

const WalletProvider = ({children}) => {

    const [wallet, setWallet] = useState(() => {
        const saved = localStorage.getItem("wallet");

        try {
            return saved ? JSON.parse(saved) : wallets;
        } catch (error) {
            return wallets;
        }
    });

    useEffect(() => {
        localStorage.setItem(
            "wallet", JSON.stringify(wallet)
        )
    }, [wallet])

    const moneyTransfer = (from, to, amount) => {
        setWallet((prev) => 
            prev.map((w) => {
                if (w.name === from) {
                    return {
                        ...w,
                        balance: w.balance - amount
                    };
                }

                if (w.name === to) {
                    return{
                        ...w,
                        balance: w.balance + amount
                    }
                }

                return w;
            })
        )
    } 

  return (
    <WalletContext.Provider
    value={{wallet,
        setWallet,
        moneyTransfer
    }}>
        {children}
    </WalletContext.Provider>
  )
}

export default WalletProvider;

export const useWallet = () => {
    return useContext(WalletContext);
}