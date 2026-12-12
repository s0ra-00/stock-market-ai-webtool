import Link from 'next/link';

export default function Brand({ className = "" }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 text-2xl font-semibold tracking-tight ${className}`}>
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
        <rect width="30" height="30" rx="8" fill="#10b981" />
        <path d="M6 20l6-6 4 4 8-9" fill="none" stroke="#022c22" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>Stonks<span className="text-emerald-400">AI</span></span>
    </Link>
  );
}
