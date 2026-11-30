import styles from "./CheckoutBar.module.css";
import { SERVICES } from "../../data/siteData";
import { naira, openWhatsApp } from "../../utils/whatsapp";

// Appears once at least one service is added. Checkout sends the whole list to WhatsApp.
export default function CheckoutBar({ cart, onClear }) {
  if (!cart.length) return null;
  const items = cart.map((name) => SERVICES.find((s) => s.name === name));
  const total = items.reduce((sum, s) => sum + s.price, 0);

  const checkout = () => {
    const lines = items
      .map((s, i) => `${i + 1}. ${s.name} - ${naira(s.price)}`)
      .join("\n");
    openWhatsApp(
      `Hello Blends, I would like to make enquires about:\n${lines}\nTotal: ${naira(total)}\nPlease follow up.`,
    );
  };

  return (
    <div className={styles.bar}>
      <div className={styles.text}>
        <div>
          <b>
            {cart.length} service{cart.length > 1 ? "s" : ""} selected
          </b>{" "}
          <br />
          Total = {naira(total)}
        </div>

        <button
          className={`${styles.btn} ${styles.whatsapp}`}
          onClick={checkout}
        >
          Checkout on WhatsApp
        </button>
      </div>

      <div className={styles.actions}>
        <button
          className={`${styles.btn} ${styles.ghost}`}
          onClick={onClear}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
