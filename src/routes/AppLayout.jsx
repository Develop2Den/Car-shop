import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import styles from './AppLayout.module.scss';

function AppLayout() {
  return (
    <div className={styles.appLayout}>

      <Header />

      <main className={styles.main}>
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}

export default AppLayout;
