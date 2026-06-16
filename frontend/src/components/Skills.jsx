const skillGroups = [
  {
    category: 'Frontend',
    labelClass: 'text-cyan-600 dark:text-cyan-400',
    pillClass: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20',
    skills: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Bootstrap', 'Zustand', 'Redux Toolkit'],
  },
  {
    category: 'Backend',
    labelClass: 'text-emerald-600 dark:text-emerald-400',
    pillClass: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20',
    skills: ['Node.js', 'Python', 'REST APIs', 'WebSocket', 'SSE', 'FastAPI', 'Express.js'],
  },
  {
    category: 'Mobile',
    labelClass: 'text-pink-600 dark:text-pink-400',
    pillClass: 'bg-pink-50 dark:bg-pink-500/10 text-pink-700 dark:text-pink-400 border border-pink-200 dark:border-pink-500/20',
    skills: ['Flutter', 'Dart'],
  },
  {
    category: 'Databases',
    labelClass: 'text-orange-600 dark:text-orange-400',
    pillClass: 'bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-500/20',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Cloud & DevOps',
    labelClass: 'text-yellow-600 dark:text-yellow-400',
    pillClass: 'bg-yellow-50 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border border-yellow-200 dark:border-yellow-500/20',
    skills: ['AWS', 'Docker', 'Git', 'GitHub', 'CI/CD'],
  },
  {
    category: 'Tools & APIs',
    labelClass: 'text-violet-600 dark:text-violet-400',
    pillClass: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400 border border-violet-200 dark:border-violet-500/20',
    skills: ['Postman', 'Firebase Auth', 'Firebase Storage', 'Realtime DB', 'Claude API'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-500/30 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4">
            Tech Stack
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-[#e2e2f0] mb-3">
            Skills & Technologies
          </h2>
          <p className="text-slate-500 dark:text-[#8888aa] text-sm">Tools and technologies I work with every day</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="bg-white dark:bg-[#13131a] border border-slate-200 dark:border-[#2a2a3a] rounded-xl p-6 hover:border-violet-400 dark:hover:border-violet-500/40 hover:bg-violet-50/50 dark:hover:bg-[#1a1a24] transition-all hover:-translate-y-0.5 shadow-sm dark:shadow-none"
            >
              <h3 className={`text-xs font-bold tracking-widest uppercase mb-4 ${group.labelClass}`}>
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className={`px-3 py-1 rounded-md text-xs font-medium ${group.pillClass}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
