import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Easter egg for anyone who opens the browser console.
console.log(
  '%cwhat are you trying to do here? | ¿qué estás intentando hacer aquí?',
  'color: #b08d57; font-size: 14px; font-weight: 600;',
)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
