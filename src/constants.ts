import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import profileImage from './assets/images/profile_official.jpg';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const RESUME_DATA = {
  name: "Muhammad Zarq Ali",
  role: "AI Engineer | Python Developer | Data Science Instructor | Problem Solver",
  tagline: "Stop reading my resume — just talk to it",
  about: "Think of me as someone who turns your data into an intelligent assistant. I build Python and AI-powered systems that can answer questions, retrieve knowledge, and automate decision-making using modern RAG and vector-based AI architectures.",
  profileImage: profileImage,
  experience: [
    {
      company: "Freelance / Self-Employed",
      role: "Lead AI Architect",
      period: "2023 - Present",
      description: "Developing neural-driven solutions for automation pipelines and interactive AI experiences."
    },
    {
      company: "Tech Institutes",
      role: "Data Science Instructor",
      period: "2021 - 2023",
      description: "Mentored 500+ students in Python, Django, and Machine Learning fundamentals."
    },
    {
      company: "Startup Labs",
      role: "Python Systems Developer",
      period: "2019 - 2021",
      description: "Optimized low-latency backend infrastructure for real-time analytics."
    }
  ],
  skills: [
    { name: "Python", level: 98, category: "Languages" },
    { name: "AI/ML", level: 95, category: "Specialization" },
    { name: "RAG Systems", level: 92, category: "Specialization" },
    { name: "Django", level: 88, category: "Frameworks" },
    { name: "Streamlit", level: 92, category: "Web" },
    { name: "React", level: 85, category: "Web" },
    { name: "FastAPI", level: 90, category: "Web" },
    { name: "Data Science", level: 96, category: "Specialization" }
  ],
  projects: [
    {
      title: "Neural Chatbot - RAG Assistant",
      description: "A portfolio assistant utilizing a Retrieval-Augmented Generation pipeline. Capable of discussing project source codes by querying a custom vector database.",
      tags: ["Python", "FastAPI", "Pinecone", "Gemini"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
      github: "https://github.com/engeenior1995",
      demo: "#",
      featured: true
    },
    {
      title: "VectorFlow",
      description: "A distributed task queue specialized for processing high-dimensional embedding updates in real-time.",
      tags: ["Python", "Redis", "Celery"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
      github: "https://github.com/engeenior1995",
      demo: "#"
    },
    {
      title: "Predictive.ai",
      description: "Deep learning model for time-series forecasting in volatile markets with high accuracy.",
      tags: ["Django", "Pandas", "Scikit-Learn"],
      image: "https://images.unsplash.com/photo-1611974714131-4033100344bb?q=80&w=2070&auto=format&fit=crop",
      github: "https://github.com/engeenior1995",
      demo: "#"
    }
  ],
  socials: [
    { platform: "GitHub", url: "https://github.com/engeenior1995" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/engeenior" },
    { platform: "WhatsApp", url: "https://wa.me/yournumber" },
    { platform: "Instagram", url: "https://instagram.com/zarqali" }
  ]
};
