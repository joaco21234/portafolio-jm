import React from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './ScrollIndicator.module.css';

const ScrollIndicator = () => {
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className={styles.container} onClick={scrollToNext}>
      <div className={styles.content}>
        <span className={styles.text}>Scroll para continuar</span>
        <ChevronDown className={styles.arrow} />
      </div>
    </div>
  );
};

export default ScrollIndicator;