import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './Styles/index.css'
import { Perfil_Estudiante } from './components/Perfil_Estudiante.jsx/Perfil_Estudiante.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>    
    <Perfil_Estudiante  />
  </StrictMode>,


)