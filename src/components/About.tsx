import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { BookOpen, Code, Briefcase, Rocket } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-neon-cyan/20 rounded-3xl blur-[80px]" />
          <div className="relative glass-card p-1 aspect-square rounded-3xl overflow-hidden group">
            <img 
              src={RESUME_DATA.profileImage} 
              alt="Muhammad Zarq Ali"
              className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-6 left-6 right-6 p-4 glass-card border-white/10 backdrop-blur-md">
              <h3 className="font-sora font-semibold text-white tracking-tight text-lg">Muhammad Zarq Ali</h3>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white mb-8">
            Building the Intelligent <span className="text-gradient">Future.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-10">
            {RESUME_DATA.about}
          </p>

          <div className="space-y-6">
            {RESUME_DATA.experience.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6 p-6 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-neon-cyan">
                  {idx === 0 ? <Rocket size={24} /> : idx === 1 ? <BookOpen size={24} /> : <Briefcase size={24} />}
                </div>
                <div>
                  <span className="text-xs font-mono text-neon-cyan/60">{exp.period}</span>
                  <h4 className="text-white font-bold text-xl mb-1">{exp.role}</h4>
                  <p className="text-sm text-slate-500 font-mono mb-2">{exp.company}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
