import React, { useEffect, useRef, useState } from 'react';
import styles from './HeroShowroom.module.scss';

import theatreBackground from '../../assets/images/hero/Театр.png';
import { cars } from '../../data/cars';

const DISPLAY_TIME = 8000;
const FADE_TIME = 1000;
const BLACK_TIME = 500;
const CYCLE_TIME = DISPLAY_TIME + FADE_TIME + BLACK_TIME + FADE_TIME;

function HeroShowroom() {

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDark, setIsDark] = useState(false);

  const startTimerRef = useRef(null);
  const intervalRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const lightTimerRef = useRef(null);

  const currentCar = cars[currentIndex];

  const showNextCar = () => {
    setCurrentIndex(prevIndex =>
      prevIndex === cars.length - 1
        ? 0
        : prevIndex + 1
    );
  };

  const runCycle = () => {

    setIsDark(true);

    fadeTimerRef.current = setTimeout(() => {

      showNextCar();

      lightTimerRef.current = setTimeout(() => {
        setIsDark(false);
      }, BLACK_TIME);

    }, FADE_TIME);

  };

  useEffect(() => {

    startTimerRef.current = setTimeout(() => {

      runCycle();

      intervalRef.current = setInterval(
        runCycle,
        CYCLE_TIME
      );

    }, DISPLAY_TIME);

    return () => {

      if (startTimerRef.current !== null) {
        clearTimeout(startTimerRef.current);
      }

      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }

      if (fadeTimerRef.current !== null) {
        clearTimeout(fadeTimerRef.current);
      }

      if (lightTimerRef.current !== null) {
        clearTimeout(lightTimerRef.current);
      }

    };

  }, []);

  return (
    <section className={styles.hero}>

      <img
        src={theatreBackground}
        className={styles.heroBackground}
        alt=""
        aria-hidden="true"
      />

      <div className={styles.overlay}></div>

      <div
        className={`${styles.blackOverlay} ${
          isDark ? styles.blackVisible : ''
        }`}
      ></div>

      <div className={styles.container}>

        <div className={styles.content}>

          <div className={styles.info}>

            <h1 className={styles.title}>
              ROYAL SUV
            </h1>

            <h2 className={styles.subtitle}>
              {currentCar.brand} {currentCar.model}
            </h2>

          </div>

          <div className={styles.stage}>

            <div className={styles.carPlaceholder}>

              <img
                src={currentCar.image}
                className={`${styles.car} ${styles[currentCar.cssClass]}`}
                alt={`${currentCar.brand} ${currentCar.model}`}
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroShowroom;
