import styles from './Greeting.module.css';

export default function Greeting({ name = 'Друг', message = 'Продолжай изучать React!' }) {
  return (
    <div className={styles.greeting}>
      <strong>Привет, {name.trim() || 'Друг'}!</strong>
      <p>{message}</p>
    </div>
  );
}
