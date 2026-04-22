import { motion } from 'motion/react';
import { User, Code, Palette, Globe, Brain, Download } from 'lucide-react';

const SKILLS = [
  { icon: <Palette size={20} />, title: "Visual Design", description: "Typography, Color Theory, Layout" },
  { icon: <User size={20} />, title: "UX Research", description: "Personas, User Journeys, Testing" },
  { icon: <Code size={20} />, title: "Prototyping", description: "Figma, Framer, React, CSS" },
  { icon: <Globe size={20} />, title: "Strategy", description: "Information Architecture, SEO" }
];

export default function About() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-start px-8 md:px-16 pt-32 pb-24 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-24 items-center"
      >
        <div className="relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="aspect-[3/4] overflow-hidden bg-white/5 border border-white/5"
          >
            <img 
              src="/img/profile-pic.png" 
              alt="Profile"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-1000"
            />
          </motion.div>
        </div>

        <div className="flex flex-col gap-12">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-7xl font-display font-bold mb-8 tracking-tighter">
              The <span className="text-white/20">Designer</span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed mb-8 font-light tracking-wide">
              I am a UI/UX Designer dedicated to creating digital experiences that bridge the gap between user needs and business objectives.
            </p>
            <p className="text-white/30 text-base leading-relaxed font-light mb-10">
              Over the past 5 years, I have spearheaded more than 30 projects in diverse industries, taking a lead role in navigating design complexities and delivering high-impact, functional solutions from concept to launch.
            </p>
            
            <motion.a
              href="https://drive.google.com/file/d/1lkW05paP-To8ZSPvQ465jFbSByAMME9-/view?usp=sharing"
              download
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black text-[10px] uppercase tracking-[0.3em] font-bold transition-all hover:bg-white/90"
            >
              <Download size={14} />
             Download Resume
            </motion.a>
          </div>

          <div className="grid grid-cols-2 gap-10">
            {SKILLS.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex flex-col gap-3"
              >
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/20 font-bold">{skill.title}</h4>
                <p className="text-xs text-white/40 leading-relaxed font-light">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
