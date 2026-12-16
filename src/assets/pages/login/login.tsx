import styles from "./login.module.css";

interface LoginProps {
  onBack: () => void;
}

export default function Login({ onBack }: LoginProps) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Silakan Login</h1>
      
      <button onClick={onBack} className={styles.backButton}>
        Back to Home
      </button>
    </div>
  );
}