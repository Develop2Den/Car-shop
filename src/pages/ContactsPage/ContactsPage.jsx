import React from 'react';
import styles from './ContactsPage.module.scss';

function ContactsPage() {
  return (
    <section className={styles.contact}>

      <div className={styles.container}>

        <span className={styles.eyebrow}>
          ROYAL SUV
        </span>

        <h1 className={styles.title}>
          Get in Touch
        </h1>

        <div className={styles.line}></div>

        <p className={styles.lead}>
          We appreciate your interest in Royal SUV.
          Whether you have questions about our collection or would simply like
          to learn more about our vision, we would be delighted to hear from
          you.
        </p>

        <div className={styles.grid}>

          <div className={styles.info}>

            <h2>General Enquiries</h2>

            <p>
              Email
            </p>

            <a href="mailto:info@royalsuv.com">
              info@royalsuv.com
            </a>

            <h2>Opening Hours</h2>

            <p>
              Monday – Friday
            </p>

            <strong>
              09:00 – 18:00
            </strong>

            <p className={styles.note}>
              Online enquiries are accepted 24 hours a day.
            </p>

          </div>

          <div className={styles.map}>

            <h2>
              Inspiration Location
            </h2>

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d620.6545526082533!2d-0.09832083033473141!3d51.52022003272549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b569de38cd5%3A0xc891c38c7372282b!2sBarbican!5e0!3m2!1suk!2sua!4v1701864190875!5m2!1suk!2sua"
              loading="lazy"
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

        </div>

        <blockquote className={styles.quote}>

          <p>
            We look forward to welcoming you
            into the world of Royal SUV.
          </p>

          <span>
            Exceptional by Choice
          </span>

        </blockquote>

      </div>

    </section>
  );
}

export default ContactsPage;
