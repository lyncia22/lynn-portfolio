const technical = {
  'Web Development': ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Next.js', 'Vite'],
  'Backend Development': ['Node.js', 'Express.js'],
  'Databases': ['MongoDB', 'PostgreSQL', 'Supabase', 'Firebase'],
  'Version Control': ['Git', 'GitHub'],
  'Deployment & Hosting': ['Vercel', 'Netlify', 'Render'],
  'UI/UX Design Tools': ['Figma', 'Canva'],
  'Other Tools & Skills': [
    'REST APIs',
    'Responsive Web Design',
    'Bootstrap',
    'Tailwind CSS',
    'Chart.js',
    'Authentication & Authorization',
    'CRUD Operations',
    'Agile & Team Collaboration',
  ],
}

const softSkills = [
  'Problem-Solving & Critical Thinking',
  'Adaptability & Flexibility',
  'Communication (Written & Verbal)',
  'Team Collaboration & Leadership',
  'Time Management & Organization',
  'Creativity & Innovation',
  'Attention to Detail',
  'Conflict Resolution & Negotiation',
  'Decision-Making Under Pressure',
  'Continuous Learning & Growth Mindset',
]

export default function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24">
      <h2 className="text-2xl md:text-3xl font-bold">Skills</h2>

      {/* Technical Skills */}
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        {Object.entries(technical).map(([group, items]) => (
          <div key={group} className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold">{group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="text-xs px-2 py-1 rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Soft Skills */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold">Soft Skills</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {softSkills.map((s) => (
            <li
              key={s}
              className="text-xs px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
