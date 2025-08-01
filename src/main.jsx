import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Simple direct rendering
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Remove the initial loader after rendering
const loader = document.querySelector('.initial-loader');
if (loader) {
  setTimeout(() => {
    loader.style.display = 'none';
  }, 300);
}

// Disable animations if specified
if (import.meta.env.VITE_DISABLE_ANIMATIONS === 'true') {
  document.body.classList.add("disable-animations");
}

// Check if we're in low-performance mode (set in index.html)
const isLowPerformanceMode = localStorage.getItem('low-performance-mode') === 'true';
const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;

// Disable animations if specified or on low-performance devices
if (import.meta.env.VITE_DISABLE_ANIMATIONS === 'true' || isLowPerformanceMode) {
  document.body.classList.add("disable-animations");
  console.log('Animations disabled due to low-performance mode or device detection');
}

// Register performance monitoring
if (window.performance && !isLowPerformanceMode) {
  const perfObserver = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.name === 'first-contentful-paint') {
        console.log(`FCP: ${entry.startTime}ms`);
      }
    });
  });
  
  perfObserver.observe({ type: 'paint', buffered: true });
}
