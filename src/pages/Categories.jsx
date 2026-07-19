import React from 'react'
import CategoryForm from '../components/category/CategoryForm'
import { useCategory } from '../context/CategoryContext'
import styles from "./Categories.module.scss"

const Categories = () => {

  const { categories, deleteCategory } = useCategory();

  return (
    <div className={styles.categoryPage}>
      <div className={styles.titleCon}>
        <h2 className={styles.title}>Categories</h2>
      </div>
      <div className={styles.formContain}>
        <CategoryForm />
      </div>

      <ul className={styles.list}>
        {categories.map((cat) => (
          <li key={cat.id}
          className={styles.listItems}>{cat.name}
          <button onClick={() => deleteCategory(cat.id)}
            className={styles.sumBtn}>
            Remove
          </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Categories