import { useState } from "react";
import styles from "./Contact.module.css";
import { CONTACT } from "../../data/siteData";
import { openWhatsApp } from "../../utils/whatsapp";
import { FaPhone, FaWhatsapp } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa6";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <section id="contact" className={`${styles.section} ${styles.alt}`}>
      <div className={styles.tag}>Contact</div>
      <h2 className={styles.title}>Let’s talk business</h2>
      <div className={`${styles.wrap} ${styles.grid}`}>
        <div className={styles.form}>
          <input
            placeholder="Your name"
            value={form.name}
            onChange={update("name")}
          />
          <input
            placeholder="Your phone number"
            value={form.phone}
            onChange={update("phone")}
          />
          <textarea
            rows={4}
            placeholder="How can we help?"
            value={form.message}
            onChange={update("message")}
          />
          <button
            className={`${styles.btn}`}
            onClick={() =>
              openWhatsApp(
                `Inquiry from ${form.name} (${form.phone}): ${form.message}`,
              )
            }
          >
            <FaWhatsapp /> Send Inquiry
          </button>
        </div>

        <div className={styles.contactInfo}>
          <p>
            <FaLocationDot /> {CONTACT.address}
          </p>
          <p>
            <FaPhone /> {CONTACT.phone}
          </p>
          <p>
            <FaEnvelope /> {CONTACT.email}
          </p>
          <button
            className={`${styles.btn}`}
            onClick={() =>
              openWhatsApp("Hello Blends, I would like to make an inquiry.")
            }
          >
            <FaWhatsapp /> Chat
          </button>
        </div>
      </div>
    </section>
  );
}
