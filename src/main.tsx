import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from '@/App'
import './index.css'
import { ThemeProvider } from '@/context/ThemeContext'
import { Analytics } from '@vercel/analytics/react' 

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
    <Analytics />
  </React.StrictMode>,
)
