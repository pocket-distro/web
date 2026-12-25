export interface DocSection {
  heading: string;
  body: string[];
  code?: string;
}

export interface DocPage {
  slug: string;
  title: string;
  category: 'Overview' | 'Architecture' | 'Specification';
  status: 'Draft' | 'Planned';
  summary: string;
  sections: DocSection[];
}

export const DOC_PAGES: DocPage[] = [
  {
    slug: 'getting-started',
    title: 'Getting Started',
    category: 'Overview',
    status: 'Draft',
    summary:
      'What pocket-distro is, why we build code first and spec second, and how the adapted apps fit together.',
    sections: [
      {
        heading: 'One shared model pool for your Mac',
        body: [
          'Local AI desktop apps each download their own copies of speech and language models and keep them pinned in unified memory. pocket-distro packages popular open-source apps so they share one verified model folder, one speech engine, one local LLM, and one shared RAM ceiling via lms-core.',
          'Every adapted build stays free, open source, and optional: if lms-core is not running, the app falls back to its own private storage.',
        ],
      },
      {
        heading: 'Current milestone status',
        body: [
          'Early speech-sharing via Swift (SharedSpeech) is working and measured on a 16 GB Apple Silicon Mac: 7 MB client memory overhead and ~160 ms warm transcription latency.',
          'Next milestones in pocket-distro/lms-core: Milestone 1 (shared model folder), Milestone 2 (shared RAM traffic controller), Milestone 3 (shared speech & LLM service), followed by adapted releases of lms-hex-rust, lms-skyfall, and lms-jan.',
        ],
      },
    ],
  },
  {
    slug: 'lms-core',
    title: 'lms-core Architecture',
    category: 'Architecture',
    status: 'Draft',
    summary:
      'Three simple jobs inside one tiny local background service: shared storage, shared engines, and a RAM traffic controller.',
    sections: [
      {
        heading: '1. Shared Model Folder',
        body: [
          'Files are identified by SHA-256 content digest, downloaded once with resume support, verified before use, and protected by per-app claim files so cleanup never deletes weights another app needs.',
          'Each app materializes its own symlink folder with real extensions (.gguf, .onnx, .litertlm) so engines and security checks work out of the box.',
        ],
      },
      {
        heading: '2. Shared Engines (User-Selected Models)',
        body: [
          'Instead of locking users to one English-only model, the user chooses which speech and text models to run — including multilingual models for Hindi and other languages.',
          'Specialized in-process models (such as Skyfall’s Gemma 4 E2B Core AI runtime) stay fast in-process while sharing storage and obeying the global RAM ceiling.',
        ],
      },
      {
        heading: '3. RAM Traffic Controller',
        body: [
          'You set one memory ceiling for all local AI apps. Idle models sleep automatically and reload in seconds from SSD, while active apps take polite turns without freezing a 16 GB laptop.',
        ],
      },
    ],
  },
  {
    slug: 'spec',
    title: 'Local Model Store Spec (v0.1 Draft)',
    category: 'Specification',
    status: 'Draft',
    summary:
      'Rules for content-addressed model storage, claims, atomic writes, flock locking, and safe cleanup on macOS.',
    sections: [
      {
        heading: 'Layout on macOS',
        body: [
          'The default store lives at ~/Library/Application Support/LocalModelStore (or a user-chosen path via location.json). No background daemon is required for file sharing or read-only mmap weight sharing.',
        ],
        code: `LocalModelStore/
  store.json                  # spec version ("0.1")
  blobs/sha256/<digest>       # read-only model files (0400)
  partial/<digest>            # resumable downloads
  models/<model-id>.json      # immutable model descriptions
  claims/<app-id>.json        # per-app file claims
  locks/store.lock            # exclusive flock
  locks/<digest>.lock         # per-blob download lock`,
      },
      {
        heading: 'Code-first evolution',
        body: [
          'The full draft specification lives in pocket-distro/lms-core under docs/model-store-spec-draft.md. Wherever real implementation in Hex, Skyfall, or Jan exposes an edge case, the spec updates to match what works in practice.',
        ],
      },
    ],
  },
];

export function getDocBySlug(slug?: string): DocPage {
  if (!slug) return DOC_PAGES[0];
  return DOC_PAGES.find((doc) => doc.slug === slug) ?? DOC_PAGES[0];
}
