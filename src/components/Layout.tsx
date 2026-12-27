import { Link, NavLink, Outlet } from 'react-router-dom';
import { LogoMark } from './Logo';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink font-sans antialiased">
      {/* Top Navigation */}
      <header className="border-b border-rule bg-paper sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <LogoMark className="w-6 h-6 shrink-0" />
            <span className="font-mono text-[15px] font-semibold tracking-tight text-ink">
              pocket-distro
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-[14px] font-medium text-ink-secondary"
          >
            <a href="/#apps" className="hover:text-ink transition-colors">
              Apps
            </a>
            <a href="/#lms-core" className="hover:text-ink transition-colors">
              lms-core
            </a>
            <NavLink
              to="/downloads"
              className={({ isActive }) =>
                isActive ? 'text-ink font-semibold' : 'hover:text-ink transition-colors'
              }
            >
              Downloads
            </NavLink>
            <NavLink
              to="/docs"
              className={({ isActive }) =>
                isActive ? 'text-ink font-semibold' : 'hover:text-ink transition-colors'
              }
            >
              Docs
            </NavLink>
            <NavLink
              to="/docs/spec"
              className={({ isActive }) =>
                isActive ? 'text-ink font-semibold' : 'hover:text-ink transition-colors'
              }
            >
              Spec
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/downloads"
              className="md:hidden font-mono text-[13px] font-medium px-2.5 py-2 text-ink-secondary hover:text-ink"
            >
              Downloads
            </Link>
            <Link
              to="/docs"
              className="md:hidden font-mono text-[13px] font-medium px-2.5 py-2 text-ink-secondary hover:text-ink"
            >
              Docs
            </Link>
            <a
              href="https://github.com/pocket-distro"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] font-medium px-4 py-2 border border-rule-strong bg-sheet text-ink hover:bg-ink hover:text-sheet transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Community Colophon Footer */}
      <footer id="spec" className="bg-paper border-t border-rule py-14">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-mono text-[12px] uppercase tracking-wider text-ink-secondary">
              Colophon
            </span>
            <p className="font-serif text-[19px] leading-normal text-ink text-pretty">
              pocket-distro is a free, community-driven open-source effort. We credit every
              upstream author, respect MIT and Apache-2.0 licenses, and keep app patches small so
              upstream projects can adopt{' '}
              <code className="font-mono text-[15px] text-cobalt">lms-core</code> natively.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="lg:col-span-5 flex flex-wrap lg:justify-end gap-x-6 gap-y-2 font-mono text-[13px] text-ink-secondary"
          >
            <a
              href="https://github.com/pocket-distro"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink underline underline-offset-4"
            >
              github.com/pocket-distro
            </a>
            <a
              href="https://github.com/pocket-distro/lms-core"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink underline underline-offset-4"
            >
              pocket-distro/lms-core
            </a>
            <Link to="/downloads" className="hover:text-ink underline underline-offset-4">
              Downloads
            </Link>
            <Link to="/docs" className="hover:text-ink underline underline-offset-4">
              Docs
            </Link>
            <Link to="/docs/spec" className="hover:text-ink underline underline-offset-4">
              Spec Draft
            </Link>
            <a
              href="https://github.com/pocket-distro/lms-core/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink underline underline-offset-4"
            >
              MIT
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
