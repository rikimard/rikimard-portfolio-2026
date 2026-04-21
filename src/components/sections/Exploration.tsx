import { motion } from 'motion/react';

export default function Exploration() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center px-8 md:px-16 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl flex flex-col items-center text-center"
      >
        {/* Label */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-bold mb-8"
        >
          Design Lab
        </motion.span>

        {/* Main heading */}
        <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-6">
          Coming <span className="text-white/15">Soon</span>
        </h2>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="w-24 h-px bg-white/10 mb-8"
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-white/30 text-sm leading-relaxed tracking-wide max-w-md"
        >
          A new creation is on the way. Coming soon — stay tuned for updates.
        </motion.p>
      </motion.div>
    </div>
  );
}
