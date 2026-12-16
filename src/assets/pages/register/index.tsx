import { Link } from "react-router";
import style from './register.module.css';
export default function RegisterPage() {
  return (
    <>
      <h1 className={`$(style.first} ${style.second}`}>Register Page</h1>
      <Link to="/" className={`${style.link}`}>Home</Link>
    </>
  );
}
