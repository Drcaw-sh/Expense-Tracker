import React from 'react'
import { NavLink } from 'react-router-dom'
import { TbHome } from "react-icons/tb";
import { TbReceipt } from "react-icons/tb";
import { TbReportSearch } from "react-icons/tb";
import { TbCategory2 } from "react-icons/tb";
import { TbWallet } from "react-icons/tb";
import { TbSettings } from "react-icons/tb";
import styles from "./Sidebar.module.scss"

const Sidebar = ({onClose, open}) => {

  return (
    <>
    {open && (
        <div
        className={styles.overlay}
        onClick={onClose}
        />
    )}
    <div className={`${styles.sidebarContainer} ${open ? styles.openMode : ""}`}>
        <div>
            <div className={styles.topBar}>
                <h3>Expense Tracker</h3>
                <button onClick={onClose}>X</button>
            </div>
            <div className={styles.navContainers}>
                <TbHome />
                <NavLink to="/">
                    Dashboard
                </NavLink>
            </div>

            <div className={styles.navContainers}>
                <TbReceipt />
                <NavLink to="/transaction">
                    Transactions
                </NavLink>
            </div>
            
            <div className={styles.navContainers}>
                <TbReportSearch />
                <NavLink to="/reports">
                    Reports
                </NavLink>
            </div>

            <div className={styles.navContainers}>
                <TbCategory2 />
                <NavLink to="/categories">
                    Categories
                </NavLink>
            </div>

            <div className={styles.navContainers}>
                <TbWallet />
                <NavLink to="/wallets">
                    Wallets
                </NavLink>
            </div>

            <div className={styles.navContainers}>
                <TbSettings />
                <NavLink to="/settings">
                    Settings
                </NavLink>
            </div>
        </div>
    </div>
    </>
  )
}

export default Sidebar