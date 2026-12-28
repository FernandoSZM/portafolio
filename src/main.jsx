import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'

const { default: Page } = await (location.pathname === '/projects' || location.pathname === '/projects/'
  ? import('./components/gallery/Gallery.jsx')
  : import('./App.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
