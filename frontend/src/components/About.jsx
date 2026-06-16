import { FiMapPin, FiBook, FiAward } from 'react-icons/fi';

const stats = [
  { value: '1.8+', label: 'Years Experience' },
  { value: '500+', label: 'App Users Served' },
  { value: '10+', label: 'Feature Releases' },
  { value: '30%', label: 'API Perf Improvement' },
];

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-500/30 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4">
            About Me
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-[#e2e2f0]">
            Who I Am
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-start">
          {/* Text */}
          <div>
            <p className="text-slate-500 dark:text-[#8888aa] leading-relaxed mb-5">
              I'm a Full Stack Developer with{' '}
              <span className="text-slate-800 dark:text-[#e2e2f0] font-semibold">1.8 years of experience at AVASOFT, Chennai</span>,
              building Flutter mobile apps serving 500+ users and React enterprise dashboards with
              real-time WebSocket and SSE integrations.
            </p>
            <p className="text-slate-500 dark:text-[#8888aa] leading-relaxed mb-5">
              I'm passionate about building{' '}
              <span className="text-slate-800 dark:text-[#e2e2f0] font-semibold">AI-powered applications</span> and have hands-on
              experience integrating Claude API (Anthropic) into production-grade projects.
            </p>
            <p className="text-slate-500 dark:text-[#8888aa] leading-relaxed mb-8">
              Currently seeking Full Stack or Flutter Developer roles in Chennai, Bangalore, or Hyderabad.
            </p>

            <div className="border-t border-slate-200 dark:border-[#2a2a3a] pt-6 flex flex-col gap-3">
              {[
                { icon: <FiMapPin size={15} />, text: 'Chennai, Tamil Nadu' },
                { icon: <FiBook size={15} />, text: 'B.E. Computer Science — KKIT (GPA: 8.5/10)' },
                { icon: <FiAward size={15} />, text: 'SIH 2023 National Finalist' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-slate-500 dark:text-[#8888aa] text-sm">
                  <span className="text-violet-500 dark:text-violet-400">{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white dark:bg-[#13131a] border border-slate-200 dark:border-[#2a2a3a] rounded-xl p-7 text-center hover:border-violet-400 dark:hover:border-violet-500/40 hover:bg-violet-50 dark:hover:bg-[#1a1a24] transition-all hover:-translate-y-0.5 shadow-sm dark:shadow-none"
              >
                <div className="text-3xl font-extrabold bg-linear-to-br from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400 bg-clip-text text-transparent mb-1">
                  {s.value}
                </div>
                <div className="text-xs text-slate-500 dark:text-[#8888aa] font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
