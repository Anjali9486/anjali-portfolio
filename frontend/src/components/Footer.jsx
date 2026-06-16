import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-[#2a2a3a] mt-10 py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono font-bold text-violet-600 dark:text-violet-400">&lt;Anjali /&gt;</span>

        <p className="text-slate-400 dark:text-[#555570] text-xs">
          Designed & Built by{' '}
          <span className="text-slate-500 dark:text-[#8888aa] font-semibold">Anjali K.S.</span>
          {' '}· © {new Date().getFullYear()} · Chennai, Tamil Nadu
        </p>

        <div className="flex gap-4">
          {[
            { href: 'https://linkedin.com/in/anjali-ks-dev', icon: <FiLinkedin size={17} />, label: 'LinkedIn' },
            { href: 'https://github.com/Anjali9486', icon: <FiGithub size={17} />, label: 'GitHub' },
            { href: 'mailto:anjalikrishnakumar9486@gmail.com', icon: <FiMail size={17} />, label: 'Email' },
          ].map(({ href, icon, label }) => (
            <a key={label} href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer" aria-label={label}
              className="text-slate-400 dark:text-[#555570] hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
