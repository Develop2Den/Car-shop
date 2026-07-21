import { Link, useParams } from "react-router-dom";
import styles from "./SingleCardPage.module.scss";

import { cars } from "../../data/cars";

function formatLabel(label) {
  switch (label) {
    case "topSpeed":
      return "Top Speed";
    case "acceleration":
      return "Acceleration";
    default:
      return label
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (char) => char.toUpperCase());
  }
}

function SingleCardPage() {

  const { id } = useParams();

  const car = cars.find(
    (item) => item.id === Number(id)
  );

  if (!car) {
    return (
      <section className={styles.page}>
        <div className={styles.container}>
          <h2>Vehicle not found.</h2>
        </div>
      </section>
    );
  }

  const {
          brand,
          model,
          edition,
          image,
          description,
          specifications,
        } = car;

  return (
    <section className={styles.page}>

      <div className={styles.container}>

        <Link
          to="/collections"
          className={styles.backLink}
        >
          ← Back to Collection
        </Link>

        <span className={styles.eyebrow}>
          {brand.toUpperCase()}
        </span>

        <h1 className={styles.title}>
          {model}
        </h1>

        <p className={styles.edition}>
          {edition}
        </p>

        <div className={styles.divider}></div>

        <div className={styles.imageWrapper}>

          <img
            src={image}
            alt={`${brand} ${model}`}
            className={styles.image}
          />

        </div>

        <section className={styles.overviewSection}>

          <h2 className={styles.sectionTitle}>
            Overview
          </h2>

          <p className={styles.description}>
            {description}
          </p>

        </section>

        <section className={styles.specificationsSection}>

          <h2 className={styles.sectionTitle}>
            Specifications
          </h2>

          <div className={styles.specGrid}>

            {Object.entries(specifications).map(([label, value]) => (

              <div
                key={label}
                className={styles.specCard}
              >

                <span className={styles.specLabel}>
                  {formatLabel(label)}
                </span>

                <span className={styles.specValue}>
                    {label === "acceleration"
                      ? `0–100 km/h in ${value}`
                       : value}
                </span>

              </div>

            ))}

          </div>

        </section>

      </div>

    </section>
  );
}

export default SingleCardPage;

