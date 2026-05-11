import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-white/2">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-sora font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500"
          >
            Technical Capabilities
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESUME_DATA.skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="glass-card p-6 group hover:neon-glow-cyan transition-all"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-mono text-slate-500">{skill.category}</span>
                <span className="text-neon-cyan font-mono text-sm">{skill.level}%</span>
              </div>
              <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-400 mb-4">{skill.name}</h3>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-neon-cyan to-electric-purple"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
