import React from 'react';
import styles from './HomePage.module.css';
import Header from './Components/Header';
import Main from './Components/Main/Main';
import Footer from './Components/Footer';


function HomePage() {
    return (
        <div className={styles.homePage}>
          <Header />
          <Main />
          <Footer />
        </div>
      );
}

export default HomePage;
