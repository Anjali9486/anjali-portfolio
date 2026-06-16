import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'AI-TaskManager',
    description: 'AI-powered task manager with real-time WebSocket updates, JWT authentication, and Claude AI for daily planning and priority analysis.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'WebSocket', 'JWT', 'Claude API'],
    github: 'https://github.com/Anjali9486',
    topBar: 'bg-cyan-400',
    pillClass: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20',
  },
  {
    title: 'AI Resume Screener',
    description: 'Full-stack resume screening app that ranks candidates using Claude AI based on job description matching with a FastAPI Python backend.',
    stack: ['React', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/Anjali9486',
    topBar: 'bg-emerald-400',
    pillClass: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20',
  },
  {
    title: 'Portfolio Website with Blog',
    description: 'Personal developer portfolio with project showcase, skills display, and a technical blog — the very site you are viewing right now.',
    stack: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    github: 'https://github.com/Anjali9486',
    topBar: 'bg-pink-400',
    pillClass: 'bg-pink-50 dark:bg-pink-500/10 text-pink-700 dark:text-pink-400 border border-pink-200 dark:border-pink-500/20',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-500/30 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4">
            Work
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-[#e2e2f0] mb-3">Featured Projects</h2>
          <p className="text-slate-500 dark:text-[#8888aa] text-sm">Things I've built with real technologies</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className="relative bg-white dark:bg-[#13131a] border border-slate-200 dark:border-[#2a2a3a] rounded-xl p-6 flex flex-col gap-4 overflow-hidden hover:border-violet-400 dark:hover:border-violet-500/40 hover:bg-violet-50/30 dark:hover:bg-[#1a1a24] transition-all hover:-translate-y-0.5 shadow-sm dark:shadow-none hover:shadow-md"
            >
              <div className={`absolute top-0 left-0 right-0 h-0.5 ${p.topBar}`} />

              <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-900 dark:text-[#e2e2f0] text-base">{p.title}</h3>
                <div className="flex gap-2">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer"
                      className="text-slate-400 dark:text-[#8888aa] hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                      <FiGithub size={17} />
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer"
                      className="text-slate-400 dark:text-[#8888aa] hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                      <FiExternalLink size={17} />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-slate-500 dark:text-[#8888aa] text-sm leading-relaxed flex-1">{p.description}</p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {p.stack.map((t) => (
                  <span key={t} className={`px-2.5 py-0.5 rounded text-xs font-medium ${p.pillClass}`}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
