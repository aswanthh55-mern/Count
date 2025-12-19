import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Count from './Count.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <Count />
  </>,
)


// Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass