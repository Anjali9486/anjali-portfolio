import { useState } from 'react';
import api from '../api';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiCheck } from 'react-icons/fi';

const contactLinks = [
  { icon: <FiMail size={17} />, label: 'anjalikrishnakumar9486@gmail.com', href: 'mailto:anjalikrishnakumar9486@gmail.com' },
  { icon: <FiPhone size={17} />, label: '+91 6381933251', href: 'tel:+916381933251' },
  { icon: <FiLinkedin size={17} />, label: 'linkedin.com/in/anjali-ks-dev', href: 'https://linkedin.com/in/anjali-ks-dev' },
  { icon: <FiGithub size={17} />, label: 'github.com/Anjali9486', href: 'https://github.com/Anjali9486' },
];

const inputClass = 'bg-slate-50 dark:bg-[#0a0a0f] border border-slate-200 dark:border-[#2a2a3a] rounded-lg px-4 py-3 text-sm text-slate-900 dark:text-[#e2e2f0] placeholder:text-slate-400 dark:placeholder:text-[#555570] focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 transition-all';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await api.post('/api/contact', form);
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-500/30 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-[#e2e2f0] mb-3">Let's Work Together</h2>
          <p className="text-slate-500 dark:text-[#8888aa] text-sm">Open to Full Stack & Flutter Developer roles in Chennai, Bangalore, or Hyderabad</p>
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-start">
          <div>
            <p className="text-slate-500 dark:text-[#8888aa] leading-relaxed mb-8">
              Whether you have a role in mind, a project idea, or just want to say hi — my inbox is always open.
            </p>
            <div className="flex flex-col gap-4">
              {contactLinks.map(({ icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-3 text-slate-500 dark:text-[#8888aa] text-sm hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                  <span className="text-violet-500 dark:text-violet-400">{icon}</span>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-[#13131a] border border-slate-200 dark:border-[#2a2a3a] rounded-xl p-7 flex flex-col gap-5 shadow-sm dark:shadow-none"
          >
            {[
              { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
              { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
            ].map(({ id, label, type, placeholder }) => (
              <div key={id} className="flex flex-col gap-1.5">
                <label htmlFor={id} className="text-xs font-semibold text-slate-500 dark:text-[#8888aa] tracking-widest uppercase">
                  {label}
                </label>
                <input id={id} name={id} type={type} placeholder={placeholder}
                  value={form[id]} onChange={handleChange} required className={inputClass} />
              </div>
            ))}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-xs font-semibold text-slate-500 dark:text-[#8888aa] tracking-widest uppercase">
                Message
              </label>
              <textarea id="message" name="message" rows={5}
                placeholder="Tell me about the opportunity or project..."
                value={form.message} onChange={handleChange} required
                className={`${inputClass} resize-y`} />
            </div>

            <button
              type="submit"
              disabled={status === 'sending' || status === 'sent'}
              className="flex items-center justify-center gap-2 w-full py-3 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/25"
            >
              {status === 'sending' && 'Sending...'}
              {status === 'sent' && <><FiCheck size={16} /> Message Sent!</>}
              {(status === 'idle' || status === 'error') && <><FiSend size={16} /> Send Message</>}
            </button>

            {status === 'error' && (
              <p className="text-red-500 dark:text-red-400 text-xs text-center">Something went wrong. Please email me directly.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
