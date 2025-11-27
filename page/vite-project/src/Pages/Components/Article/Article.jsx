import React from 'react';
import styles from './Article.module.css';
import Section from '../Section/Section';


function Article() {
  return (
    <article className={styles.article}>
      <Section />
      <Section />
      <Section />
    </article>
  );
}

export default Article;