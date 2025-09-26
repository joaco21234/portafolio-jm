import React, { useState } from 'react';
import DependencyLoader from './components/ui/DependencyLoader/DependencyLoader';
import HeroSection from './components/sections/HeroSection/HeroSection';
import IntroSection from './components/sections/IntroSection/IntroSection';
import './styles/globals.css';
import { motion, AnimatePresence } from "framer-motion";
// import ProjectsSection from './components/sections/ProjectsSection/ProjectsSection';
// import SkillsSection from './components/sections/SkillsSection/SkillsSection';
// import ContactSection from './components/sections/ContactSection/ContactSection';

const App = () => {
    const [loading, setLoading] = useState(true);

    const handleLoadingComplete = () => {
        setLoading(false);
    };

    return (
        <div className="app w-full h-screen overflow-hidden">
            <AnimatePresence mode="wait">
                {loading && (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.8 }}
                    >
                        <DependencyLoader onComplete={handleLoadingComplete} />
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {!loading && (
                    <motion.div
                        key="portfolio"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1 }}
                    >
                        <HeroSection />
                        <IntroSection />
                        {/* <ProjectsSection />
                        <SkillsSection />
                        <ContactSection /> */}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default App;

