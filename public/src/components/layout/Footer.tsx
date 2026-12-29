import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-blush-100 bg-white pt-6 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500 font-mono">
        <span>© 2026 {PROFILE.name} • {PROFILE.location}</span>
        <div className="flex items-center gap-4">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-blush-600">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-matcha-700">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-blush-600">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
