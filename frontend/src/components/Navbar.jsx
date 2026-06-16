import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../ThemeContext';

const links = ['About', 'Skills', 'Projects', 'Experience', 'Blog', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { dark, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/90 dark:bg-[#0a0a0f]/90 backdrop-blur-md border-b border-slate-200 dark:border-[#2a2a3a] py-3'
        : 'py-5'
    }`}>
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <span
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-mono font-bold text-violet-600 dark:text-violet-400 text-lg cursor-pointer"
        >
          &lt;Anjali /&gt;
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-1">
          {links.map((l) => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-500 dark:text-[#8888aa] hover:text-slate-900 dark:hover:text-[#e2e2f0] hover:bg-violet-50 dark:hover:bg-violet-500/10 transition-all"
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={(e) => toggle(e)}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#2a2a3a] text-slate-500 dark:text-[#8888aa] hover:border-violet-400 hover:text-violet-500 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-500/10 transition-all"
          >
            {dark ? <FiSun size={17} /> : <FiMoon size={17} />}
          </button>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-slate-700 dark:text-[#e2e2f0]"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden bg-white/97 dark:bg-[#0a0a0f]/97 backdrop-blur-md border-b border-slate-200 dark:border-[#2a2a3a] flex flex-col py-2">
          {links.map((l) => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                className="w-full text-left px-6 py-3 text-sm font-medium text-slate-500 dark:text-[#8888aa] hover:text-slate-900 dark:hover:text-[#e2e2f0] hover:bg-violet-50 dark:hover:bg-violet-500/10 transition-all"
              >
                {l}
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
