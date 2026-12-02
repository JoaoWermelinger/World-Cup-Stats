import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ClientRoutes from './routes'
import 'react-flagpack/dist/style.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <ClientRoutes/>
  </StrictMode>,
)
