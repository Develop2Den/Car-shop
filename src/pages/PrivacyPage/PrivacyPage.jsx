import styles from "./PrivacyPage.module.scss";

function PrivacyPage() {
  return (
    <section className={styles.privacy}>

      <div className={styles.container}>

        <span className={styles.eyebrow}>
          ROYAL SUV
        </span>

        <h1 className={styles.title}>
          Privacy Policy
        </h1>

        <div className={styles.line}></div>

        <p className={styles.lead}>
          Royal SUV respects your privacy and values the trust of every visitor.
          This website has been created as a premium demonstration project and
          is intended to showcase design, branding and user experience.
        </p>

        <section className={styles.block}>

          <h2>Information We Collect</h2>

          <p>
            At the present time, Royal SUV does not intentionally collect,
            store or process personal information from visitors. No user
            accounts, payment information or customer profiles are maintained
            through this demonstration website.
          </p>

        </section>

        <section className={styles.block}>

          <h2>Cookies & Analytics</h2>

          <p>
            This project may use standard browser technologies to improve
            performance and user experience. Should analytical or marketing
            services be introduced in the future, this policy will be updated
            accordingly.
          </p>

        </section>

        <section className={styles.block}>

          <h2>Third-Party Services</h2>

          <p>
            External links, including social media platforms and interactive
            maps, are provided solely for demonstration purposes. Their privacy
            practices are governed by their respective policies.
          </p>

        </section>

        <section className={styles.block}>

          <h2>Future Updates</h2>

          <p>
            As Royal SUV evolves, this Privacy Policy may be revised to reflect
            future services, legal requirements and improvements to the user
            experience.
          </p>

        </section>

        <blockquote className={styles.quote}>

          <p>
            Your trust is valued as highly
            as the vehicles we present.
          </p>

          <span>
            Royal SUV
          </span>

        </blockquote>

      </div>

    </section>
  );
}

export default PrivacyPage;