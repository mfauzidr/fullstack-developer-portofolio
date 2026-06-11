import "../tailwind.css";
import { RouterProvider } from "react-router-dom";
import ReactDOM from 'react-dom/client'
import router from "./styles/router";

ReactDOM.createRoot(document.getElementById('root')!).render(  
  <RouterProvider router={router} />
)
