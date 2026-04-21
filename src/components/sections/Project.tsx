import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ProjectDetail from '../ProjectDetail';

interface ProjectProps {
  projects: any[];
}

export default function Project({ projects }: ProjectProps) {
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  return (
    <div 
      className="h-full w-full flex flex-col items-center justify-start px-8 md:px-16 pt-32 pb-24 overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl"
      >
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-7xl font-display font-bold mb-6 tracking-tighter">
              Case <span className="text-white/20">Studies</span>
            </h2>
            <p className="text-white/30 text-base leading-relaxed tracking-wide">
              A selection of digital products built with a focus on usability, accessibility, and aesthetic precision.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.data.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group p-6 bg-white/[0.02] border border-white/5 flex flex-col gap-6 hover:bg-white/[0.04] transition-all duration-500 cursor-pointer"
            >
              <div className="aspect-[16/9] overflow-hidden bg-white/5 border border-white/5">
                <img 
                  src={project.data.image} 
                  alt={project.data.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100"
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 font-bold">
                  {project.data.category}
                </span>
                <h3 className="text-xl font-display font-bold tracking-tight group-hover:text-white transition-colors">
                  {project.data.title}
                </h3>
                <p className="text-sm text-white/40 font-light leading-relaxed">
                  {project.data.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail 
            project={{
              ...selectedProject.data,
              body: selectedProject.body
            }} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
