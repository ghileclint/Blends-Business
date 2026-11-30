import styles from "./Hero.module.css";
import { openWhatsApp } from "../../utils/whatsapp";
import HeroImg from "../../assets/register.jpg";
import { FaWhatsapp } from "react-icons/fa6";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.tag}>
        Business Registration, Consultancy & Compliance
      </div>

      <div className={styles.heroContent}>
        <div className={styles.contentContainer}>
          <div>
            <h1>
              We blend strategy and compliance to{" "}
              <span>build businesses that last.</span>
            </h1>
            <p>
              Blends Consulting empowers business through innovative consulting,
              delivering seamless business registration, expert etiquette
              guidance & comprehensive training for sustainable business growth.{" "}
              <br />
              From CAC registration to annual returns, licensing and management
              advisory. We handle the paperwork and the planning so you can
              focus on growth.
            </p>
          </div>
          <div className={styles.row}>
            <a href="#services" className={`${styles.btn} ${styles.gold}`}>
              View Services & Prices
            </a>
            <button
              className={`${styles.btn} ${styles.ghost}`}
              onClick={() =>
                openWhatsApp(
                  "Hello Blends Business Management Consultancy, I would like to make an inquiry.",
                )
              }
            >
              <FaWhatsapp /> Chat
            </button>
          </div>
        </div>
        <div className={styles.imgContainer}>
          <img src={HeroImg} alt="Hero Image" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
