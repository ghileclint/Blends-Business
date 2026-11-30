import { useEffect, useRef, useState } from "react";
import styles from "./AdsCarousel.module.css";
import { SLIDE_SECONDS } from "../../data/siteData";

import vid1 from "../../assets/video ad .mp4";
import vid from "../../assets/cac.mp4";
import design1 from "../../assets/brand-graphics.png";
import myVid from "../../assets/video ad3.mp4";
import design2 from "../../assets/business name registration.png";
import vid2 from "../../assets/video ad1.mp4";

const ADS = [
  { type: "video", src: vid, title: "Video ad slide" },
  { type: "video", src: vid1, title: "Video ad slide" },
  { type: "image", src: design1, title: "Graphic ad slide" },
  { type: "video", src: myVid, title: "Video ad slide" },
  { type: "image", src: design2, title: "Graphic ad slide 2" },
  { type: "video", src: vid2, title: "Video ad slide 2" },
];

export default function AdsCarousel() {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(0);
  const videos = useRef([]);
  const total = ADS.length;

  const go = (step) => setIndex((i) => (i + step + total) % total);

  // Images advance after a few seconds. Videos wait until they finish (onEnded).
  useEffect(() => {
    if (ADS[index].type === "video") return;
    const id = setTimeout(() => go(1), SLIDE_SECONDS * 1000);
    return () => clearTimeout(id);
  }, [index]);

  // Pause any video that is no longer on screen.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (v && i !== index) v.pause();
    });
  }, [index]);

  return (
    <section id="ads" className={` ${styles.section}`}>
      <div>
        <div
          className={styles.carousel}
          onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); // swipe left = next, right = previous
          }}
        >
          <div
            className={styles.track}
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {ADS.map((ad, i) => (
              <div className={styles.slide} key={i}>
                {ad.type === "video" ? (
                  ad.src ? (
                    <video
                      ref={(el) => (videos.current[i] = el)}
                      src={ad.src}
                      controls
                      playsInline
                      preload="metadata"
                      onEnded={() => go(1)}
                    />
                  ) : (
                    `${ad.title} (add .mp4)`
                  )
                ) : ad.src ? (
                  <img src={ad.src} alt={ad.title} />
                ) : (
                  `${ad.title} (add image)`
                )}
              </div>
            ))}
          </div>
          <button
            className={`${styles.arrow} ${styles.prev}`}
            onClick={() => go(-1)}
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            className={`${styles.arrow} ${styles.next}`}
            onClick={() => go(1)}
            aria-label="Next"
          >
            ›
          </button>
        </div>

        <div className={styles.dots}>
          {ADS.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === index ? styles.dotOn : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
