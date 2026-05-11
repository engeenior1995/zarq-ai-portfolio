import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MessageSquare, Send } from 'lucide-react';
import { cn } from '../constants';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', query: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || (
        typeof window !== 'undefined' && window.location.hostname === 'localhost'
          ? 'http://localhost:5000'
          : ''
      );

      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to send message');
      }

      const data = await response.json();
      setMessage({ type: 'success', text: data.message || 'Message sent successfully!' });
      setFormData({ name: '', email: '', query: '' });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Failed to send message. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white mb-8">
              Let's build something <span className="text-gradient">legendary.</span>
            </h2>
            <p className="text-slate-400 text-lg mb-12">
              Interested in AI architectures, Python automation, or just want to discuss the future of neural interfaces? Send a packet.
            </p>

            <div className="space-y-6">
              {[
                { 
                  type: "Email",
                  icon: Mail, 
                  label: "m.zarqali95@gmail.com", 
                  href: "mailto:m.zarqali95@gmail.com",
                  color: "hover:text-red-400",
                  bg: "hover:bg-red-500/10",
                  border: "hover:border-red-500/30"
                },
                { 
                  type: "GitHub",
                  icon: Github, 
                  label: "@engeenior1995", 
                  href: "https://github.com/engeenior1995",
                  color: "hover:text-white",
                  bg: "hover:bg-white/10",
                  border: "hover:border-white/30"
                },
                { 
                  type: "LinkedIn",
                  icon: Linkedin, 
                  label: "/in/engeenior", 
                  href: "https://www.linkedin.com/in/engeenior",
                  color: "hover:text-blue-400",
                  bg: "hover:bg-blue-500/10",
                  border: "hover:border-blue-500/30"
                }
              ].map((item) => (
                <a 
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-6 group"
                >
                  <div className={cn(
                    "w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-slate-400 transition-all duration-300 border border-white/10 shadow-lg group-hover:shadow-[0_0_20px_rgba(0,0,0,0.3)] group-hover:-translate-y-1",
                    item.color,
                    item.bg,
                    item.border
                  )}>
                    <item.icon size={24} strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">{item.type}</span>
                    <span className="text-slate-200 group-hover:text-white transition-colors font-medium">{item.label}</span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 neon-glow-purple"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase">Name</label>
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-neon-cyan transition-all"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase">Email</label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-neon-cyan transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 uppercase">query</label>
                <textarea 
                  rows={4}
                  name="query"
                  value={formData.query}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white focus:outline-none focus:border-neon-cyan transition-all resize-none"
                  placeholder="Briefly explain your vision or requirement..."
                  required
                />
              </div>

              {message && (
                <div className={cn(
                  "p-4 rounded-xl text-sm font-medium text-center",
                  message.type === 'success'
                    ? "bg-green-500/20 text-green-200 border border-green-500/30"
                    : "bg-red-500/20 text-red-200 border border-red-500/30"
                )}>
                  {message.text}
                </div>
              )}
              
              <button 
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-neon-cyan to-electric-purple text-obsidian font-bold rounded-xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
                {loading ? 'Sending...' : 'Send Packet'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
