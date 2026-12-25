import { Link, NavLink, useParams } from 'react-router-dom';
import { DOC_PAGES, getDocBySlug } from '../content/docs/registry';

export function Docs() {
  const { slug } = useParams<{ slug?: string }>();
  const current = getDocBySlug(slug);

  return (
    <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Docs Sidebar */}
        <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-rule pb-8 lg:pb-0 lg:pr-8">
          <div className="flex flex-col gap-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                Documentation
              </span>
              <p className="mt-1 text-[13px] text-ink-secondary">
                Guides and specifications for <code className="font-mono text-ink">pocket-distro</code>{' '}
                and <code className="font-mono text-ink">lms-core</code>.
              </p>
            </div>

            <nav aria-label="Documentation navigation" className="flex flex-col divide-y divide-rule border-t border-b border-rule">
              {DOC_PAGES.map((doc) => (
                <NavLink
                  key={doc.slug}
                  to={`/docs/${doc.slug}`}
                  className={({ isActive }) => {
                    const active = isActive || (!slug && doc.slug === DOC_PAGES[0].slug);
                    return `py-3 flex items-center justify-between gap-2 text-[14px] transition-colors ${
                      active
                        ? 'text-cobalt font-semibold'
                        : 'text-ink-secondary hover:text-ink'
                    }`;
                  }}
                >
                  <span>{doc.title}</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 border border-rule bg-sheet text-ink-secondary">
                    {doc.status}
                  </span>
                </NavLink>
              ))}
            </nav>

            <div className="text-[12px] font-mono text-ink-secondary">
              More guides (Homebrew tap, app integration, RAM broker) will land here as milestones
              ship.
            </div>
          </div>
        </aside>

        {/* Main Document Body */}
        <article className="lg:col-span-9 flex flex-col gap-8">
          <header className="border-b border-rule-strong pb-6 flex flex-col gap-3">
            <div className="flex items-center gap-3 font-mono text-[12px] text-ink-secondary">
              <span>{current.category}</span>
              <span>/</span>
              <span className="px-1.5 py-0.5 border border-rule bg-sheet text-ink">
                {current.status}
              </span>
            </div>
            <h1 className="font-serif text-[36px] sm:text-[44px] leading-tight font-medium text-ink">
              {current.title}
            </h1>
            <p className="text-[16px] leading-relaxed text-ink-secondary max-w-2xl">
              {current.summary}
            </p>
          </header>

          <div className="flex flex-col gap-10">
            {current.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-3">
                <h2 className="font-serif text-[26px] leading-snug font-medium text-ink">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] leading-relaxed text-ink-secondary max-w-[72ch]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.code && (
                  <pre className="mt-2 bg-sheet border border-rule-strong p-5 font-mono text-[12px] leading-relaxed text-ink overflow-x-auto">
                    {section.code}
                  </pre>
                )}
              </section>
            ))}
          </div>

          <div className="pt-8 border-t border-rule flex items-center justify-between font-mono text-[13px]">
            <Link to="/" className="text-ink-secondary hover:text-ink underline underline-offset-4">
              Back to home
            </Link>
            <a
              href="https://github.com/pocket-distro/lms-core"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cobalt hover:underline underline-offset-4"
            >
              View lms-core on GitHub
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
