const jobs = [
  {
    title: 'Full Stack Developer',
    company: 'AVASOFT',
    location: 'Chennai',
    period: 'Mar 2024 – Jun 2026',
    current: true,
    bullets: [
      'Engineered Flutter apps (WARD & ACIMA) serving 500+ active users, reducing API response time by 30%',
      'Built 2 enterprise React dashboards with real-time data visualisation via WebSocket and SSE',
      'Integrated Firebase Auth, Cloud Storage, and Realtime Database, cutting latency by 25%',
      'Delivered 10+ feature releases across Agile sprints with teams of 6–8 engineers',
    ],
  },
  {
    title: 'Full Stack Development Intern',
    company: 'Gateway Software Solutions',
    location: '',
    period: '2023',
    current: false,
    bullets: ['Built full stack web features using HTML, CSS, JavaScript, PHP, and MySQL'],
  },
  {
    title: 'Frontend Development Intern',
    company: 'Shell Square Software, Technopark',
    location: '',
    period: '2022',
    current: false,
    bullets: ['Developed responsive UI components for production web applications'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-500/30 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4">
            Career
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-[#e2e2f0] mb-3">Experience</h2>
          <p className="text-slate-500 dark:text-[#8888aa] text-sm">My professional journey so far</p>
        </div>

        <div className="relative flex flex-col">
          <div className="absolute left-4 top-5 bottom-5 w-px bg-slate-200 dark:bg-[#2a2a3a]" />

          {jobs.map((job, i) => (
            <div key={i} className="flex gap-8 pb-8">
              <div className="relative z-10 shrink-0 w-8 h-8 rounded-full border border-slate-300 dark:border-[#2a2a3a] bg-white dark:bg-[#13131a] flex items-center justify-center mt-1 shadow-sm dark:shadow-none">
                {job.current && <span className="w-3 h-3 bg-violet-500 dark:bg-violet-400 rounded-full animate-pulse" />}
              </div>

              <div className="flex-1 bg-white dark:bg-[#13131a] border border-slate-200 dark:border-[#2a2a3a] rounded-xl p-6 hover:border-violet-400 dark:hover:border-violet-500/40 hover:bg-violet-50/30 dark:hover:bg-[#1a1a24] transition-all shadow-sm dark:shadow-none">
                <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-[#e2e2f0] text-base mb-1">{job.title}</h3>
                    <p className="text-violet-600 dark:text-violet-400 text-sm font-medium">
                      {job.company}
                      {job.location && <span className="text-slate-500 dark:text-[#8888aa] font-normal"> · {job.location}</span>}
                    </p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full border shrink-0 ${
                    job.current
                      ? 'text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10'
                      : 'text-slate-500 dark:text-[#8888aa] border-slate-200 dark:border-[#2a2a3a] bg-slate-50 dark:bg-[#0a0a0f]'
                  }`}>
                    {job.period}
                  </span>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {job.bullets.map((b, bi) => (
                    <li key={bi} className="flex gap-3 text-slate-500 dark:text-[#8888aa] text-sm leading-relaxed">
                      <span className="text-violet-500 dark:text-violet-400 mt-0.5 shrink-0">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
