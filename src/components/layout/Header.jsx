import React from 'react'
import { MdNotifications } from "react-icons/md";
import { MdNightlightRound } from "react-icons/md";
import { MdAccountCircle } from "react-icons/md";
import { MdLogin } from "react-icons/md";
import { MdMenu } from "react-icons/md";
import { MdLightMode } from "react-icons/md";
import styles from "./Header.module.scss"
import useTheme from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotif } from '../../context/NotifContext';

const Header = ({onMenuClick}) => {

  const { theme, toggleTheme } = useTheme();

  const { user, logout } = useAuth();

  const { notif } = useNotif();

  const navigate = useNavigate();

  return (
    <div className={styles.headerContainer}>
        <div className={styles.topLeft}>
            <button onClick={onMenuClick}>
                <MdMenu className={styles.icons}/>
            </button>
        </div>
        <div className={styles.headerBtns}>
            <button 
            className={styles.notifContainer}>
                <div className={styles.notif}>{notif.length}</div>
                <MdNotifications className={styles.notifSign} />
            </button>
            <button onClick={toggleTheme}>
                {
                    theme === "light" ? <MdNightlightRound className={styles.icons}/> :
                    <MdLightMode className={styles.icons}/>
                }
                
            </button>
            <button
            onClick={() => {
                if (user) {
                    logout();

                    navigate("/login");
                } else {
                    navigate("/login");
                }
            }}>
                 {user ? (<img
                          src={user.image}
                          alt={user.username}
                          className={styles.profile}/>):
                 (<MdLogin className={styles.icons}/>) }
            </button>
        </div>
    </div>
    )
}

export default Header