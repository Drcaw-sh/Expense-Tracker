import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext';
import styles from "./Settings.module.scss"
import Profile from '../components/settings/Profile';
import Notification from '../components/settings/Notification';


const Settings = () => {

  return (
    <div className={styles.settingPage}>
      
      <Profile />
   
      <Notification />
    
    </div>
  )
}

export default Settings
