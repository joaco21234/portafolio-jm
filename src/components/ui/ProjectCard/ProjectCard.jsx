import React from 'react';
import { ExternalLink, Github, Smartphone } from 'lucide-react';
import styles from './ProjectCard.module.css';

const ProjectCard = ({ 
  title, 
  description, 
  technologies, 
  image, 
  demoUrl, 
  githubUrl,
  gradientClass = 'default'
}) => {
  const IconComponent = image || Smartphone;

  return (
    <div className={styles.card}>
      <div className={`${styles.imageContainer} ${styles[gradientClass]}`}>
        <div className={styles.imageIcon}>
          <IconComponent className={styles.icon} />
        </div>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        
        <div className={styles.technologies}>
          {technologies.map((tech, index) => (
            <span 
              key={index}
              className={styles.techTag}
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className={styles.links}>
          {demoUrl && (
            <a 
              href={demoUrl}
              className={styles.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className={styles.linkIcon} />
              <span>Demo</span>
            </a>
          )}
          {githubUrl && (
            <a 
              href={githubUrl}
              className={`${styles.link} ${styles.githubLink}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className={styles.linkIcon} />
              <span>Código</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;