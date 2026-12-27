import { useEffect, useMemo, useState } from 'react';

interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

interface GitHubRelease {
  tag_name: string;
  html_url: string;
  published_at?: string;
  assets: GitHubAsset[];
}

interface CatalogApp {
  rank: number;
  repo: string;
  upstream: string;
  name: string;
  license: string;
  stack: string;
  capabilities: string[];
  wave: number;
  status: string;
  licenseNote?: string;
}

interface CatalogData {
  schemaVersion: string;
  updatedAt: string;
  targetHardware: string;
  suite: CatalogApp[];
}

interface ReleaseInfo {
  status: 'loading' | 'ready' | 'none';
  version?: string;
  assetName?: string;
  downloadUrl?: string;
  sizeBytes?: number;
  releaseUrl?: string;
}

type WaveFilter = 'all' | 1 | 2 | 3;

const LMS_STUDIO_REPO = 'pocket-distro/lms-studio';
const FALLBACK_VERSION = 'v0.1.0';
const FALLBACK_DMG_NAME = `LMS-Studio-${FALLBACK_VERSION}-arm64.dmg`;
const FALLBACK_DMG_URL = `https://github.com/${LMS_STUDIO_REPO}/releases/download/${FALLBACK_VERSION}/${FALLBACK_DMG_NAME}`;
const FALLBACK_SHA_URL = `https://github.com/${LMS_STUDIO_REPO}/releases/download/${FALLBACK_VERSION}/SHA256SUMS.txt`;
const FALLBACK_RELEASE_URL = `https://github.com/${LMS_STUDIO_REPO}/releases/tag/${FALLBACK_VERSION}`;

const WAVE_LABELS: Record<number, { title: string; subtitle: string }> = {
  1: {
    title: 'Wave 1',
    subtitle: 'Active forks with lms-core integration in progress',
  },
  2: {
    title: 'Wave 2',
    subtitle: 'Planned desktop workspaces and voice tools',
  },
  3: {
    title: 'Wave 3',
    subtitle: 'Planned transcription, narration, and voice-chat apps',
  },
};

function formatBytes(bytes?: number): string | null {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return null;
  const mb = bytes / (1024 * 1024);
  if (mb >= 100) return `${Math.round(mb)} MB`;
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function pickDownloadAsset(assets: GitHubAsset[]): GitHubAsset | undefined {
  const lower = (a: GitHubAsset) => a.name.toLowerCase();
  return (
    assets.find((a) => lower(a).endsWith('.dmg')) ??
    assets.find((a) => lower(a).endsWith('.zip')) ??
    assets.find((a) => lower(a).endsWith('.tar.gz'))
  );
}

export function Downloads() {
  const [studio, setStudio] = useState<{
    version: string;
    dmgName: string;
    dmgUrl: string;
    shaUrl: string;
    releaseUrl: string;
    sizeBytes?: number;
    publishedAt?: string;
    live: boolean;
  }>({
    version: FALLBACK_VERSION,
    dmgName: FALLBACK_DMG_NAME,
    dmgUrl: FALLBACK_DMG_URL,
    shaUrl: FALLBACK_SHA_URL,
    releaseUrl: FALLBACK_RELEASE_URL,
    live: false,
  });

  const [catalog, setCatalog] = useState<CatalogApp[]>([]);
  const [catalogError, setCatalogError] = useState(false);
  const [releases, setReleases] = useState<Record<string, ReleaseInfo>>({});
  const [waveFilter, setWaveFilter] = useState<WaveFilter>('all');
  const [copiedCmd, setCopiedCmd] = useState(false);

  // Fetch latest LMS Studio release (falls back cleanly to v0.1.0 direct URL)
  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://api.github.com/repos/${LMS_STUDIO_REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<GitHubRelease>;
      })
      .then((data) => {
        const dmg = data.assets.find((a) => a.name.toLowerCase().endsWith('.dmg'));
        const sha = data.assets.find((a) => a.name.toLowerCase() === 'sha256sums.txt');
        if (!data.tag_name) return;

        setStudio({
          version: data.tag_name,
          dmgName: dmg?.name ?? `LMS-Studio-${data.tag_name}-arm64.dmg`,
          dmgUrl:
            dmg?.browser_download_url ??
            `https://github.com/${LMS_STUDIO_REPO}/releases/download/${data.tag_name}/LMS-Studio-${data.tag_name}-arm64.dmg`,
          shaUrl:
            sha?.browser_download_url ??
            `https://github.com/${LMS_STUDIO_REPO}/releases/download/${data.tag_name}/SHA256SUMS.txt`,
          releaseUrl: data.html_url || `https://github.com/${LMS_STUDIO_REPO}/releases/tag/${data.tag_name}`,
          sizeBytes: dmg?.size,
          publishedAt: data.published_at,
          live: true,
        });
      })
      .catch(() => {
        // Keep clean v0.1.0 fallback
      });

    return () => controller.abort();
  }, []);

  // Load suite catalog and check GitHub releases for Wave 1 forks
  useEffect(() => {
    const controller = new AbortController();

    fetch('/catalog.json', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<CatalogData>;
      })
      .then((data) => {
        const suite = Array.isArray(data.suite) ? data.suite : [];
        setCatalog(suite);

        const wave1 = suite.filter((app) => app.wave === 1);
        if (wave1.length === 0) return;

        setReleases(
          Object.fromEntries(wave1.map((app) => [app.repo, { status: 'loading' as const }])),
        );

        wave1.forEach((app) => {
          fetch(`https://api.github.com/repos/${app.repo}/releases/latest`, {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          })
            .then((res) => {
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              return res.json() as Promise<GitHubRelease>;
            })
            .then((release) => {
              const asset = pickDownloadAsset(release.assets ?? []);
              if (!asset) {
                setReleases((prev) => ({
                  ...prev,
                  [app.repo]: { status: 'none', releaseUrl: release.html_url },
                }));
                return;
              }
              setReleases((prev) => ({
                ...prev,
                [app.repo]: {
                  status: 'ready',
                  version: release.tag_name,
                  assetName: asset.name,
                  downloadUrl: asset.browser_download_url,
                  sizeBytes: asset.size,
                  releaseUrl: release.html_url,
                },
              }));
            })
            .catch(() => {
              if (controller.signal.aborted) return;
              setReleases((prev) => ({
                ...prev,
                [app.repo]: { status: 'none' },
              }));
            });
        });
      })
      .catch(() => {
        if (!controller.signal.aborted) setCatalogError(true);
      });

    return () => controller.abort();
  }, []);

  const visibleWaves = useMemo(() => {
    const grouped: Record<number, CatalogApp[]> = {};
    for (const app of catalog) {
      if (waveFilter !== 'all' && app.wave !== waveFilter) continue;
      if (!grouped[app.wave]) grouped[app.wave] = [];
      grouped[app.wave].push(app);
    }
    return Object.entries(grouped)
      .map(([wave, apps]) => ({ wave: Number(wave), apps }))
      .sort((a, b) => a.wave - b.wave);
  }, [catalog, waveFilter]);

  const counts = useMemo(
    () => ({
      all: catalog.length,
      1: catalog.filter((a) => a.wave === 1).length,
      2: catalog.filter((a) => a.wave === 2).length,
      3: catalog.filter((a) => a.wave === 3).length,
    }),
    [catalog],
  );

  const formattedStudioSize = formatBytes(studio.sizeBytes);
  const xattrCmd = 'xattr -cr "/Applications/LMS Studio.app"';

  const handleCopyCmd = () => {
    navigator.clipboard?.writeText(xattrCmd).then(() => {
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    });
  };

  return (
    <div className="bg-paper">
      {/* Header */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-14 sm:py-16">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-mono text-[12px] uppercase tracking-wider text-ink-secondary">
              macOS 14+ · Apple Silicon
            </span>
            <h1 className="font-serif text-[42px] sm:text-[54px] leading-[1.06] font-medium tracking-tight text-ink">
              Downloads
            </h1>
            <p className="text-[17px] leading-relaxed text-ink-secondary text-pretty">
              Install <strong className="font-semibold text-ink">LMS Studio</strong> to manage your
              shared model pool, then launch any <code className="font-mono text-[14px] text-ink">pocket-distro</code>{' '}
              app without duplicating weights or blowing through unified memory.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Control Panel: LMS Studio */}
      <section className="border-b border-rule bg-sheet">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 bg-cobalt-tint text-cobalt border border-rule">
                  Control Panel
                </span>
                <span className="font-mono text-[12px] px-2 py-0.5 border border-rule bg-paper text-ink">
                  {studio.version}
                </span>
                <span className="font-mono text-[12px] text-ink-secondary">
                  macOS 14+ · Apple Silicon
                  {formattedStudioSize ? ` · ${formattedStudioSize}` : ''}
                </span>
              </div>

              <h2 className="font-serif text-[34px] sm:text-[40px] leading-tight font-medium text-ink">
                LMS Studio
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-relaxed text-ink-secondary text-pretty max-w-xl">
                The native menu-bar &amp; desktop control panel for{' '}
                <code className="font-mono text-[13px] text-ink">lms-core</code>. Browse the
                SHA-256 verified catalog, download LLM / Speech / TTS weights once, monitor the
                shared RAM ceiling, and launch compatible apps.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={studio.dmgUrl}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cobalt text-white text-[14px] font-semibold hover:bg-cobalt-hover transition-colors"
                >
                  <span>Download LMS Studio (.dmg)</span>
                  <span aria-hidden="true" className="font-mono text-[13px]">
                    ↓
                  </span>
                </a>
                <a
                  href={studio.shaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[13px] text-ink-secondary hover:text-ink underline underline-offset-4"
                >
                  SHA256SUMS.txt
                </a>
                <a
                  href={studio.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[13px] text-ink-secondary hover:text-ink underline underline-offset-4"
                >
                  Release notes
                </a>
              </div>
            </div>

            {/* Right: Spec + unsigned build note */}
            <div className="lg:col-span-5">
              <div className="border border-rule-strong bg-paper divide-y divide-rule">
                <div className="px-5 py-3 flex items-center justify-between font-mono text-[12px]">
                  <span className="text-ink-secondary">Asset</span>
                  <span className="text-ink truncate max-w-[240px]" title={studio.dmgName}>
                    {studio.dmgName}
                  </span>
                </div>
                <div className="px-5 py-3 flex items-center justify-between font-mono text-[12px]">
                  <span className="text-ink-secondary">Source</span>
                  <a
                    href={`https://github.com/${LMS_STUDIO_REPO}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cobalt hover:underline underline-offset-4"
                  >
                    {LMS_STUDIO_REPO}
                  </a>
                </div>
                <div className="px-5 py-3 flex items-center justify-between font-mono text-[12px]">
                  <span className="text-ink-secondary">Signing</span>
                  <span className="text-ink">Ad-hoc (open-source)</span>
                </div>
                <div className="px-5 py-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] text-ink-secondary">
                      If macOS blocks the ad-hoc build on first launch:
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCmd}
                      className="font-mono text-[11px] px-2 py-0.5 border border-rule bg-sheet text-ink-secondary hover:text-ink hover:border-rule-strong transition-colors cursor-pointer"
                    >
                      {copiedCmd ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <code className="block font-mono text-[12px] text-ink bg-sheet border border-rule px-3 py-2 overflow-x-auto whitespace-nowrap">
                    {xattrCmd}
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintained App Suite (catalog.json) */}
      <section className="py-14 border-b border-rule bg-paper">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="font-serif text-[32px] sm:text-[34px] leading-tight font-medium text-ink">
                Maintained App Suite
              </h2>
              <p className="text-[15px] leading-relaxed text-ink-secondary">
                All 10 open-source apps tracked in our catalog, credited to their upstream authors.
                Wave 1 forks are checked live against GitHub Releases.
              </p>
            </div>

            {/* Filter pills */}
            <div
              role="tablist"
              aria-label="Filter apps by wave"
              className="flex flex-wrap border border-rule-strong bg-sheet self-start"
            >
              {(
                [
                  { id: 'all', label: `All (${counts.all || 10})` },
                  { id: 1, label: `Wave 1 (${counts[1] || 3})` },
                  { id: 2, label: `Wave 2 (${counts[2] || 4})` },
                  { id: 3, label: `Wave 3 (${counts[3] || 3})` },
                ] as { id: WaveFilter; label: string }[]
              ).map((tab, idx) => {
                const active = waveFilter === tab.id;
                return (
                  <button
                    key={String(tab.id)}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWaveFilter(tab.id)}
                    className={`font-mono text-[12px] px-3.5 py-2 transition-colors cursor-pointer ${
                      idx > 0 ? 'border-l border-rule' : ''
                    } ${
                      active
                        ? 'bg-ink text-sheet font-medium'
                        : 'bg-sheet text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {catalogError ? (
            <div className="border border-rule-strong bg-sheet p-6 font-mono text-[13px] text-ink-secondary">
              Could not load <code className="text-ink">/catalog.json</code>. Browse the repositories
              directly on{' '}
              <a
                href="https://github.com/pocket-distro"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cobalt underline underline-offset-4"
              >
                github.com/pocket-distro
              </a>
              .
            </div>
          ) : (
            <div className="flex flex-col gap-12">
              {visibleWaves.map(({ wave, apps }) => {
                const meta = WAVE_LABELS[wave] ?? { title: `Wave ${wave}`, subtitle: '' };
                return (
                  <div key={wave} className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
                      <h3 className="font-mono text-[13px] font-semibold uppercase tracking-wider text-ink">
                        {meta.title}
                      </h3>
                      <span className="text-[13px] text-ink-secondary">{meta.subtitle}</span>
                    </div>

                    <div className="divide-y divide-rule border-t border-b border-rule-strong bg-sheet">
                      {apps.map((app) => {
                        const shortRepo = app.repo.split('/')[1] ?? app.repo;
                        const rel = releases[app.repo];
                        const hasAsset = rel?.status === 'ready' && Boolean(rel.downloadUrl);
                        const assetSize = formatBytes(rel?.sizeBytes);

                        return (
                          <article
                            key={app.repo}
                            className="px-5 py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                          >
                            {/* Identity + license + stack */}
                            <div className="md:col-span-5 flex flex-col gap-1.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="text-[16px] font-semibold text-ink">{app.name}</h4>
                                <a
                                  href={`https://github.com/${app.repo}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-mono text-[12px] text-ink-secondary hover:text-cobalt underline underline-offset-4"
                                >
                                  {shortRepo}
                                </a>
                                <span className="font-mono text-[11px] px-1.5 py-0.5 border border-rule bg-paper text-ink-secondary">
                                  {app.license}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-ink-secondary">
                                <span>
                                  Upstream:{' '}
                                  <a
                                    href={`https://github.com/${app.upstream}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono hover:text-ink underline underline-offset-4"
                                  >
                                    {app.upstream}
                                  </a>
                                </span>
                                <span className="text-rule" aria-hidden="true">
                                  |
                                </span>
                                <span className="font-mono">{app.stack}</span>
                              </div>
                              {app.licenseNote && (
                                <p className="text-[12px] leading-snug text-ink-secondary pt-0.5">
                                  {app.licenseNote}
                                </p>
                              )}
                            </div>

                            {/* Capabilities */}
                            <div className="md:col-span-3 flex flex-wrap items-center gap-1.5">
                              {app.capabilities.map((cap) => (
                                <span
                                  key={cap}
                                  className="font-mono text-[11px] font-medium uppercase px-2 py-0.5 border border-rule bg-paper text-ink"
                                >
                                  {cap}
                                </span>
                              ))}
                            </div>

                            {/* Action / Release state */}
                            <div className="md:col-span-4 flex flex-wrap md:justify-end items-center gap-3">
                              {app.wave === 1 ? (
                                hasAsset ? (
                                  <>
                                    <span className="font-mono text-[12px] text-ink-secondary">
                                      {rel.version}
                                      {assetSize ? ` · ${assetSize}` : ''}
                                    </span>
                                    <a
                                      href={rel.downloadUrl}
                                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-cobalt text-white text-[13px] font-semibold hover:bg-cobalt-hover transition-colors"
                                    >
                                      <span>Download</span>
                                      <span aria-hidden="true" className="font-mono text-[12px]">
                                        ↓
                                      </span>
                                    </a>
                                  </>
                                ) : (
                                  <>
                                    <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-1 border border-rule bg-paper text-ink-secondary">
                                      {rel?.status === 'loading' ? 'Checking' : 'Building'}
                                    </span>
                                    <a
                                      href={`https://github.com/${app.repo}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-4 py-2 border border-rule-strong bg-sheet text-ink text-[13px] font-medium hover:bg-ink hover:text-sheet transition-colors"
                                    >
                                      View Fork
                                    </a>
                                  </>
                                )
                              ) : (
                                <>
                                  <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-1 border border-rule bg-paper text-ink-secondary">
                                    Planned
                                  </span>
                                  <a
                                    href={`https://github.com/${app.upstream}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono text-[12px] text-ink-secondary hover:text-ink underline underline-offset-4"
                                  >
                                    Upstream
                                  </a>
                                </>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Minimal 3-step Quick Install Strip */}
      <section className="bg-sheet">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule border-t border-b border-rule">
            <div className="py-6 md:pr-8 flex flex-col gap-1.5">
              <span className="font-mono text-[12px] font-semibold text-cobalt">01</span>
              <h3 className="text-[15px] font-semibold text-ink">Download LMS Studio</h3>
              <p className="text-[14px] text-ink-secondary">
                Drag <code className="font-mono text-[12px] text-ink">LMS Studio.app</code> into{' '}
                <code className="font-mono text-[12px] text-ink">/Applications</code>.
              </p>
            </div>

            <div className="py-6 md:px-8 flex flex-col gap-1.5">
              <span className="font-mono text-[12px] font-semibold text-cobalt">02</span>
              <h3 className="text-[15px] font-semibold text-ink">
                Pick your LLM / Speech / TTS models
              </h3>
              <p className="text-[14px] text-ink-secondary">
                Weights are SHA-256 verified and stored once in your shared model folder.
              </p>
            </div>

            <div className="py-6 md:pl-8 flex flex-col gap-1.5">
              <span className="font-mono text-[12px] font-semibold text-cobalt">03</span>
              <h3 className="text-[15px] font-semibold text-ink">Open any pocket-distro app</h3>
              <p className="text-[14px] text-ink-secondary">
                Every app automatically connects to <code className="font-mono text-[12px] text-ink">lms-core</code> and respects one RAM ceiling.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
