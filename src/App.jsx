import styles from './App.module.scss';
import Header from './component/Header/Header.jsx';

function App() {
    return (
        <>
            <Header />
            <div className={styles.app}>
                <h1>ЗДЕСЬ САМЫЕ КРУТЫЕ ТАЧКИ!!!</h1>
            </div>
        </>
    );
}

export default App;
