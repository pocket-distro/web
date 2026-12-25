# `pocket-distro` — Upstream Goodwill & Launch Messaging Kit

> **Status:** Draft ready for review.
> **Note on benchmarks:** Full 3-app before/after numbers are marked `[PENDING_3APP_BENCHMARK]`. Only early speech-sharing and shared-folder measurements on a 16 GB Apple Silicon Mac are cited as measured (`7 MB` client RAM overhead, `~160 ms` warm transcription, `120/120` concurrent clips passed, `0.9 s` APFS-cloned model import).

---

## Part 1: Upstream Goodwill Notes

These are short, direct notes to send to the maintainers of the first three adapted apps—either via GitHub Discussions/Issues, Discord, or email—before or alongside publishing the adapted repos.

### 1.1 Hex (`anomalyco/hex`, MIT) — Kit Langton / Anomaly

**Subject:** Sharing one local speech/LLM layer across Hex + other open-source Mac apps (`pocket-distro` / `lms-core`)

Hi Kit,

Big fan of Hex—it's one of the cleanest local dictation apps on macOS, and we actually used Hex's local server as our first real-world testbed when prototyping shared speech on a 16 GB Mac.

I'm working on a small, MIT-licensed project called [`lms-core`](https://github.com/pocket-distro/lms-core) (part of [`pocket-distro`](https://pocket.dhruvbhavsar.in)). The idea is simple: if someone runs Hex alongside a couple of other local AI apps on a 16 GB Mac, each app shouldn't have to download its own multi-GB weights and fight over unified memory. `lms-core` provides a shared model folder (`model-store`) and a lightweight background service (`model-service`) with a single RAM ceiling.

To prove the shared layer code-first across three apps before asking any maintainer to review a PR, we put together a temporary fork, `lms-hex-rust` (preserving full credit and the MIT license). The patch is intentionally small and optional: if `lms-core` isn't running, it falls back to Hex's normal standalone behavior.

Once our 3-app before-and-after benchmarks are done and the integration settles, I'd love to open a clean, minimal PR upstream if you're interested—and if you'd rather keep Hex completely self-contained, zero pressure at all. Thanks for building Hex and keeping it open source.

— Dhruv

---

### 1.2 Skyfall (`PycKamil/skyfall`, MIT) — Kamil Pyć

**Subject:** Testing a shared local model layer with Skyfall (`lms-skyfall` / `pocket-distro`)

Hi Kamil,

Really appreciate what you've built with Skyfall—having a fast, local-first Mac app without subscription bloat is refreshing.

I'm building [`lms-core`](https://github.com/pocket-distro/lms-core) under [`pocket-distro`](https://pocket.dhruvbhavsar.in) (MIT) to solve a practical headache on 16 GB Apple Silicon Macs: running two or three local AI apps at the same time usually means duplicate multi-GB model folders and memory thrashing. `lms-core` gives apps a shared model directory and a shared speech/LLM service under one memory limit.

We created a temporary fork, `lms-skyfall` (full credit and MIT license intact), purely to test and benchmark the shared layer end-to-end alongside Hex and Jan before bothering anyone upstream. The changes are small and opt-in—when `lms-core` isn't present, Skyfall behaves exactly as it does today.

Once we finish our 3-app before-and-after benchmarks, I'd be glad to send over a small, clean PR if that's useful to you. Either way, thank you for open-sourcing Skyfall!

— Dhruv

---

### 1.3 Jan (`janhq/jan`, Apache-2.0) — Menlo Research / Jan HQ

**Subject:** Proving a shared local model store & RAM ceiling with Jan (`lms-jan` / `pocket-distro`)

Hi Menlo Research / Jan team,

Thank you for everything you've done for open-source local AI with Jan. For a lot of Mac users, Jan is the main reason they can run local models without a monthly subscription.

I'm working on [`lms-core`](https://github.com/pocket-distro/lms-core) and [`pocket-distro`](https://pocket.dhruvbhavsar.in) (MIT)—a small shared model folder (`model-store`) and local speech/LLM service (`model-service`) meant to let multiple open-source Mac apps share one set of weights and stay under one unified RAM ceiling on 16 GB machines.

To test this code-first across a realistic mix of apps (dictation + desktop utilities + a full LLM client), we created a temporary fork, `lms-jan` (with full attribution and Apache-2.0 notices preserved). The integration is designed as a small, optional adapter so Jan falls back to its native behavior whenever `lms-core` isn't running.

Once our 3-app before-and-after benchmarks are complete, we'd love to share the patch and open a small upstream PR if it aligns with your roadmap. Thanks again for keeping Jan open and accessible.

— Dhruv

---

## Part 2: Launch Post Drafts

### 2.1 Show HN

**Title:**
Show HN: Pocket-Distro – Share one speech/LLM model across open-source Mac apps

**Post Body:**
Hi HN,

I've been trying to replace $20–$60/mo AI subscriptions on a 16 GB Apple Silicon Mac using open-source local apps—one for dictation, one for quick desktop tasks, and one for local chat.

Individually they work great. Together, they're rough on a 16 GB machine: each app downloads its own multi-GB weights into its own folder and loads its own model into unified memory. Three apps can easily mean three copies of similar models on disk and constant swap thrash when you switch between them.

So we're building **pocket-distro** ([pocket.dhruvbhavsar.in](https://pocket.dhruvbhavsar.in) | [github.com/pocket-distro](https://github.com/pocket-distro)) and its MIT-licensed core, **lms-core**.

What `lms-core` does:
1. **One shared model folder (`model-store`)**: Content-addressed store with resumable Hugging Face downloads and APFS-friendly imports, so two apps asking for the same GGUF share one copy on disk.
2. **One background service (`model-service`)**: Serves speech (and soon LLM) requests over local IPC so client apps don't load their own weights.
3. **One shared RAM ceiling (`memoryLimitBytes`)**: Defaults to half the Mac's memory, unloads idle models after a timeout (`idleSeconds`, default 300s), and lets the user pick which models to run (fast English, multilingual, etc.).

To prove this works in real apps—not just a toy daemon—we're adapting three existing open-source projects with small, optional patches that fall back to normal standalone behavior if `lms-core` isn't running:
- `lms-hex-rust` (adapted from `anomalyco/hex`, MIT)
- `lms-skyfall` (adapted from `PycKamil/skyfall`, MIT)
- `lms-jan` (adapted from `janhq/jan`, Apache-2.0)

Full credit stays with every upstream author, and our goal is to offer clean, minimal PRs back upstream once the 3-app integration is proven.

**Before & After (16 GB Apple Silicon Mac):**
- *Already measured (early speech-sharing & store tests):*
  - Client app RAM overhead when calling the shared speech service: **7 MB** (`4 MB` in our Rust+Swift dual-client test)
  - Warm transcription latency (4.7s clip): **~160 ms** (Cohere Transcribe 2, 2.4 GB) / **~70 ms** (Parakeet Unified, 0.7 GB)
  - Concurrent stress test: **120/120** clips passed across 3 concurrent callers (2.2 s max wait)
  - Importing an existing 2.4 GB model into `model-store`: **0.9 s**, **~1 MB** extra disk space via APFS clone
- *Full 3-app Before vs. After (`lms-hex-rust` + `lms-skyfall` + `lms-jan`):*
  - Disk footprint: `[PENDING_3APP_BENCHMARK: Stock 3-app GB]` → `[PENDING_3APP_BENCHMARK: Shared store GB]`
  - Concurrent unified RAM: `[PENDING_3APP_BENCHMARK: Stock 3-app GB]` → `[PENDING_3APP_BENCHMARK: Shared ceiling GB]`
  - Idle RAM after TTL unload: `[PENDING_3APP_BENCHMARK: Idle RAM MB]`

Everything is 100% free and open source. I'd love technical feedback—especially on how you'd handle fair queueing, idle unloading, and IPC boundaries on macOS without adding noticeable latency.

---

### 2.2 X / Twitter Thread (6 Tweets)

**Tweet 1/6 (The Problem):**
Running 3 local AI apps on a 16 GB Mac shouldn't feel like running 3 separate browsers from 2008.

Right now, every open-source dictation, assistant, and chat app downloads its own multi-GB models and loads them separately into unified RAM.

We're building `pocket-distro` to fix that—100% free & open source. 🧵

**Tweet 2/6 (What `lms-core` does):**
At the center is `lms-core` (MIT):
• One shared model folder (`model-store`)
• One background speech/LLM service (`model-service`)
• One shared RAM ceiling so apps don't thrash your 16 GB Mac
• You pick the models (fast English, multilingual, local LLM)

No paywalls. No lock-in.

**Tweet 3/6 (Before & After Benchmarks):**
We benchmark everything before & after.

Already measured on a 16 GB Apple Silicon Mac (early speech-sharing):
• Client app overhead: 7 MB
• Warm transcription: ~160 ms
• 120/120 concurrent clips passed

Full 3-app Before vs. After:
• Disk: `[PENDING_3APP_BENCHMARK]`
• Concurrent RAM: `[PENDING_3APP_BENCHMARK]`

`[VISUAL: Clean Before vs. After 16 GB Mac RAM & Disk comparison card]`

**Tweet 4/6 (Respecting Upstream):**
Instead of reinventing every app from scratch, we're adapting 3 great open-source projects with tiny, optional patches:
• `lms-hex-rust` (from `anomalyco/hex`, MIT)
• `lms-skyfall` (from `PycKamil/skyfall`, MIT)
• `lms-jan` (from `janhq/jan`, Apache-2.0)

Full credit to every author—and we plan to offer small PRs upstream once proven.

**Tweet 5/6 (Why this matters for regular Mac users):**
Most people pay $20–$60/mo across dictation + AI chat tools just because local apps don't coordinate on disk or memory.

Share one model folder and one memory budget, and a base 16 GB Mac can comfortably run all three for $0/mo.

**Tweet 6/6 (Follow along):**
Still early—we're finishing the 3-app integrations and full before/after benchmarks right now.

Site: https://pocket.dhruvbhavsar.in
Code: https://github.com/pocket-distro

If you maintain a local AI Mac app and want to compare notes on shared model storage or IPC, DMs are open.

---

### 2.3 Reddit (`r/LocalLLaMA` / `r/macapps`)

**Title:**
We're building Pocket-Distro: share one local model folder and RAM ceiling across open-source Mac AI apps (Hex, Skyfall, Jan) — $0/mo, MIT, Before & After benchmarks

**Post Body:**
If you've tried replacing $20–$60/month in AI subscriptions (voice dictation + desktop assistant + chat) on a **16 GB Apple Silicon Mac**, you've probably hit the same wall:

Each local AI app is great on its own, but they don't know the others exist.
- App A downloads a 2.4 GB speech model.
- App B downloads its own speech/LLM weights.
- App C downloads another 4 GB GGUF.
- Open two or three at once and your 16 GB unified memory starts swapping.

We're building **pocket-distro** ([pocket.dhruvbhavsar.in](https://pocket.dhruvbhavsar.in) | [github.com/pocket-distro](https://github.com/pocket-distro)) around an MIT-licensed core called **`lms-core`** to let open-source Mac apps share one model folder, one speech/LLM service, and one RAM ceiling.

#### How it works
- **Shared model folder (`model-store`):** Deduplicated downloads from Hugging Face (with resume support) and APFS-friendly imports, so multiple apps use the same model files on disk.
- **Shared service (`model-service`):** Apps send speech/LLM requests over local IPC instead of each loading their own weights into RAM.
- **One RAM ceiling:** Configurable memory limit (defaults to half your Mac's RAM) with automatic idle unloading after 5 minutes of inactivity.
- **You pick the models:** Choose fast English speech, multilingual speech (e.g., Whisper Large v3 Turbo), or your preferred local LLM—zero paywalls, zero vendor lock-in.

#### First 3 adapted apps (100% FOSS, full upstream credit)
We're adapting three existing open-source apps with small, optional patches (if `lms-core` isn't running, they fall back to their normal standalone behavior), with the goal of offering clean PRs back upstream once proven:
1. **`lms-hex-rust`** — adapted from [`anomalyco/hex`](https://github.com/anomalyco/hex) (MIT)
2. **`lms-skyfall`** — adapted from [`PycKamil/skyfall`](https://github.com/PycKamil/skyfall) (MIT)
3. **`lms-jan`** — adapted from [`janhq/jan`](https://github.com/janhq/jan) (Apache-2.0)

#### Before & After Benchmarks (16 GB Apple Silicon Mac)
We're strict about only publishing numbers we actually measured.

**Already measured (early speech-sharing & shared-folder tests):**
- **Client app RAM overhead:** `7 MB` (`4 MB` in our Rust+Swift dual-client test)
- **Warm transcription latency (4.7s clip):** `~160 ms` (Cohere Transcribe 2, 2.4 GB) / `~70 ms` (Parakeet Unified, 0.7 GB)
- **Concurrency:** `120/120` clips passed across 3 concurrent callers (`2.2 s` max wait)
- **Shared folder import:** `0.9 s` to import a 2.4 GB model with `~1 MB` extra disk space (APFS clone)

**Full 3-app Before vs. After (`lms-hex-rust` + `lms-skyfall` + `lms-jan`):**
| Metric | Before (3 stock apps) | After (`pocket-distro` + `lms-core`) |
|---|---|---|
| Total disk used for models | `[PENDING_3APP_BENCHMARK]` | `[PENDING_3APP_BENCHMARK]` |
| Concurrent unified RAM | `[PENDING_3APP_BENCHMARK]` | `[PENDING_3APP_BENCHMARK]` |
| Idle RAM after 5m timeout | `[PENDING_3APP_BENCHMARK]` | `[PENDING_3APP_BENCHMARK]` |
| Warm speech latency under load | `[PENDING_3APP_BENCHMARK]` | `[PENDING_3APP_BENCHMARK]` |

Happy to answer questions about the architecture, and if you're on a 16 GB Mac running multiple local AI tools, what apps would you want to see share a model layer next?
