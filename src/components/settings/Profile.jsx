import React from 'react'
import { useAuth } from '../../context/AuthContext'
import styles from "./Profile.module.scss"

const Profile = () => {

  const { user, logout } = useAuth();

  return (
      <div className={styles.profCon}>
              <img src={user.image} alt={user.username} />

              <p>Username: {user.username}</p>

              <p>Email: {user.email}</p>

              <p>Name: {user.firstName} {user.lastName}</p>

              <button onClick={logout}>Logout</button>
      </div>
  )
}

export default Profile