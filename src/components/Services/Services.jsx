import styles from './Services.module.css';
import { SERVICES } from '../../data/siteData';
import { naira, openWhatsApp } from '../../utils/whatsapp';
import { FaWhatsapp } from 'react-icons/fa6';

export default function Services({ cart, toggle }) {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.tag}>Services & Pricing</div>
        <h2 className={styles.title}>What we do for you</h2>
        <p className={styles.para}>Select the services you need, then check out on WhatsApp for follow-up.</p>
        <div className={styles.cards}>
          {SERVICES.map((s) => {
            const added = cart.includes(s.name);
            return (
              <div className={styles.card} key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <div className={styles.price}>{naira(s.price)}</div>
                <div className={styles.actions}>
                  <button className={`${styles.addBtn} ${added ? styles.navyOn : styles.navy}`} onClick={() => toggle(s.name)}>
                    {added ? '✓ Added' : '+ Add'}
                  </button>
                  <button
                    className={styles.btn}
                    onClick={() => openWhatsApp(`Hello Blends, I want to request the services: ${s.name} (${naira(s.price)}). Please follow up.`)}
                  >
                    Follow up <FaWhatsapp />
                  </button>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
