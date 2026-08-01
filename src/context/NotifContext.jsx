import React, { createContext, useContext, useEffect, useState } from 'react'
import { notifications } from '../data/notif';

const NotifContext = createContext();

const NotifProvider = ({children}) => {

    const [notif, setNotif] = useState(() => {
        const saved = localStorage.getItem("notif");

        try {
            return saved ? JSON.parse(saved) : notifications;
        } catch (error) {
            return notifications;
        }
    });

    useEffect(() => {
        localStorage.setItem(
            "notif", JSON.stringify(notif)
        )
    }, [notif])

    const addReminder = (newRem) => {
        setNotif(prev => [...prev, newRem]);
    }

    const removeReminder = (id) => {
        setNotif(prev => prev.filter(n => n.id !== id));
    }

  return (
    <NotifContext.Provider
    value={{
        notif,
        setNotif,
        addReminder,
        removeReminder
    }}>
        {children}
    </NotifContext.Provider>
  )
}

export default NotifProvider

export const useNotif = () => {
    return useContext(NotifContext);
}