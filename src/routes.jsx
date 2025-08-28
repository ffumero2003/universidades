import { createBrowserRouter } from "react-router-dom"
import PaisesDetalle from "./components/paisesDetalle"
import Paises from "./components/paises"
import App from "./App"

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {index: true, element: <Paises />},
      {path: ":country", element: <PaisesDetalle /> }
    ]
  }
])

export default router