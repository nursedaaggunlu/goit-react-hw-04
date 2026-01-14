import styles from "./ErrorMessage.module.css";

export default function ErrorMessage() {
  return (
    <div className={styles.error}>
      <p>Something went wrong… Please try again.</p>
    </div>
  );
}
