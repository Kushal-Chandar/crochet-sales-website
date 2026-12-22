import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { reloadOnce } from '@/lib/reload-once'
import { viewerIsOpenInHistory } from '@/lib/links'

// Vite reports here when a script file it needed has gone (an old copy of the page after a publish).
window.addEventListener('vite:preloadError', () => reloadOnce())

// Reloaded with the photo viewer open: it starts closed, so forget that it was.
if (viewerIsOpenInHistory()) window.history.replaceState(null, '')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
