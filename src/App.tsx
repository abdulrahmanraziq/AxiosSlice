import { createHashRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import AppRoutes from "./router/AppRoutes";

function App() {
  let router =createHashRouter(AppRoutes);
  return <RouterProvider router={router} />;
}

export default App;
