import React from 'react'
import { MdNotifications } from "react-icons/md";
import { MdNightlightRound } from "react-icons/md";
import { MdAccountCircle } from "react-icons/md";
import { MdLogin } from "react-icons/md";
import { MdMenu } from "react-icons/md";
import { MdLightMode } from "react-icons/md";
import styles from "./Header.module.scss"
import useTheme from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = ({onMenuClick}) => {

  const { theme, toggleTheme } = useTheme();

  const { user } = useAuth();

  const navigate = useNavigate();

  const handleClick = () => {
    if (user) {
        navigate("/profile");
    } else {
        navigate("/auth");
    }
  }

  return (
    <div className={styles.headerContainer}>
        <div className={styles.topLeft}>
            <button onClick={onMenuClick}>
                <MdMenu className={styles.icons}/>
            </button>
            <h3>page</h3>
        </div>
        <div className={styles.headerBtns}>
            <button className={styles.notifContainer}>
                <div className={styles.notif}>N</div>
                <MdNotifications className={styles.notifSign} />
            </button>
            <button onClick={toggleTheme}>
                {
                    theme === "light" ? <MdNightlightRound className={styles.icons}/> :
                    <MdLightMode className={styles.icons}/>
                }
                
            </button>
            <button onClick={handleClick}>
                {user ? <MdAccountCircle className={styles.icons}/> : <MdLogin className={styles.icons}/>}
            </button>
        </div>
    </div>
    )
}

export default Header