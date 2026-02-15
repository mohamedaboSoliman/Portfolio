import React from 'react'

const projects = [
  {
    title: 'Full-stack Project One',
    description:
      'Feature-rich web application showcasing authentication, dashboards, and API integrations.',
    tech: ['Laravel', 'React', 'TypeScript', 'TailwindCSS'],
    link: '#',
    repo: '#',
  },
  {
    title: 'API-driven SaaS Platform',
    description:
      'Multi-tenant SaaS backend with REST APIs, background jobs, and robust error handling.',
    tech: ['Laravel', 'MySQL', 'Redis', 'Docker'],
    link: '#',
    repo: '#',
  },
  {
    title: 'Modern Frontend Experience',
    description:
      'SPA with smooth page transitions, responsive layout, and component-based design system.',
    tech: ['React', 'TypeScript', 'TailwindCSS'],
    link: '#',
    repo: '#',
  },
  {
    title: 'Cart',
    description: 'E-commerce cart project with product images, add/remove functionality, and checkout.',
    tech: ['React', 'TypeScript', 'TailwindCSS', 'Laravel'],
    link: 'https://your-cart-demo-link.com',
    image: '/cart-demo.png', // Place your image in frontend/public/cart-demo.png
  },
]

const skills = {
  frontend: ['React', 'TypeScript', 'Next.js', 'TailwindCSS', 'Vite'],
  backend: ['Laravel', 'PHP', 'Node.js', 'REST APIs', 'MySQL', 'PostgreSQL'],
  devops: ['Docker', 'GitHub Actions', 'CI/CD', 'Nginx'],
}

const experience = [
  {
    company: 'Your Company / Freelance',
    role: 'Full-stack Developer',
    period: '20XX — Present',
    summary:
      'Building and maintaining full-stack applications, from database design to pixel-perfect UIs.',
  },
]

export const App: React.FC = () => {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault()
    const phone = '01005142385'
    const text =
      `👤 الاسم: ${form.name}\n` +
      `📧 الايميل: ${form.email}\n` +
      `📝 الموضوع: ${form.subject}\n` +
      `💬 الرسالة:\n${form.message}`
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  return (
    <div className="relative min-h-screen text-slate-50 overflow-hidden">
      <div className="pointer-events-none fixed inset-0">
        <div id="stars"></div>
        <div id="stars2"></div>
        <div id="stars3"></div>
      </div>
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Full-stack Developer
          </span>
          {/* Desktop menu */}
          <div className="hidden md:flex gap-5 text-sm text-slate-300">
            <a href="#about" className="hover:text-emerald-400">
              About
            </a>
            <a href="#skills" className="hover:text-emerald-400">
              Skills
            </a>
            <a href="#projects" className="hover:text-emerald-400">
              Projects
            </a>
            <a href="#experience" className="hover:text-emerald-400">
              Experience
            </a>
            <a href="#contact" className="hover:text-emerald-400">
              Contact
            </a>
          </div>
          {/* Hamburger icon for mobile */}
          <button
            className="md:hidden flex items-center justify-center p-2 rounded text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-full bg-slate-950 border-b border-slate-800 shadow-lg z-30">
            <div className="flex flex-col gap-2 px-4 py-3 text-sm text-slate-300">
              <a href="#about" className="hover:text-emerald-400" onClick={() => setMenuOpen(false)}>
                About
              </a>
              <a href="#skills" className="hover:text-emerald-400" onClick={() => setMenuOpen(false)}>
                Skills
              </a>
              <a href="#projects" className="hover:text-emerald-400" onClick={() => setMenuOpen(false)}>
                Projects
              </a>
              <a href="#experience" className="hover:text-emerald-400" onClick={() => setMenuOpen(false)}>
                Experience
              </a>
              <a href="#contact" className="hover:text-emerald-400" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-5xl space-y-24 px-4 pb-16 pt-10">
        <section
          id="home"
          className="grid gap-10 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1.3fr)] md:items-center"
        >
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Portfolio
            </p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Full-stack engineer crafting robust backends and delightful UIs.
            </h1>
            <p className="max-w-xl text-sm text-slate-300 md:text-base">
              I design, build, and ship end-to-end web applications: from database and APIs to
              interactive, accessible frontends. Laravel, React, and TypeScript are my core tools.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-medium text-emerald-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                View projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-600 px-5 py-2 text-sm font-medium text-slate-100 transition hover:border-emerald-400 hover:text-emerald-300"
              >
                Contact me
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-xl shadow-emerald-500/10">
            <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
              <span>Current stack</span>
              <span className="rounded-full border border-emerald-500/40 px-3 py-0.5 text-[11px] text-emerald-300">
                Laravel · React · Tailwind
              </span>
            </div>
            <div className="space-y-3 text-sm">
              <TechRow label="Frontend" value="React, TypeScript, TailwindCSS" />
              <TechRow label="Backend" value="Laravel, PHP, REST APIs" />
              <TechRow label="Database" value="MySQL, PostgreSQL" />
              <TechRow label="DevOps" value="Docker, CI/CD, Nginx" />
            </div>
          </div>
        </section>

        <section id="about" className="space-y-4">
          <SectionTitle label="About" />
          <p className="max-w-3xl text-sm text-slate-300 md:text-base">
            I am a full-stack developer focused on building reliable, maintainable software. I enjoy
            working across the stack: designing database schemas, building clean APIs, and crafting
            intuitive interfaces that feel fast and polished.
          </p>
        </section>

        <section id="skills" className="space-y-6">
          <SectionTitle label="Skills" />
          <div className="grid gap-6 md:grid-cols-3">
            <SkillCard title="Frontend" items={skills.frontend} />
            <SkillCard title="Backend" items={skills.backend} />
            <SkillCard title="DevOps" items={skills.devops} />
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <SectionTitle label="Projects" />
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm shadow-black/40"
              >
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold md:text-base">{project.title}</h3>
                  <p className="text-xs text-slate-300 md:text-sm">{project.description}</p>
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title + ' demo'}
                      className="w-full h-32 object-cover rounded-xl border border-slate-800 mt-2"
                    />
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block rounded-full bg-emerald-500 px-4 py-1 text-xs font-medium text-emerald-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
                  >
                    View Cart Demo
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="space-y-6">
          <SectionTitle label="Experience" />
          <div className="space-y-4">
            {experience.map((item) => (
              <div
                key={item.company}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-medium">{item.role}</p>
                    <p className="text-xs text-slate-400">{item.company}</p>
                  </div>
                  <p className="text-xs text-slate-400">{item.period}</p>
                </div>
                <p className="mt-3 text-xs text-slate-300 md:text-sm">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="space-y-6">
          <SectionTitle label="Contact" />
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.2fr)]">
            <p className="max-w-xl text-sm text-slate-300 md:text-base">
              Ready to collaborate or discuss a project? Reach out with a short description of what
              you have in mind, your timeline, and any existing codebase or designs.
            </p>
            <form
              className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm"
              onSubmit={handleWhatsApp}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Name" name="name" placeholder="Your name" value={form.name} onChange={handleInput} />
                <Input label="Email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleInput} />
              </div>
              <Input label="Subject" name="subject" placeholder="Project or opportunity" value={form.subject} onChange={handleInput} />
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-200" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
                  placeholder="Share a bit about your project, goals, and timelines."
                  value={form.message}
                  onChange={handleInput}
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-5 py-2 text-sm font-medium text-emerald-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 md:w-auto"
              >
                Send message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
        <p>
          Built with Laravel · React · TailwindCSS
        </p>
      </footer>
    </div>
  )
}

const SectionTitle: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-3">
    <span className="h-px flex-1 bg-slate-800" />
    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
      {label}
    </span>
    <span className="h-px flex-1 bg-slate-800" />
  </div>
)

const SkillCard: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm">
    <h3 className="mb-3 text-sm font-semibold text-slate-100 md:text-base">{title}</h3>
    <ul className="space-y-1.5 text-xs text-slate-300 md:text-sm">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
)

const TechRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex items-baseline justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-slate-200">
    <span className="text-[11px] uppercase tracking-[0.16em] text-slate-400">{label}</span>
    <span className="text-right text-xs text-slate-100 md:text-[13px]">{value}</span>
  </div>
)

const Input: React.FC<{
  label: string
  name: string
  type?: string
  placeholder?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}> = ({ label, name, type = 'text', placeholder, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-xs font-medium text-slate-200" htmlFor={name}>
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  </div>
)
