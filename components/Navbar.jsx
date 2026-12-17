import { useState } from 'react';
import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session, status } = useSession();
  const isAuthenticated = status === 'authenticated' && session?.user;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-white">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold">KL</span>
          Kavya Labs
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <a href="#features" className="text-sm text-slate-300 transition hover:text-white">
            Features
          </a>
          <a href="#how-it-works" className="text-sm text-slate-300 transition hover:text-white">
            Architecture
          </a>
          <a href="#demo-cta" className="text-sm text-slate-300 transition hover:text-white">
            Request Demo
          </a>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/' })}
                className="rounded-lg border border-slate-700 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
              disabled={status === 'loading'}
              className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-60"
            >
              {status === 'loading' ? 'Loading...' : 'Sign In with Google'}
            </button>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-slate-800 p-2 text-slate-300 md:hidden"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <a href="#features" onClick={() => setMenuOpen(false)} className="text-sm text-slate-300">
              Features
            </a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="text-sm text-slate-300">
              Architecture
            </a>
            <a href="#demo-cta" onClick={() => setMenuOpen(false)} className="text-sm text-slate-300">
              Request Demo
            </a>
            {isAuthenticated ? (
              <>
                <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="rounded-lg bg-indigo-600 px-3.5 py-2 text-center text-sm font-medium text-white">
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="rounded-lg border border-slate-700 px-3.5 py-2 text-sm font-medium text-slate-200"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
                className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white"
              >
                Sign In with Google
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
