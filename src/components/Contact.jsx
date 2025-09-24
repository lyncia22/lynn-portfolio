export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <h2 className="text-2xl md:text-3xl font-bold">Contact</h2>
      <p className="mt-4 text-slate-300">Want to collaborate or just say hello? Reach out!</p>
      <form className="mt-6 grid gap-3 max-w-lg">
        <input className="px-4 py-2 rounded bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-fuchsia-400" placeholder="Your name" />
        <input className="px-4 py-2 rounded bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-fuchsia-400" placeholder="Email" type="email" />
        <textarea className="px-4 py-2 rounded bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-fuchsia-400" placeholder="Message" rows={4} />
        <button className="px-4 py-2 rounded bg-fuchsia-500 hover:bg-fuchsia-400">Send</button>
      </form>
    </section>
  )
}
