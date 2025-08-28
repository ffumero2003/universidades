import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import { UniversityContext } from "./components/context//universityContext.jsx"
import router from "./routes.jsx"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UniversityContext>
       <RouterProvider router={router} /> 
    </UniversityContext>
  </StrictMode>,
)
