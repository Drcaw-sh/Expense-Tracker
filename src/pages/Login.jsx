import React from 'react'
import { useForm } from "react-hook-form"
import * as Yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import styles from "./Login.module.scss"
import { userLogin } from '../data/auth';
import { useNavigate} from "react-router-dom"
import { useAuth } from '../context/AuthContext'

const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).*$/

const validation = Yup.object({
    username: Yup.string().required(),
    password: Yup.string().required()
}
)
const Login = () => {

    const { register, handleSubmit,
        formState: {errors}
     } = useForm({
        resolver: yupResolver(validation)
     });

     const {login} = useAuth();

     const navigate = useNavigate();

    const onSubmit = async (data) => {
      try {
        
        const user = await userLogin(data);

        login(user);

        navigate("/");

      } catch (err) {
        console.log(err.reponse?.data);
      }
    }

  return (
    <div className={styles.loginContainer}>
      <h1>Login</h1>

      <form onSubmit={handleSubmit(onSubmit)}
      className={styles.loginForm}>
        <label htmlFor='usename'>Username</label>
        <input type="text" id='username' {...register("username")}/>
        {errors.username && <span>{errors.username.message}</span>}

        <label>Password</label>
        <input type='password' id='password' {...register("password")}/> 
        {errors.password && <span>{errors.password.message}</span>}

        <button className={styles.subBtn}>Submit</button>
      </form>
    </div>

  )
}

export default Login