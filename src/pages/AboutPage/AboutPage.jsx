import React from 'react';
import styles from './AboutPage.module.scss';

function AboutPage() {
    return (
      <section className={styles.about}>

          <div className={styles.container}>

        <span className={styles.eyebrow}>
          ROYAL SUV
        </span>

              <h1 className={styles.title}>
                  Crafted for Those
                  <br />
                  Who Expect More
              </h1>

              <div className={styles.line}></div>

              <p className={styles.lead}>
                  Royal SUV is an independent luxury showroom created for people who
                  appreciate exceptional automobiles, timeless elegance and
                  uncompromising quality. Every vehicle presented in our collection is
                  selected not only for its engineering excellence, but also for the
                  emotions it inspires.
              </p>

              <section className={styles.block}>

                  <h2>Our Philosophy</h2>

                  <p>
                      Luxury is never about excess.
                      It is about precision, confidence and attention to every detail.
                      We believe that an exceptional automobile should reflect the
                      personality of its owner while delivering an experience beyond
                      ordinary transportation.
                  </p>

              </section>

              <section className={styles.block}>

                  <h2>Curated Collection</h2>

                  <p>
                      Our showroom brings together some of the world's most remarkable
                      luxury SUVs. Each model is chosen for its craftsmanship,
                      sophisticated design and technological innovation, creating a
                      collection worthy of the Royal SUV name.
                  </p>

              </section>

              <section className={styles.block}>

                  <h2>Beyond the Drive</h2>

                  <p>
                      We believe that owning a luxury vehicle is more than making a
                      purchase. It is becoming part of a lifestyle where elegance,
                      performance and prestige coexist. Every interaction with Royal SUV
                      is designed to reflect those values.
                  </p>

              </section>

              <blockquote className={styles.quote}>

                  <p>
                      "Luxury is not measured by what you own.
                      It is defined by what you choose."
                  </p>

                  <span>
            Exceptional by Choice
          </span>

              </blockquote>

          </div>

      </section>
    );
}

export default AboutPage;
