import styles from "./About.module.css";

const STATS = [
  ["100+", "Businesses registered"],
  ["Fast", "Quick turnaround"],
  ["100%", "Transparent pricing"],
  ["24/7", "WhatsApp support"],
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.tag}>About Us</div>
      <h2>Your partner from startup to scaling</h2>
      <div className={`${styles.wrap}`}>
        <div>
          <p>
            Blends Business Management Consultancy Limited is a business
            consultancy and registration agency. We help entrepreneurs and
            companies register, comply, and manage their businesses with clarity
            and confidence.
          </p>
          <p>
            <b>Our approach is simple:</b> fast turnaround, transparent pricing
            and personal follow-up on WhatsApp at every step.
          </p>
        </div>
        <div className={styles.stats}>
          {STATS.map(([big, label]) => (
            <div className={styles.stat} key={label}>
              <b>{big}</b>
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
