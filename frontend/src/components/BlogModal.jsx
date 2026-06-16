import { useEffect, useRef, useState } from 'react';
import { FiX, FiCalendar, FiClock } from 'react-icons/fi';

const fmt = (d) =>
  new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

// Render simple markdown: headings, bold, bullet lists, paragraphs
function renderContent(text) {
  const lines = text.split('\n');
  const elements = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={key++} className="text-xl font-bold text-slate-900 dark:text-[#e2e2f0] mt-8 mb-3">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={key++} className="text-lg font-semibold text-slate-800 dark:text-[#e2e2f0] mt-6 mb-2">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith('- ')) {
      elements.push(
        <li key={key++} className="flex gap-2 text-slate-600 dark:text-[#8888aa] text-sm leading-relaxed">
          <span className="text-violet-500 mt-1 shrink-0">▸</span>
          <span dangerouslySetInnerHTML={{ __html: bold(line.slice(2)) }} />
        </li>
      );
    } else if (line.trim() === '') {
      elements.push(<div key={key++} className="h-2" />);
    } else {
      elements.push(
        <p key={key++} className="text-slate-600 dark:text-[#8888aa] text-sm leading-relaxed"
          dangerouslySetInnerHTML={{ __html: bold(line) }} />
      );
    }
  }

  return elements;
}

function bold(text) {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong class="text-slate-900 dark:text-[#e2e2f0] font-semibold">$1</strong>');
}

export default function BlogModal({ post, onClose }) {
  const [phase, setPhase] = useState('enter'); // enter | exit
  const overlayRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, []);

  const handleClose = () => {
    setPhase('exit');
    setTimeout(onClose, 220); // match modal-out duration
  };

  const handleBackdropClick = (e) => {
    if (e.target === overlayRef.current) handleClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleBackdropClick}
      className={`fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8
        bg-black/40 dark:bg-black/60 backdrop-blur-sm
        ${phase === 'enter' ? 'backdrop-enter' : 'backdrop-exit'}`}
    >
      <div
        className={`relative w-full max-w-2xl max-h-[85vh] flex flex-col
          bg-white dark:bg-[#13131a]
          border border-slate-200 dark:border-[#2a2a3a]
          rounded-2xl shadow-2xl overflow-hidden
          ${phase === 'enter' ? 'modal-enter' : 'modal-exit'}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-100 dark:border-[#2a2a3a] shrink-0">
          <div className="flex-1">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {post.tags.map((t) => (
                <span key={t} className="bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400 border border-violet-200 dark:border-violet-500/20 px-2.5 py-0.5 rounded text-xs font-semibold">
                  {t}
                </span>
              ))}
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-[#e2e2f0] leading-snug">
              {post.title}
            </h2>
            <div className="flex gap-4 text-slate-400 dark:text-[#555570] text-xs mt-2">
              <span className="flex items-center gap-1.5"><FiCalendar size={12} />{fmt(post.createdAt)}</span>
              <span className="flex items-center gap-1.5"><FiClock size={12} />{post.readTime}</span>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 dark:text-[#8888aa] hover:text-slate-700 dark:hover:text-[#e2e2f0] hover:bg-slate-100 dark:hover:bg-[#2a2a3a] transition-all"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6 flex-1">
          {post.content ? (
            <ul className="list-none space-y-1">
              {renderContent(post.content)}
            </ul>
          ) : (
            <p className="text-slate-600 dark:text-[#8888aa] text-sm leading-relaxed">{post.excerpt}</p>
          )}
        </div>

        {/* Footer */}
        <div className="shrink-0 px-6 py-4 border-t border-slate-100 dark:border-[#2a2a3a] flex justify-end">
          <button
            onClick={handleClose}
            className="px-5 py-2 rounded-lg text-sm font-semibold bg-violet-600 hover:bg-violet-700 text-white transition-all hover:-translate-y-0.5"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
