import React from 'react';
import styles from './Header.module.scss';
import Logo from '../Logo/Logo';
import { NavLink } from "react-router-dom";




function Header() {
  return (
    <header className={styles.headerWrap}>

      <div className={styles.headerInner}>

        <NavLink
          to="/"
          className={styles.left}
        >
          <Logo className={styles.headerLogo} />

          <div className={styles.brand}>

            <div className={styles.brandName}>
              ROYAL SUV
            </div>

            <div className={styles.brandTag}>
              Exceptional by Choice
            </div>

          </div>

        </NavLink>

        <nav
          className={styles.navigation}
          aria-label="Primary Navigation"
        >

          <ul className={styles.navList}>

            <li>
              <NavLink
                to="/collections"
                className={({ isActive }) => isActive ? styles.active : ""}
              >
                Collection
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/gallery"
                className={({ isActive }) => isActive ? styles.active : ""}>
                Gallery
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => isActive ? styles.active : ""}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) => isActive ? styles.active : ""}>
                Contact
              </NavLink>
            </li>

          </ul>

        </nav>

      </div>

      <div className={styles.divider}></div>

    </header>
  );
}

export default Header;
