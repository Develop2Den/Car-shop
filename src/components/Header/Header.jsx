import React from 'react';
import styles from './Header.module.scss';
import logo from '../../image/Logo.png';
import Icon from '../Icon';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
    const products = useSelector((state) => state.products.data);
    const favoritesLenght = products.filter((elem) => elem.isFavorite === true);
    // const cartLenght = products.filter(elem => elem.cart.inCart === true);
    const cartTotalQuantity = products.reduce(
        (total, elem) => total + (elem.cart.inCart ? elem.cart.count : 0),
        0,
    );

    return (
        <>
            <header className={styles.head}>
                <div className={styles.header}>
                    <div className={styles.headerTitle}>
                        <Link to="shop">
                            <h1 className={styles.title}>Royal SUV</h1>
                            <img className={styles.logo} src={logo} alt="Logo" />
                        </Link>
                    </div>
                    <ul className={styles.headerNav}>
                        <li>
                            <Link className={styles.headerNavList} to="gallery">
                                Gallery
                            </Link>
                        </li>
                        <li>
                            <NavLink className={styles.headerNavList} to="about">
                                About Us
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className={styles.headerNavList} to="contact">
                                Contacts
                            </NavLink>
                        </li>
                    </ul>
                    <ul className={styles.headerIcon}>
                        <li className={styles.headerIconLists}>
                            {favoritesLenght.length !== 0 && (
                                <div className={styles.quantity}>{favoritesLenght.length}</div>
                            )}
                            <Link to="favorites">
                                <Icon type="favorites" />
                            </Link>
                        </li>
                        <li className={styles.headerIconList}>
                            {cartTotalQuantity !== 0 && (
                                <div className={styles.quantity}>{cartTotalQuantity}</div>
                            )}
                            <Link to="cart">
                                <Icon type="cart" />
                            </Link>
                        </li>
                    </ul>
                </div>
            </header>
            <hr className={styles.hr}></hr>
        </>
    );
}
export default Header;
