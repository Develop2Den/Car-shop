import styles from "./GalleryPage.module.scss";
import { gallery } from "../../data/gallery";

function GalleryPage() {
  return (
    <section className={styles.page}>
      <div className={styles.container}>

        <h1 className={styles.title}>
          Gallery
        </h1>

        <p className={styles.subtitle}>
          A curated collection of extraordinary luxury,
          timeless craftsmanship and automotive excellence.
        </p>

        <div className={styles.divider}></div>

        <div className={styles.gallery}>

          {gallery.map((item) => (

            <div
              key={item.id}
              className={`
                ${styles.card}
                ${item.large ? styles.large : ""}
              `}
            >

              <img
                src={item.image}
                alt={`Luxury Gallery ${item.id}`}
                className={styles.image}
              />

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default GalleryPage;