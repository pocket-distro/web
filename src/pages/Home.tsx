import { Link } from 'react-router-dom';

const APPS = [
  {
    name: 'lms-hex-rust',
    license: 'MIT',
    role: 'Dictation & meeting notes',
    description: 'Shares speech + local LLM via lms-core.',
    upstream: 'anomalyco/hex',
    upstreamUrl: 'https://github.com/anomalyco/hex',
  },
  {
    name: 'lms-skyfall',
    license: 'MIT',
    role: 'Voice-first computer agent',
    description: 'Shares speech + obeys the shared RAM ceiling via lms-core.',
    upstream: 'PycKamil/skyfall',
    upstreamUrl: 'https://github.com/PycKamil/skyfall',
  },
  {
    name: 'lms-jan',
    license: 'Apache-2.0',
    role: 'Local AI chat & RAG workspace',
    description: 'Shares local LLM weights & RAM budget via lms-core.',
    upstream: 'janhq/jan',
    upstreamUrl: 'https://github.com/janhq/jan',
  },
] as const;

export function Home() {
  return (
    <>
      {/* Hero: Full-Bleed Edge-to-Edge Halftone Print Art + Smooth Left Fade */}
      <section className="relative overflow-hidden bg-paper border-b border-rule min-h-[540px] sm:min-h-[660px] flex items-center">
        <img
          src="/images/hero_halftone_wave.jpg"
          alt="Full-bleed monochrome and cobalt halftone dot-screen wave print artwork"
          className="absolute inset-0 w-full h-full object-cover object-center mix-blend-multiply pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #F4F6F8 0%, rgba(244, 246, 248, 0.94) 32%, rgba(244, 246, 248, 0.52) 54%, rgba(244, 246, 248, 0) 76%)',
          }}
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 w-full py-20 sm:py-24">
          <div className="max-w-lg flex flex-col gap-6">
            <h1 className="font-serif text-[48px] sm:text-[72px] leading-none font-medium tracking-tight text-ink text-balance">
              Local AI, shared.
            </h1>

            <p className="text-[18px] sm:text-[20px] leading-normal text-ink-secondary text-pretty">
              Open-source Mac apps sharing one model pool.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#apps"
                className="px-6 py-3 bg-cobalt text-white text-[14px] font-semibold hover:bg-cobalt-hover transition-colors"
              >
                Browse Apps
              </a>
              <Link
                to="/docs"
                className="px-6 py-3 border border-rule-strong bg-sheet text-ink text-[14px] font-semibold hover:bg-paper transition-colors"
              >
                Read Docs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Honest Benchmark Ledger (Ruled Strip) */}
      <section className="bg-sheet border-b border-rule">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xs">
              <span className="font-mono text-[12px] font-medium text-ink-secondary">
                Early speech-sharing measurement on a 16 GB Apple Silicon Mac
              </span>
            </div>

            <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-rule border-t sm:border-t-0 border-rule pt-4 sm:pt-0">
              <div className="sm:px-6 py-2 sm:py-0 flex flex-col gap-0.5">
                <span className="font-mono text-[24px] font-semibold text-ink tabular-nums">
                  7 MB
                </span>
                <span className="text-[12px] text-ink-secondary">Client RAM overhead</span>
              </div>
              <div className="sm:px-6 py-2 sm:py-0 flex flex-col gap-0.5">
                <span className="font-mono text-[24px] font-semibold text-ink tabular-nums">
                  ~160 ms
                </span>
                <span className="text-[12px] text-ink-secondary">Warm speech latency</span>
              </div>
              <div className="sm:px-6 py-2 sm:py-0 flex flex-col gap-0.5">
                <span className="font-mono text-[24px] font-semibold text-cobalt tabular-nums">
                  $0 / month
                </span>
                <span className="text-[12px] text-ink-secondary">Instead of $20–$60/mo cloud</span>
              </div>
              <div className="sm:pl-6 py-2 sm:py-0 flex flex-col gap-0.5">
                <span className="font-mono text-[24px] font-semibold text-ink">MIT</span>
                <span className="text-[12px] text-ink-secondary">Open-source distro</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Split Showcase of the 3 Adapted Apps */}
      <section id="apps" className="py-16 border-b border-rule">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h2 className="font-serif text-[32px] sm:text-[34px] leading-tight font-medium text-ink">
              Three adapted apps, zero duplicate weights
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-secondary text-pretty">
              We package popular open-source tools with minimal patches so they speak to{' '}
              <code className="font-mono text-[13px] text-ink">lms-core</code> while preserving
              upstream identity and licenses.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-rule-strong border-t border-b border-rule-strong">
            {APPS.map((app) => (
              <article
                key={app.name}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-4 flex items-center gap-2.5">
                  <h3 className="font-mono text-[16px] font-semibold text-ink">{app.name}</h3>
                  <span className="font-mono text-[11px] px-1.5 py-0.5 border border-rule bg-sheet text-ink-secondary">
                    {app.license}
                  </span>
                </div>
                <div className="sm:col-span-5 flex flex-col gap-1">
                  <span className="text-[14px] font-semibold text-ink">{app.role}</span>
                  <p className="text-[14px] leading-normal text-ink-secondary">
                    {app.description}
                  </p>
                </div>
                <div className="sm:col-span-3 sm:text-right">
                  <a
                    href={app.upstreamUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[12px] text-ink-secondary hover:text-ink underline underline-offset-4"
                  >
                    {app.upstream}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How lms-core Works: Two-Column Editorial Field Guide */}
      <section id="lms-core" className="py-16 bg-sheet">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-serif text-[32px] sm:text-[34px] leading-tight font-medium text-ink">
              How <span className="font-mono text-[26px] sm:text-[28px] text-cobalt">lms-core</span>{' '}
              keeps a 16 GB machine breathing
            </h2>
            <p className="text-[16px] leading-relaxed text-ink-secondary text-pretty">
              Without a shared layer, running three local AI apps means three separate copies of
              the same models on disk and three inference runtimes fighting for unified memory
              until your laptop swaps.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="border-t border-rule pt-4 flex flex-col gap-1.5">
                <h3 className="font-mono text-[14px] font-semibold text-ink">
                  Shared Model Folder
                </h3>
                <p className="text-[14px] leading-normal text-ink-secondary">
                  Download once, SHA-256 verified, zero duplicate gigabytes across apps.
                </p>
              </div>

              <div className="border-t border-rule pt-4 flex flex-col gap-1.5">
                <h3 className="font-mono text-[14px] font-semibold text-ink">Shared Engines</h3>
                <p className="text-[14px] leading-normal text-ink-secondary">
                  One speech model and one local LLM serving every app; you pick the model,
                  including multilingual models.
                </p>
              </div>

              <div className="border-t border-rule pt-4 flex flex-col gap-1.5 sm:col-span-2">
                <h3 className="font-mono text-[14px] font-semibold text-ink">
                  RAM Traffic Controller
                </h3>
                <p className="text-[14px] leading-normal text-ink-secondary">
                  One memory ceiling for all AI apps, automatic sleep when idle, and polite
                  turn-taking without freezing your laptop.
                </p>
              </div>
            </div>
          </div>

          {/* Technical Spec Manifest Block */}
          <div className="lg:col-span-5">
            <div className="bg-paper border border-rule-strong p-6 font-mono text-[13px] leading-relaxed text-ink">
              <div className="border-b border-rule pb-3 mb-4 flex items-center justify-between text-[12px] text-ink-secondary">
                <span>lms-core.toml</span>
                <Link to="/docs/spec" className="text-cobalt hover:underline underline-offset-4">
                  Spec Draft
                </Link>
              </div>
              <pre className="overflow-x-auto text-[12px] leading-relaxed">{`[storage]
models_dir = "~/Library/Application Support/LocalModelStore"
verify_sha256 = true

[engines]
speech = "user-selected"   # multilingual OK
llm    = "user-selected"   # single loaded pool

[memory]
ram_ceiling = "1_shared_budget"
idle_sleep  = "auto"
turn_taking = "polite"`}</pre>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
