import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AOS from "aos";           // ← Add this
import "aos/dist/aos.css";
AOS.init({
  duration: 1000,      // Animation duration (ms)
  once: true,          // Animate only once
  easing: "ease-out-cubic",
  offset: 100,         // Distance from viewport
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
