import React from 'react';
import { useLanguage } from '../hooks/useContexts';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Projects = () => {
  const { t } = useLanguage();

  const projects = [
    {
      id: 1,
      title: "Automated Content Engine",
      category: "AI Automation",
      desc: "A fully automated system using n8n and OpenAI to generate and schedule social media content.",
      tags: ["n8n", "OpenAI", "Airtable"],
      color: "blue"
    },
    {
      id: 2,
      title: "E-commerce Growth Strategy",
      category: "Marketing",
      desc: "Comprehensive SEO and paid ads strategy resulting in 200% ROI for a fashion brand.",
      tags: ["Google Ads", "SEO", "Analytics"],
      color: "yellow"
    },
    {
      id: 3,
      title: "Customer Support Chatbot",
      category: "AI Solution",
      desc: "Custom RAG chatbot trained on company documentation to handle 80% of L1 support queries.",
      tags: ["Python", "LangChain", "Pinecone"],
      color: "blue"
    },
    {
      id: 4,
      title: "Community Growth Campaign",
      category: "Community",
      desc: "Viral campaign strategy that grew a Discord community from 0 to 5,000 members in 3 weeks.",
      tags: ["Discord", "Viral Marketing", "Strategy"],
      color: "yellow"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex justify-between items-end"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-4 transition-colors">{t.projects.title}</h2>
            <div className="h-1 w-20 bg-[#FFC709]"></div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 rounded-2xl overflow-hidden hover:bg-black/[0.04] dark:hover:bg-white/[0.04] hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-video bg-gradient-to-br from-black/5 dark:from-white/5 to-transparent relative overflow-hidden">
                {/* Placeholder for project image */}
                <div className={`absolute inset-0 opacity-20 ${project.color === 'blue' ? 'bg-[#1736F5]' : 'bg-[#FFC709]'}`}></div>
                <div className="absolute bottom-6 left-6">
                  <span className={`inline-block px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-2 ${
                    project.color === 'blue' ? 'bg-[#1736F5] text-white' : 'bg-[#FFC709] text-black'
                  }`}>
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-3 group-hover:text-[#FFC709] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-[#666666] dark:text-[#808080] mb-6 transition-colors">
                  {project.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs text-[#111111]/60 dark:text-[#DEDEDE]/60 border border-black/10 dark:border-white/10 px-2 py-1 rounded transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link to={`/project/${project.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-[#111111] dark:text-[#DEDEDE] hover:text-[#FFC709] dark:hover:text-[#FFC709] transition-colors">
                  {t.projects.view_case_study} <ExternalLink size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
