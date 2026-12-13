import { Link } from 'react-router-dom';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="Inkblade home">
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-ink text-bg">
        <span className="font-brush text-lg leading-none">墨</span>
        <span className="absolute left-[-30%] top-1/2 h-[2px] w-[160%] -rotate-45 bg-accent transition-transform duration-500 ease-blade group-hover:translate-x-1" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-lg font-extrabold tracking-tight">Inkblade</span>
        <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-muted">墨刃 · Manga</span>
      </span>
    </Link>
  );
}
