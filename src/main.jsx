import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ExpenseProvider } from './context/ExpenseContext.jsx'
import { CategoryProvider } from './context/CategoryContext.jsx'
import { ThemeContext, ThemeProvider } from './context/ThemeContext.jsx'
import AuthProvider from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CategoryProvider>
        <ExpenseProvider>
          <ThemeProvider>
            <AuthProvider>
              <App />
            </AuthProvider>
          </ThemeProvider>
        </ExpenseProvider>
        </CategoryProvider>
    </BrowserRouter>
  </StrictMode>,
)
