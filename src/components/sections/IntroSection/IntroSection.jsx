import React from 'react';
import { Code, Database, Globe } from 'lucide-react';
import styles from './IntroSection.module.css';

const IntroSection = () => {
  const specialties = [
    {
      icon: Code,
      title: 'Frontend',
      description: 'React, Vue, Angular y las mejores prácticas de UI/UX'
    },
    {
      icon: Database,
      title: 'Backend',
      description: 'Node.js, Python, bases de datos y APIs RESTful'
    },
    {
      icon: Globe,
      title: 'Full Stack',
      description: 'Soluciones completas desde la idea hasta el deploy'
    }
  ];

  return (
    <section className={`${styles.section} intro-section`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Hola, soy un desarrollador apasionado
          </h2>
          <p className={styles.description}>
            Me especializo en crear experiencias digitales excepcionales usando las últimas tecnologías. 
            Disfruto transformando ideas complejas en soluciones elegantes y funcionales.
          </p>
        </div>
        
        <div className={styles.specialties}>
          {specialties.map((specialty, index) => {
            const IconComponent = specialty.icon;
            return (
              <div key={index} className={styles.specialtyCard}>
                <div className={styles.iconContainer}>
                  <IconComponent className={styles.icon} />
                </div>
                <h3 className={styles.specialtyTitle}>{specialty.title}</h3>
                <p className={styles.specialtyDescription}>{specialty.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IntroSection;