import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './assets/pages/MainPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)