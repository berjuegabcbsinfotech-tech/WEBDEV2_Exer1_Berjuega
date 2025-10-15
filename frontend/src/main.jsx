import { StrictMode } from 'react'       // Ensures React runs in strict mode for highlighting potential problems
import { createRoot } from 'react-dom/client' // New React 18 root API
import './index.css'                     // Import global CSS
import App from './App.jsx'              // Import main App component

// Create a root and render the App inside StrictMode
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
