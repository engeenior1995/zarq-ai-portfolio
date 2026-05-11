import { motion } from 'framer-motion';
import { Download, Rocket } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Hero = () => {
  const RES_NAMES = RESUME_DATA.name.split(' ');
  const RES_TAGLINE = "Explore my professional architecture through a real-time AI interface. Neural-driven. Scalable. Optimized.";

  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-32 px-10 overflow-hidden">
      {/* Background Particles/Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative mb-8"
      >
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl relative z-20 group">
          <img 
            src={RESUME_DATA.profileImage} 
            alt={RESUME_DATA.name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end justify-center p-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-[8px] text-white/70 uppercase tracking-widest">Active System</span>
          </div>
        </div>
        {/* Glow effect behind image */}
        <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-2xl z-10 animate-pulse" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center z-10 max-w-4xl"
      >
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/70 text-[10px] font-bold uppercase tracking-widest mb-8"
        >
          <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-pulse"></span>
          System Active
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-sora font-extrabold tracking-tighter mb-6 leading-tight">
          <motion.span
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ backgroundSize: '200% auto' }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400"
          >
            {RESUME_DATA.name}
          </motion.span>
        </h1>
        
        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {[
            { text: "AI Engineer", color: "text-cyan-400" },
            { text: "Python Dev", color: "text-purple-400" },
            { text: "Data Science Mentor", color: "text-blue-400" },
            { text: "Problem Solver", color: "text-emerald-400" }
          ].map((role, i) => (
            <motion.span
              key={role.text}
              initial={{ opacity: 0, y: 10 }}
              animate={{ 
                opacity: 1, 
                y: [0, -4, 0],
              }}
              transition={{ 
                delay: 0.4 + (i * 0.1),
                y: {
                  repeat: Infinity,
                  duration: 2 + (i * 0.2),
                  ease: "easeInOut"
                }
              }}
              className={`text-sm md:text-base font-medium px-3 py-1 rounded-full bg-white/5 border border-white/10 ${role.color}`}
            >
              {role.text}
            </motion.span>
          ))}
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="max-w-xl mx-auto text-white/60 text-sm md:text-base leading-relaxed mb-12 font-light"
        >
          Think of me as someone who turns your data into an intelligent assistant. I build Python and AI-powered systems that automate knowledge retrieval and optimize complex workflows.
        </motion.p>

        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <motion.div className="p-4 bg-white/5 border border-white/10 rounded-2xl min-w-[120px] text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-white">5+</div>
            <div className="text-[10px] uppercase text-white/30 tracking-widest">Years Exp.</div>
          </motion.div>
          <motion.div className="p-4 bg-white/5 border border-white/10 rounded-2xl min-w-[120px] text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-white">100+</div>
            <div className="text-[10px] uppercase text-white/30 tracking-widest">Projects</div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: 1, 
            y: [0, -8, 0],
          }}
          transition={{ 
            opacity: { delay: 0.5, duration: 0.5 },
            y: { repeat: Infinity, duration: 3, ease: "easeInOut" }
          }}
          className="flex justify-center"
        >
          <a
            href="/Muhammad_Zarq_Ali_CV.pdf"
            download
            className="group relative flex items-center gap-3 px-8 py-4 rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(6,182,212,0.3)] border border-white/20"
          >
            {/* Background Gradient */}
            <motion.div 
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              style={{ backgroundSize: '200% auto' }}
              className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-purple-600 to-blue-600 group-hover:from-cyan-500 group-hover:via-purple-500 group-hover:to-blue-500 -z-10 transition-colors"
            />
            
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors backdrop-blur-sm">
              <Download size={18} className="text-white group-hover:translate-y-1 transition-transform" />
            </div>
            <span className="tracking-widest text-xs uppercase font-bold text-white">DOWNLOAD RESUME</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
