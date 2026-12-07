// What this file does: Starts the React app. Why we need it: The browser needs one entry point. How it connects: It loads global styles and renders App inside the HTML root.
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'

// Input: the #root element from index.html. Output: the visible app. Failure: a missing root stops startup with a clear browser error.
createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>,
)
