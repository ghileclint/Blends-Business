import { useState } from "react";
import styles from "./Header.module.css";
import Logo from "../Logo/Logo";
import {
  FaHouse,
  FaUsers,
  FaBriefcase,
  FaPhone,
  FaArrowRight,
} from "react-icons/fa6";

const LINKS = [
  ["Home", "#home", <FaHouse />],
  ["About Us", "#about", <FaUsers />],
  ["Our Services", "#services", <FaBriefcase />],
  ["Contact Us", "#contact", <FaPhone />],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <div className={`${styles.nav}`}>
        <a href="#home" className={styles.brand}>
          <Logo size={46} />
          <span>
            Blends Management <br /> Consultancy Limited
          </span>
        </a>
        <button
          className={styles.burger}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
        <nav
          className={`${styles.links} ${open ? styles.open : ""}`}
          onClick={() => setOpen(false)}
        >
          {LINKS.map(([label, href, icon]) => (
            <a key={label} href={href} className={styles.link}>
              {icon} {label}
            </a>
          ))}
          <a href="#services" className={`${styles.btn} ${styles.gold}`}>
            Get Started
          </a>
        </nav>
      </div>
    </header>
  );
}
