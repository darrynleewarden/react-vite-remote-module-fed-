import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App.tsx'

// Export a mount function for module federation
export default function mount(containerId = 'root', config = {}) {
  const container = document.getElementById(containerId)
  if (container) {
    createRoot(container).render(
      <StrictMode>
        <App config={config} />
      </StrictMode>,
    )
  }
}

// Auto-mount if running as standalone (not loaded as a remote module)
if (typeof window !== 'undefined' && document.getElementById('root')) {
  mount()
}