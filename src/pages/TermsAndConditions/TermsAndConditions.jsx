import styles from "./TermsAndConditions.module.scss";

function TermsPage() {
  return (
    <section className={styles.terms}>

      <div className={styles.container}>

        <span className={styles.eyebrow}>
          ROYAL SUV
        </span>

        <h1 className={styles.title}>
          Terms &amp; Conditions
        </h1>

        <div className={styles.line}></div>

        <p className={styles.lead}>
          Welcome to Royal SUV. By accessing this website, you agree to use its
          content responsibly and in accordance with the following terms and
          conditions. This website has been created as a premium demonstration
          project showcasing luxury automotive design and user experience.
        </p>

        <section className={styles.block}>

          <h2>Website Purpose</h2>

          <p>
            Royal SUV is presented as a concept showroom intended to demonstrate
            branding, interface design and the presentation of luxury vehicles.
            Unless otherwise stated, the information contained on this website
            should be regarded as illustrative.
          </p>

        </section>

        <section className={styles.block}>

          <h2>Intellectual Property</h2>

          <p>
            The design, graphics, branding and written content presented within
            this project are protected as creative work. They may not be copied,
            reproduced or redistributed without appropriate permission.
          </p>

        </section>

        <section className={styles.block}>

          <h2>External Resources</h2>

          <p>
            Links to external websites and social media platforms are provided
            for convenience and demonstration purposes only. Royal SUV is not
            responsible for the content or policies of third-party services.
          </p>

        </section>

        <section className={styles.block}>

          <h2>Changes to These Terms</h2>

          <p>
            These Terms &amp; Conditions may be updated as the project evolves.
            Continued use of the website constitutes acceptance of any future
            revisions.
          </p>

        </section>

        <blockquote className={styles.quote}>

          <p>
            Excellence begins with
            attention to every detail.
          </p>

          <span>
            Exceptional by Choice
          </span>

        </blockquote>

      </div>

    </section>
  );
}

export default TermsPage;