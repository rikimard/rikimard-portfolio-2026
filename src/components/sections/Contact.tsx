import { motion } from 'motion/react';
import { Mail, Send, Twitter, Linkedin, Github } from 'lucide-react';
import { PopupButton } from "react-calendly";

export default function Contact() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-start px-8 md:px-16 pt-32 pb-24 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-24 items-center"
      >
        {/* Kolom Kiri: Info */}
        <div className="flex flex-col gap-12">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-7xl font-display font-bold mb-8 tracking-tighter">
              Design <span className="text-white/20">Inquiry</span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed mb-12 font-light tracking-wide">
              Looking to build something meaningful? Let's discuss your next digital product or design challenge.
            </p>
            <div className="flex flex-col gap-8">
              <a href="mailto:rikimardiyanto@outlook.com" className="flex flex-col gap-1 group w-fit">
                <p className="text-[9px] text-white/20 uppercase tracking-[0.4em] font-bold">Direct Email</p>
                <p className="text-xl font-display font-bold group-hover:text-white transition-colors">rikimardiyanto@outlook.com</p>
              </a>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Calendly Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="p-12 border border-white/5 bg-white/[0.01] flex flex-col justify-center items-center text-center min-h-[400px]"
        >
          <div className="flex flex-col gap-4 mb-12">
            <label className="text-[9px] text-white/20 uppercase tracking-[0.4em] font-bold">Availability</label>
            <h3 className="text-2xl font-display font-light text-white/80 leading-tight">
              Ready to start? <br />
              <span className="text-white/30">Secure a slot on my calendar.</span>
            </h3>
          </div>

          <div className="w-full">
            <PopupButton
              url="https://calendly.com/rikimardiyanto"
              rootElement={typeof window !== 'undefined' ? document.getElementById("root") || document.body : null}
              text="Transmit Request"
              className="w-full py-4 bg-white text-black text-[10px] uppercase tracking-[0.3em] font-bold transition-all hover:bg-white/90 active:scale-[0.98]"
            />
          </div>
          
          <p className="mt-8 text-[8px] text-white/10 uppercase tracking-[0.2em]">
            Average session: 30 minutes
          </p>
        </motion.div>
      </motion.div>
      
      <footer className="absolute bottom-8 left-0 right-0 text-center text-white/10 text-[8px] uppercase tracking-[0.5em]">
        © 2026 AI Studio • Pure Minimalist Architecture
      </footer>
    </div>
  );
}