import React from 'react';
import styles from './Main.module.css';
import Article from '../Article/Article';
import Aside from '../Aside/Aside';


function Main() {
  return (
    <main className={styles.main}>
      <Article />
      <Aside />
    </main>
  );
}

export default Main;