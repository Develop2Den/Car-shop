import React from 'react';
import styles from './Logo.module.scss';
import logo from '../../assets/svg/royal-suv-logo-dev.svg';

function Logo({ className = "" }) {
  return (
    <div
      className={`${styles.logo} ${className}`}
      aria-label="Royal SUV Logo"
    >
      <img
        src={logo}
        alt="Royal SUV"
        className={styles.logoSvg}
      />
    </div>
  );
}
export default Logo;