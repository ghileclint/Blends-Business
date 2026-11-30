import styles from "./GraphicsGallery.module.css";
import graphic1 from "../../assets/brand graphics2.png";
import graphic2 from "../../assets/annual returns.jpg";
import graphic3 from "../../assets/brand graphics2.png";
import graphic4 from "../../assets/brand-graphics.png";
import graphic5 from "../../assets/business name registration.png";
import graphic6 from "../../assets/business-name.jpg";
import graphic7 from "../../assets/company registration.jpg";
import graphic8 from "../../assets/business name vs company.jpg";

const GRAPHICS = [
  { src: graphic1, title: "Graphic ad 1" },
  { src: graphic2, title: "Graphic ad 2" },
  { src: graphic3, title: "Graphic ad 3" },
  { src: graphic4, title: "Graphic ad 4" },
  { src: graphic5, title: "Graphic ad 5" },
  { src: graphic6, title: "Graphic ad 6" },
  { src: graphic7, title: "Graphic ad 7" },
  { src: graphic8, title: "Graphic ad 8" },
];

export default function GraphicsGallery() {
  const slides = [...GRAPHICS, ...GRAPHICS];

  return (
    <section className={styles.section}>
      <div className={styles.subSection}>
        <div className={styles.slider}>
          <div className={styles.gallery}>
            {slides.map((g, i) => (
              <div className={styles.item} key={i}>
                {g.src ? (
                  <img src={g.src} alt={g.title} loading="lazy" />
                ) : (
                  `${g.title} (add image)`
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
