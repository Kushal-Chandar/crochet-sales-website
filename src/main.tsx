import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { reloadOnce } from '@/lib/reload-once'

// Vite reports here when a script file it needed has gone (an old copy of the page after a publish).
window.addEventListener('vite:preloadError', () => reloadOnce())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
