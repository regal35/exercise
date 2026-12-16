import { Link } from "react-router";
import "./App.css"
function HomePage() {
  return (
    <>
      <h1 className="header" style={{ color: "white", fontSize: "32px" }}>
        Hallo !
      </h1>
      <p>
        AKU CINTA INDONESIA !!!
      </p>
      <Link to="/login" className="link">Login</Link>
      <Link to="/register" className="link">Register</Link>
    </>
  );
}

export default HomePage;