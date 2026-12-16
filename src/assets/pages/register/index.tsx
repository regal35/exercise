import styles from "./register.module.css";

interface RegisterProps {
  onBack: () => void;
}

export default function Register({ onBack }: RegisterProps) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Silakan untuk Registrasi</h1>
      
      <button onClick={onBack} className={styles.backButton}>
        Back to Home
      </button>
    </div>
  );
}