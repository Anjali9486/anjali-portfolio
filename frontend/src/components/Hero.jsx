import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-50 left-1/2 -translate-x-1/2 w-175 h-125 bg-violet-400/10 dark:bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 pt-24 flex flex-col items-start">
        {/* Badge */}
        <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 text-emerald-600 dark:text-emerald-400 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-7">
          <span className="w-2 h-2 bg-emerald-500 dark:bg-emerald-400 rounded-full animate-pulse" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-[#e2e2f0] mb-4">
          Hi, I'm{' '}
          <span className="bg-linear-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
            Anjali K.S.
          </span>
        </h1>

        {/* Role */}
        <p className="text-lg md:text-xl font-medium text-slate-500 dark:text-[#8888aa] mb-6">
          Full Stack Developer
          <span className="text-violet-500 mx-2">·</span>
          Flutter
          <span className="text-violet-500 mx-2">·</span>
          AI Enthusiast
        </p>

        {/* Description */}
        <p className="text-slate-500 dark:text-[#8888aa] text-base leading-relaxed max-w-xl mb-9">
          I build production-grade mobile and web applications with real-time features
          and AI integrations. 1.8 years at AVASOFT crafting Flutter apps and React
          dashboards that serve 500+ users.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 mb-10">
          <button
            onClick={() => scrollTo('projects')}
            className="px-7 py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30"
          >
            View My Work
          </button>
          <a
            href="/Anjali_KS_Resume.pdf"
            download
            className="px-7 py-3 border border-slate-300 dark:border-[#2a2a3a] hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-700 dark:text-[#e2e2f0] font-semibold rounded-lg transition-all hover:-translate-y-0.5"
          >
            Download Resume
          </a>
        </div>

        {/* Social icons */}
        <div className="flex gap-3 mb-16">
          {[
            { href: 'https://github.com/Anjali9486', icon: <FiGithub size={19} />, label: 'GitHub' },
            { href: 'https://linkedin.com/in/anjali-ks-dev', icon: <FiLinkedin size={19} />, label: 'LinkedIn' },
            { href: 'mailto:anjalikrishnakumar9486@gmail.com', icon: <FiMail size={19} />, label: 'Email' },
          ].map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className="w-10 h-10 flex items-center justify-center border border-slate-300 dark:border-[#2a2a3a] rounded-lg text-slate-500 dark:text-[#8888aa] hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-500/10 transition-all"
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Scroll hint */}
        <button
          onClick={() => scrollTo('about')}
          className="flex items-center gap-2 text-slate-400 dark:text-[#555570] text-sm hover:text-violet-500 dark:hover:text-violet-400 transition-colors animate-bounce"
        >
          <FiArrowDown size={16} /> Scroll down
        </button>
      </div>
    </section>
  );
}
