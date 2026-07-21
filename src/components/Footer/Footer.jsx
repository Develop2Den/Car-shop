import React from 'react';
import styles from './Footer.module.scss';
import { NavLink } from "react-router-dom";
import Logo from "../Logo/Logo";

const Footer = () => {
  return (
    <footer className={styles.footer}>

      <div className={styles.topDivider} />

      <div className={styles.body}>

        <NavLink
          to="/"
          className={styles.brandBlock}
        >

          <Logo className={styles.footerLogo} />

          <div className={styles.brand}>

            <div className={styles.brandName}>
              ROYAL SUV
            </div>

            <div className={styles.brandTag}>
              Exceptional by Choice
            </div>

          </div>

        </NavLink>

        <div className={styles.center}>

          <NavLink to="/privacy-policy">
            Privacy Policy
          </NavLink>

          <NavLink to="/terms-and-conditions">
            Terms &amp; Conditions
          </NavLink>

        </div>

        <div className={styles.right}>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>

          <a
            href="https://telegram.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram
          </a>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>

        </div>

      </div>

      <div className={styles.subline}>

        <div className={styles.signature}>
          Designed &amp; Developed by Develop2Den
        </div>

      </div>

    </footer>
  );
};

export default Footer;
