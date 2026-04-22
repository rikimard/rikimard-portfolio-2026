import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HomeProps {
  onSectionChange: (section: string) => void;
}

export default function Home({ onSectionChange }: HomeProps) {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1 border border-white/10 text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold mb-12"
        >
          
          <span>Riki Maridyanto - Product Designer</span>
        </motion.div>
        
        <h1 className="text-4xl md:text-7xl font-display font-bold tracking-tighter mb-8 leading-tight">
          Turning ideas into <br /> <span className="text-white/20">usable products.</span>
        </h1>
        
        <p className="text-base md:text-lg text-white/40 max-w-xl mx-auto mb-12 font-light leading-relaxed tracking-wide">
          Designing meaningful digital products through user-centric research, visual storytelling, and functional minimalism.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSectionChange('Project')}
            className="px-10 py-4 bg-white text-black text-xs uppercase tracking-[0.2em] font-bold transition-all hover:bg-white/90"
          >
            View Case Studies
          </motion.button>
          
          <motion.a
            href="https://drive.google.com/file/d/1lkW05paP-To8ZSPvQ465jFbSByAMME9-/view?usp=sharing"
            whileHover={{ opacity: 0.6 }}
            className="text-white/30 text-xs uppercase tracking-[0.2em] font-bold transition-colors"
          >
            My Resume
          </motion.a>
        </div>
      </motion.div>
      
      {/* Subtle background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />
    </div>
  );
}
