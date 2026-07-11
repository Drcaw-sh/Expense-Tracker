import React, { createContext, useContext, useEffect, useState } from 'react'
import { mockCategories } from "../data/mock";

export const CategoryContext = createContext();

export const CategoryProvider = ({children}) => {

    const [categories, setCategories] = useState(() => {
        const saved = localStorage.getItem("categories");

        try {
            return saved ? JSON.parse(saved) : mockCategories;
        } catch (error) {
            return mockCategories;
        }
    });

    useEffect(() => {
            localStorage.setItem(
                "categories", JSON.stringify(categories)
            );
        }, [categories])

    const addCategory = (category => {
        setCategories((prev) => [
            ...prev, {
                id: Date.now(),
                ...category
            }
        ])
    })

    const deleteCategory = (id) => {
        setCategories((prev) => prev.filter((cat) => cat.id !== id))
    }

  return (
    <CategoryContext.Provider
    value={{
        categories,
        addCategory,
        deleteCategory
    }}>
        {children}
    </CategoryContext.Provider>
  )
}

export const useCategory = () => {
    return useContext(CategoryContext);
}