import styles from './Footer.module.css';
import Logo from '../Logo/Logo';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}><Logo size={50} /></div>
      <div>© {new Date().getFullYear()} Blends Management Consultancy Limited</div>
      <div className={styles.gold}>Busines Registration · Consultancy · Compliance</div>
    </footer>
  );
}
