import { motion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import { X, ArrowRight, ExternalLink } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ProjectDetailProps {
  project: {
    title: string;
    category: string;
    description: string;
    image: string;
    tags: string[];
    body?: string;
    details?: {
      challenge: string;
      solution: string;
      impact: string;
    };
  };
  onClose: () => void;
}

export default function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black overflow-y-auto"
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[1px] bg-white z-[120] origin-left"
        style={{ scaleX }}
      />

      {/* Close Button */}
      <button 
        onClick={onClose}
        className="fixed top-8 right-8 z-[110] w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md"
      >
        <X size={24} />
      </button>

      <div className="w-full max-w-4xl mx-auto px-8 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-4 block">
            {project.category}
          </span>
          <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8">
            {project.title}
          </h1>
          <p className="text-xl text-white/50 font-light leading-relaxed max-w-3xl">
            {project.description}
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="aspect-video w-full overflow-hidden bg-white/5 mb-24"
        >
          <img 
            src={project.image} 
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Case Study Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-white/20">The Challenge</h3>
            <p className="text-white/60 leading-relaxed font-light">
              {project.details?.challenge || "Identifying core user pain points and navigating technical constraints to deliver a seamless experience."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-white/20">The Solution</h3>
            <p className="text-white/60 leading-relaxed font-light">
              {project.details?.solution || "Implementing a modular design system and user-centric interaction patterns to solve complex workflows."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-white/20">The Impact</h3>
            <p className="text-white/60 leading-relaxed font-light">
              {project.details?.impact || "Significant improvement in user engagement metrics and overall task completion efficiency."}
            </p>
          </motion.div>
        </div>

        {/* Markdown Content */}
        {project.body && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="prose prose-invert max-w-none mb-24"
          >
            <div className="markdown-body">
              <Markdown remarkPlugins={[remarkGfm]}>{project.body}</Markdown>
            </div>
          </motion.div>
        )}

        {/* Footer Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex items-center justify-between border-t border-white/10 pt-12"
        >
          <div className="flex gap-4">
            {project.tags.map(tag => (
              <span key={tag} className="text-[10px] px-3 py-1 bg-white/5 rounded-full text-white/40">
                {tag}
              </span>
            ))}
          </div>
          <button className="flex items-center gap-2 text-white hover:text-white/70 transition-all font-bold text-sm uppercase tracking-widest">
            Live Preview <ExternalLink size={16} />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
