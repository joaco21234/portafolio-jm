import React from 'react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import styles from './HeroSection.module.css';
import Beams from '../../reactbits/beams/Beams';

const HeroSection = () => {
  const scrollToNext = () => {
    const nextSection = document.querySelector('.intro-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className={styles.hero}>
      {/* Beams como fondo */}
      <div className={styles.beamsBackground}>
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />
      </div>
      
      <div className={styles.content}>
        {/* Avatar */}
        <div className={styles.avatarSection}>
          <div className={styles.avatarWrapper}>
            <div className={styles.avatar}>
              <div className={styles.initials}>
                JM
              </div>
            </div>
          </div>
        </div>
        
        {/* Name and Title */}
        <div className={styles.textSection}>
          <h1 className={styles.name}>Joaquín Matcovich</h1>
          <p className={styles.title}>Desarrollador Frontend</p>
        </div>
        
        {/* Social Links */}
        <div className={styles.socialSection}>
          <a href="#" className={styles.socialLink} aria-label="GitHub">
            <Github className={styles.socialIcon} />
          </a>
          <a href="#" className={styles.socialLink} aria-label="LinkedIn">
            <Linkedin className={styles.socialIcon} />
          </a>
          <a href="#" className={styles.socialLink} aria-label="Email">
            <Mail className={styles.socialIcon} />
          </a>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator} onClick={scrollToNext}>
        <span className={styles.scrollText}>Scroll para continuar</span>
        <ChevronDown className={styles.scrollArrow} />
      </div>
    </section>
  );
};

export default HeroSection;