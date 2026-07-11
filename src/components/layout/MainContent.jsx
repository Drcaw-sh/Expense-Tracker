import React, { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar';
import styles from "./MainContent.module.scss"

const MainContent = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={styles.Main}>
        <Header
         onMenuClick = {() => setSidebarOpen(true)}
        />

        <Sidebar 
         open = {sidebarOpen}
         onClose = {() => setSidebarOpen(false)}
        />
    </div>
  )
}

export default MainContent