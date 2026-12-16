import { Link } from "react-router";
import style from './login.module.css';
function LoginPages() {
  return (
    <div>
      <h1 className={`$(style.first} ${style.second}`}>Login Pages</h1>
      <Link to="/" className={`${style.link}`}>Home</Link>
    </div>
  );
}

export default LoginPages;
