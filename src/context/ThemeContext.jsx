import { createContext, useEffect, useState, useContext } from "react";

export const ThemeContext = createContext();

function ThemeProvider({children}) {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "light";
    });

    
    useEffect(() => {
        console.log("changed", theme)
        localStorage.setItem("theme", theme);
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme])

    const toggleTheme = () => {
        console.log("clicked")
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
};

export { ThemeProvider };

const useTheme = () => {

  return useContext(ThemeContext);
}

export default useTheme