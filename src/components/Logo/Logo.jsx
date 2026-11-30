import styles from "./Logo.module.css";
import logo from "../../assets/logo.png";

export default function Logo({ size = 48 }) {
  return (
    <div className={styles.logo} style={{ width: size, height: size }}>
      {logo ? <img src={logo} alt="Blends logo" /> : "YOUR LOGO HERE"}
    </div>
  );
}
