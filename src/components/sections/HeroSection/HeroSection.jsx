import React from 'react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import styles from './HeroSection.module.css';
import SplitText from "../../../components/reactbits/splitText";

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

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

<SplitText
  text="Hello, GSAP!"
  className="text-2xl font-semibold text-center"
  delay={100}
  duration={0.6}
  ease="power3.out"
  splitType="chars"
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="center"
  onLetterAnimationComplete={handleAnimationComplete}
/>

  return (
    <section className={styles.hero}>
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
          <h1 className>
            <SplitText
              text="Joaquin Matcovich"
              className="text-2xl font-semibold text-center"
              delay={100}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
              onLetterAnimationComplete={handleAnimationComplete}
/>
          </h1>

          <p className={styles.title}>Desarrollador Frontend</p>
        </div>
        
        {/* Social Links */}
        <div className={styles.socialSection}>
          <a href="https://github.com/joaco21234?tab=repositories" className={styles.socialLink} aria-label="GitHub">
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