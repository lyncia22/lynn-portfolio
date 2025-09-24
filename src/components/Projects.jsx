const projects = [
  {
    title: 'Wedding Planner App',
    desc: 'Plan and manage wedding tasks, budgets, and timelines with a beautiful UI.',
    tags: ['React', 'Tailwind', 'Vite'],
  },
  {
    title: 'Buyer Lead Intake & Notes Manager',
    desc: 'Capture buyer leads, track notes, and manage follow-ups efficiently.',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Girls Code Hub',
    desc: 'A learning hub for girls in tech featuring tutorials, resources, and community.',
    tags: ['Next.js', 'Tailwind', 'Supabase'],
  },
  {
    title: 'Period Tracker',
    desc: 'Track cycles, symptoms, and insights with privacy-first design.',
    tags: ['React', 'Firebase'],
  },
  {
    title: 'BuildLink 1',
    desc: 'Experimental build tool integration and deployment pipeline showcase.',
    tags: ['Vite', 'Vercel'],
  },
  {
    title: 'Build Link 2',
    desc: 'Second iteration of build automation with performance improvements.',
    tags: ['Vite', 'Netlify'],
  },
  {
    title: 'Macolsen Packing',
    desc: 'Business website for a packing company with service pages and contact forms.',
    tags: ['React', 'Render'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <h2 className="text-2xl md:text-3xl font-bold">Projects</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article key={p.title} className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 text-slate-300">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="text-xs px-2 py-1 rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
