import { motion } from 'framer-motion';
import { Terminal, Github, Linkedin, MessageSquare, Download } from 'lucide-react';
import { cn } from '../constants';

const Navbar = () => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/5"
    >
      <nav className="max-w-7xl mx-auto px-10 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center font-bold text-black text-xs">MZA</div>
          <span className="font-sora font-medium tracking-tight text-white">Muhammad Zarq Ali</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          {['Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-cyan-400 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <a 
            href="/Muhammad_Zarq_Ali_CV.pdf" 
            download 
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-[10px] uppercase font-bold tracking-widest hidden sm:flex"
          >
            <Download size={14} />
            CV
          </a>
          <button className="px-5 py-2 bg-white text-black text-[10px] font-bold rounded-full hover:bg-cyan-400 transition-colors uppercase tracking-wider">
            Hire me
          </button>
        </div>
      </nav>
    </motion.header>
  );
};

export default Navbar;
