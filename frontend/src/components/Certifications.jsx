import { FiAward } from 'react-icons/fi';

const certs = [
  { title: 'Building with the Claude API', issuer: 'Anthropic Academy' },
  { title: 'Introduction to Model Context Protocol (MCP)', issuer: 'Anthropic Academy' },
  { title: 'Claude 101', issuer: 'Anthropic Academy' },
  { title: 'Python Basics', issuer: 'Infosys' },
  { title: 'Python Foundation Achievement Certificate', issuer: 'Infosys' },
];

const achievements = [
  {
    title: 'SIH 2023 National Finalist',
    desc: 'Blockchain-Based Health Record Management System — awarded ₹10,000 grant for innovation in healthcare data security.',
    border: 'border-l-yellow-400',
    titleClass: 'text-yellow-600 dark:text-yellow-400',
  },
  {
    title: 'CodeChef Competitive Programmer',
    desc: 'Consistent practice in data structures, algorithms, and problem solving.',
    border: 'border-l-orange-400',
    titleClass: 'text-orange-600 dark:text-orange-400',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-500/30 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4">
            Recognition
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-[#e2e2f0]">
            Certifications & Achievements
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-slate-400 dark:text-[#8888aa] mb-4">Certifications</h3>
            <div className="flex flex-col gap-3">
              {certs.map((c) => (
                <div
                  key={c.title}
                  className="flex items-start gap-4 bg-white dark:bg-[#13131a] border border-slate-200 dark:border-[#2a2a3a] rounded-xl px-5 py-4 hover:border-violet-400 dark:hover:border-violet-500/40 hover:bg-violet-50/40 dark:hover:bg-[#1a1a24] transition-all shadow-sm dark:shadow-none"
                >
                  <FiAward size={18} className="text-violet-500 dark:text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-[#e2e2f0]">{c.title}</p>
                    <p className="text-xs text-slate-500 dark:text-[#8888aa] mt-0.5">{c.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-slate-400 dark:text-[#8888aa] mb-4">Achievements</h3>
            <div className="flex flex-col gap-4">
              {achievements.map((a) => (
                <div
                  key={a.title}
                  className={`bg-white dark:bg-[#13131a] border border-slate-200 dark:border-[#2a2a3a] border-l-4 ${a.border} rounded-xl p-5 hover:bg-slate-50 dark:hover:bg-[#1a1a24] transition-all shadow-sm dark:shadow-none`}
                >
                  <p className={`font-bold text-sm mb-2 ${a.titleClass}`}>{a.title}</p>
                  <p className="text-slate-500 dark:text-[#8888aa] text-sm leading-relaxed">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
