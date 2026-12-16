import { useState } from "react";
import "./MainPage.css";
import Login from "./login/login";
import Register from "./register/index";

type Page = "home" | "login" | "register";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  if (currentPage === "login") {
    return <Login onBack={() => setCurrentPage("home")} />;
  }

  return currentPage === "register" ? (
    <Register onBack={() => setCurrentPage("home")} />
  ) : (
    <div className="home-container">
      <h1 className="home-title">Hallo !</h1>

      <div className="button-group">
        <button
          onClick={() => setCurrentPage("login")}
          className="btn btn-login"
        >
          Login
        </button>

        <button
          onClick={() => setCurrentPage("register")}
          className="btn btn-register"
        >
          Register
        </button>
      </div>
    </div>
  );
}