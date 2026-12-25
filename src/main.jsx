import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './pages/home.jsx'
import Contact from './pages/contact.jsx'
import Services from './pages/services.jsx'
import About from './pages/about.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)
