import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Easter egg for anyone who opens the browser console.
console.log('what are you trying to do here?\n\n¿qué estás intentando hacer aquí?')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
