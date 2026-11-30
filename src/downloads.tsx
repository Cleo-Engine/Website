import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Downloads } from './pages/Downloads'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Downloads />
  </StrictMode>,
)
