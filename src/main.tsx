// import { StrictMode } from 'react'
import { createRoot } from "react-dom/client";
import "./index.css";
import HomePage from "./App.tsx";
import RegisterPage from "./assets/pages/register/index.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import LoginPages from "./assets/pages/login/login.tsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/login",
    element: <LoginPages />,
  },
]);
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);