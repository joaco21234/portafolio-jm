import React, { useState, useEffect } from 'react';
import styles from './DependencyLoader.module.css';

const DependencyLoader = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);

    const dependencies = [
        'react@18.2.0',
        'tailwindcss@3.3.0',
        'framer-motion@10.16.4',
        'lucide-react@0.263.1',
        '@types/node@20.5.0',
        'vite@4.4.9'
    ];

    useEffect(() => {
        const interval = setInterval(() => {
        setCurrentStep(prev => {
            if (prev < dependencies.length) {
            setProgress(((prev + 1) / dependencies.length) * 100);
            return prev + 1;
            } else {
            clearInterval(interval);
            setTimeout(onComplete, 1000);
            return prev;
            }
        });
        }, 150);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className={styles.container}>
        <div className={styles.content}>
            <div className={styles.header}>
            <div className={styles.command}>$ npm install</div>
            <div className={styles.progressBar}>
                <div 
                className={styles.progressFill}
                style={{ width: `${progress}%` }}
                />
            </div>
            <div className={styles.percentage}>{Math.round(progress)}%</div>
            </div>
            
            <div className={styles.dependencies}>
            {dependencies.map((dep, index) => (
                <div 
                key={dep}
                className={`${styles.dependency} ${
                    index < currentStep ? styles.completed : 
                    index === currentStep ? styles.installing : styles.pending
                }`}
                >
                <span className={styles.icon}>
                    {index < currentStep ? '✓' : index === currentStep ? '⏳' : '○'}
                </span>
                <span className={styles.text}>
                    {index === currentStep ? `Installing ${dep}...` : dep}
                </span>
                </div>
            ))}
            </div>
            
            {currentStep === dependencies.length && (
            <div className={styles.starting}>
                <div className={styles.startingText}>Iniciando...</div>
            </div>
            )}
        </div>
        </div>
    );
};

export default DependencyLoader;