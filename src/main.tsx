import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'geist/css/sans.css'
import 'geist/css/mono.css'
import 'geist/css/pixel.css'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
