export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/10 mt-8">
      <div className="container mx-auto px-4 text-sm text-slate-400 flex items-center justify-between">
        <p>© {new Date().getFullYear()} Lyncia. All rights reserved.</p>
        <a href="#home" className="hover:text-white">Back to top ↑</a>
      </div>
    </footer>
  )
}
