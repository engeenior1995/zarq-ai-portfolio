import { Terminal } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="h-16 border-t border-white/5 bg-black/40 backdrop-blur-md flex items-center justify-between px-10 text-[10px] text-slate-500">
      <div className="flex gap-6 uppercase tracking-widest">
        <span>v2.0.4 AI-Instance</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
          Server Latency: 42ms
        </span>
      </div>
      
      <div className="hidden md:flex gap-6 uppercase tracking-widest">
        <a href="https://github.com/engeenior1995" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
        <a href="https://www.linkedin.com/in/engeenior" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
        <a href="#" className="hover:text-white transition-colors">Discord</a>
        <span>© 2024 Muhammad Zarq Ali</span>
      </div>
    </footer>
  );
};

export default Footer;
