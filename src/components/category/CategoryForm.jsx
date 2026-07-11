import React, { useState } from 'react'
import { useCategory } from '../../context/CategoryContext'
import styles from "./CategoryForm.module.scss"

const CategoryForm = () => {

    const { addCategory } = useCategory();

    const [formData, setFormData] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        addCategory({name: formData});

        setFormData("");
    };

  return(
    <form onSubmit={handleSubmit}
    className={styles.addForm}>
        <input type='text' 
        placeholder='Add Category'
        value={formData} 
        onChange={(e) => setFormData(e.target.value)} />
        <button type="submit">Add</button>
    </form>
  ) 
}

export default CategoryForm