/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Home from './components/sections/Home';
import Project from './components/sections/Project';
import Exploration from './components/sections/Exploration';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import Reads from './components/sections/Reads';

const SECTIONS = ['Home', 'Project', 'Exploration', 'Reads', 'About', 'Contact'];

interface AppProps {
  projects: any[];
}

export default function App({ projects }: AppProps) {
  const [activeSection, setActiveSection] = useState('Home');
  const [direction, setDirection] = useState(0);

  const handleSectionChange = useCallback((newSection: string) => {
    const currentIndex = SECTIONS.indexOf(activeSection);
    const newIndex = SECTIONS.indexOf(newSection);
    
    if (currentIndex === newIndex) return;
    
    setDirection(newIndex > currentIndex ? 1 : -1);
    setActiveSection(newSection);
  }, [activeSection]);

  const renderSection = () => {
    switch (activeSection) {
      case 'Home': return <Home onSectionChange={handleSectionChange} />;
      case 'Project': return <Project projects={projects} />;
      case 'Exploration': return <Exploration />;
      case 'Reads': return <Reads />;
      case 'About': return <About />;
      case 'Contact': return <Contact />;
      default: return <Home onSectionChange={handleSectionChange} />;
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg-dark font-sans text-white">
      <Navbar activeSection={activeSection} onSectionChange={handleSectionChange} />
      
      <main className="h-full w-full relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={activeSection}
            custom={direction}
            initial={{ opacity: 0, y: direction * 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: direction * -50 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.22, 1, 0.36, 1] 
            }}
            className="absolute inset-0 h-full w-full"
          >
            {renderSection()}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 h-[1px] bg-white/5 w-full z-50">
        <motion.div 
          className="h-full bg-white"
          initial={{ width: "0%" }}
          animate={{ width: `${((SECTIONS.indexOf(activeSection) + 1) / SECTIONS.length) * 100}%` }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

