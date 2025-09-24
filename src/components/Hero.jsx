import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Hero() {
  return (
    <section id="home" className="pt-20 md:pt-28 pb-16 md:pb-24">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-5">
          <motion.h1
            className="text-3xl md:text-5xl font-bold leading-tight"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Hi, I’m Lyncia — a Front‑End & Back‑End (Full‑Stack) Developer crafting beautiful, accessible, and scalable web experiences.
          </motion.h1>
          <p className="text-slate-300 max-w-prose">
            I build responsive front-ends (React, Tailwind) and robust back-ends (Node.js, Express) with modern tools
            and best practices. I care about accessibility, performance, clean APIs, and great developer experience.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#projects" className="px-4 py-2 rounded bg-fuchsia-500 text-white hover:bg-fuchsia-400">View Projects</a>
            <a href="#contact" className="px-4 py-2 rounded border border-white/20 hover:border-white/40">Contact Me</a>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white"><FiGithub size={22} /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white"><FiLinkedin size={22} /></a>
            <a href="#contact" className="text-slate-300 hover:text-white"><FiMail size={22} /></a>
          </div>
        </div>

        <motion.div
          className="relative mx-auto w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-fuchsia-500 to-cyan-400 p-[3px]"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="w-full h-full rounded-full bg-slate-900 grid place-content-center text-center">
            <span className="text-sm text-slate-300">Future Dev</span>
            <span className="text-xl font-semibold">Lyncia</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
