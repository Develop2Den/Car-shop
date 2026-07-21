import styles from "./Collections.module.scss";
import { Link } from "react-router-dom";

import { cars } from "../../data/cars";

function CollectionsPage() {
  return (
    <section className={styles.collection}>

      <div className={styles.container}>

        <span className={styles.eyebrow}>
          ROYAL SUV
        </span>

        <h1 className={styles.title}>
          Our Collection
        </h1>

        <div className={styles.line}></div>

        <p className={styles.subtitle}>
          Discover an exclusive selection of the world's most luxurious SUVs,
          carefully chosen for those who appreciate craftsmanship, performance
          and timeless design.
        </p>

        <ul className={styles.list}>

          {cars.map(
            ({
               id,
               brand,
               model,
               edition,
               image,
             }) => (

              <li
                key={id}
                className={styles.card}
              >

                <Link
                  to={`/collections/${id}`}
                  className={styles.cardLink}
                >

                  <div className={styles.imageWrapper}>

                    <img
                      src={image}
                      alt={`${brand} ${model}`}
                      className={styles.image}
                    />

                  </div>

                  <div className={styles.content}>

                    <h2 className={styles.brand}>
                      {brand}
                    </h2>

                    <p className={styles.model}>
                      {model}
                    </p>

                    <p className={styles.edition}>
                      {edition}
                    </p>

                    <div className={styles.footer}>

                      <span className={styles.details}>
                        Explore
                        <span className={styles.arrow}>
                          →
                        </span>
                      </span>

                    </div>

                  </div>

                </Link>

              </li>

            )
          )}

        </ul>

      </div>

    </section>
  );
}

export default CollectionsPage;
