export interface DocSection {
  heading: string;
  body: string[];
  code?: string;
}

export interface DocPage {
  slug: string;
  title: string;
  category: 'Overview' | 'Architecture' | 'Catalog' | 'Suite' | 'Benchmarks' | 'Specification';
  status: 'Live' | 'Draft' | 'Pending 3-App';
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
      'What pocket-distro is, why we build code first and spec second, and where lms-core stands right now.',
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
          'Milestones 1–3 of pocket-distro/lms-core are built and tested in isolation on a 16 GB Apple Silicon Mac: model-store (shared deduplicated folder), memory-broker (shared RAM ceiling + idle unload), and model-service (shared speech service with Rust + Swift clients).',
          'Next up: wiring the three adapted apps (lms-hex-rust, lms-skyfall, lms-jan) and running the full end-to-end 3-app Before & After benchmarks.',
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
        heading: '1. Shared Model Folder (model-store)',
        body: [
          'Files are identified by SHA-256 content digest, downloaded once with resume support, verified before use, and protected by per-app claim files so cleanup never deletes weights another app needs.',
          'Each app materializes its own symlink folder with real extensions (.gguf, .onnx, .litertlm) so engines and security checks work out of the box.',
        ],
      },
      {
        heading: '2. Shared Engines (model-service)',
        body: [
          'Instead of locking users to one English-only model, the user chooses which speech and text models to run — including multilingual models for Hindi and other Indian languages.',
          'Specialized in-process models (such as Skyfall’s Gemma 4 E2B Core AI runtime) stay fast in-process while sharing storage and obeying the global RAM ceiling.',
        ],
      },
      {
        heading: '3. RAM Traffic Controller (memory-broker)',
        body: [
          'You set one memory ceiling for all local AI apps (defaulting to half your Mac’s RAM). Idle models sleep automatically after a quiet spell and reload in seconds from SSD, while active apps take polite turns without freezing a 16 GB laptop.',
        ],
      },
    ],
  },
  {
    slug: 'catalog',
    title: 'Starter Model Catalog',
    category: 'Catalog',
    status: 'Live',
    summary:
      '$0/month Hugging Face pinned manifest (/catalog.json v2.0.0) covering LLM, STT, and TTS with verified commit SHAs, byte sizes, and LFS SHA-256 digests for a 16 GB Apple Silicon Mac.',
    sections: [
      {
        heading: '$0/month pinned upstream downloads',
        body: [
          'pocket-distro hosts zero model weights. Every entry in /catalog.json pins an exact 40-character Hugging Face commit SHA, exact byte length, and verified LFS SHA-256 digest so upstream changes can never silently swap weights.',
          'Catalog v2.0.0 covers all three shared capabilities (LLM, STT, TTS). Downloading all six starter models (including Kokoro voice and Piper config companion files) totals 6.66 GiB (7,151,892,010 bytes).',
        ],
        code: `Slot                    Model                                   Size       License
----------------------  --------------------------------------  ---------  ------------------------
speech-fast-en          Parakeet Unified EN 0.6B (Q8_0)         697.5 MiB  NVIDIA Open Model License
speech-multilingual     Whisper Large v3 Turbo (Q5_0)           547.4 MiB  MIT
llm-daily-driver        Qwen3 4B (Q4_K_M)                       2.33 GiB   Apache-2.0
direct-mode-app         Gemma 4 E2B Skyfall (Core AI, 4k)       2.97 GiB   Apache-2.0
tts-default             Kokoro-82M v1.0 ONNX (INT8 + af_heart)  88.6 MiB   Apache-2.0
tts-light               Piper EN-US Lessac Medium (ONNX + json) 60.3 MiB   MIT

Total (6 models + companion voice/config): 6.66 GiB (7,151,892,010 bytes)
Machine-readable manifest: https://pocket.dhruvbhavsar.in/catalog.json`,
      },
      {
        heading: 'Why two speech models and two TTS models?',
        body: [
          'Parakeet Unified English matches hex-rust’s default for ultra-fast English dictation (~70 ms warm in model-service), while Whisper Large v3 Turbo (Q5_0, 547.4 MiB) covers Hindi, Indian languages, and 90+ global languages.',
          'For text-to-speech, Kokoro-82M v1.0 ONNX (INT8, 88.1 MiB + 510 KiB default af_heart voice) delivers natural voice synthesis shared across AnythingLLM, Voicebox, Audiblez, and RealtimeVoiceChat, while Piper EN-US Lessac Medium (60.3 MiB) provides an ultra-light MIT-licensed fallback.',
        ],
      },
    ],
  },
  {
    slug: 'suite',
    title: 'Top 10 Suite & LMS Studio',
    category: 'Suite',
    status: 'Draft',
    summary:
      'All 10 permissive (MIT / Apache-2.0) local AI desktop apps wired across Waves 1–3, managed from one 3-tab LMS Studio control panel.',
    sections: [
      {
        heading: 'Top 10 Suite (Waves 1–3)',
        body: [
          'Every app in the pocket-distro suite uses MIT or Apache-2.0 source licensing and shares weights across LLM (7 apps), STT (8 apps), and TTS (4 apps). The canonical machine-readable list lives in the suite array of /catalog.json.',
        ],
        code: `Wave  App                Upstream                       License     Caps
----  -----------------  -----------------------------  ----------  -------------
1     Hex                anomalyco/hex                  MIT         STT, LLM
1     Skyfall            PycKamil/skyfall               MIT         STT, LLM
1     Jan                janhq/jan                      Apache-2.0  LLM
2     AnythingLLM        Mintplex-Labs/anything-llm     MIT         LLM, STT, TTS
2     Voicebox           jamiepine/voicebox             MIT*        TTS, STT, LLM
2     Handy              cjpais/Handy                   MIT         STT
2     Meetily            Zackriya-Solutions/meetily     MIT         STT, LLM
3     Vibe               thewh1teagle/vibe              MIT         STT
3     Audiblez           santinic/audiblez              MIT*        TTS
3     RealtimeVoiceChat  KoljaB/RealtimeVoiceChat       Apache-2.0  LLM, STT, TTS

* Note: Voicebox source is MIT (official installers bundle GPL-3.0/LGPL deps;
  routing TTS/STT via lms-core keeps core integration clean). Audiblez source is
  MIT; Kokoro-82M weights are Apache-2.0.`,
      },
      {
        heading: 'LMS Studio — 3-tab control panel',
        body: [
          'LMS Studio reads the same /catalog.json manifest as pocket.dhruvbhavsar.in and organizes daily management into three focused tabs:',
          '1. Models — Browse, download, verify SHA-256 digests, and remove shared LLM, STT, and TTS weights inside LocalModelStore.',
          '2. Suite — See all 10 pocket-distro apps across Waves 1–3, which capabilities each consumes, and whether each app is claiming shared weights.',
          '3. Memory — Configure the global RAM ceiling, idle unload TTL, and inspect live loaded models controlled by memory-broker.',
        ],
      },
    ],
  },
  {
    slug: 'benchmarks',
    title: 'Before & After Benchmarks',
    category: 'Benchmarks',
    status: 'Pending 3-App',
    summary:
      'Verified early measurements from lms-core Milestones 1–3 on a 16 GB Apple Silicon Mac, plus the repeatable 3-app Before vs. After protocol.',
    sections: [
      {
        heading: 'Already measured (16 GB Apple Silicon, macOS 27.2.1)',
        body: [
          'We only publish numbers directly measured on real hardware. Milestones 1–3 have been benchmarked in isolation; full 3-app (Hex + Skyfall + Jan) Before vs. After benchmarks will be added as soon as app integrations ship.',
        ],
        code: `Test                                           Measured Result
---------------------------------------------  ----------------------------------------
Hex speech-sharing client RAM overhead         7 MB (4 MB in Rust+Swift service test)
model-service warm speech (Parakeet 0.7 GB)    ~70 ms solo / 135 ms median concurrent
model-service warm speech (Cohere 2.4 GB)      ~160 ms solo / 303 ms median concurrent
Concurrent speech accuracy                     120/120 (Hex) · 40/40 (model-service)
Import 2.4 GB model via APFS clone             0.9 s, ~1 MB extra disk space
Two llama.cpp servers w/ mmap (Qwen3 4B)       +0.5–0.6 GB vs 3.1–3.4 GB unmapped`,
      },
      {
        heading: 'Pending 3-App Before vs. After Protocol',
        body: [
          'Every release will compare stock Hex + Skyfall + Jan (Before) against lms-hex-rust + lms-skyfall + lms-jan (After) on a 16 GB Apple Silicon Mac using du -sh for physical disk footprint, vm_stat + footprint for unified RAM and swap pressure, idle TTL unload verification, and concurrent speech/LLM latency.',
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
