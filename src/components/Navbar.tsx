import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const MENU_ITEMS = ['Home', 'Project', 'Exploration', 'Reads', 'About', 'Contact'];

export default function Navbar({ activeSection, onSectionChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavClick = (item: string) => {
    onSectionChange(item);
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav h-20 flex items-center justify-between px-8 md:px-16">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-display font-bold tracking-tighter"
        >
          RIKI<span className="text-white/50">MARD</span>
        </motion.div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12">
          {MENU_ITEMS.map((item, index) => (
            <motion.button
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleNavClick(item)}
              className={cn(
                "text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 hover:text-white relative",
                activeSection === item ? "text-white" : "text-white/30"
              )}
            >
              {item}
              {activeSection === item && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-[1px] bg-white"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white/50 hover:text-white transition-colors z-50"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-screen h-screen bg-black backdrop-blur-xl flex flex-col items-center justify-center gap-12 z-[60] md:hidden"
          >
            {/* Close button inside overlay */}
            <button 
              className="absolute top-7 right-8 text-white/50 hover:text-white transition-colors"
              onClick={toggleMenu}
            >
              <X size={24} />
            </button>

            {MENU_ITEMS.map((item, index) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleNavClick(item)}
                className={cn(
                  "text-3xl uppercase tracking-[0.4em] font-bold transition-all duration-300",
                  activeSection === item ? "text-white" : "text-white/30"
                )}
              >
                {item}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
