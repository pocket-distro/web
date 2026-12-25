# Starter Model Catalog (16 GB Apple Silicon Mac)

The `pocket-distro` starter catalog is a **$0/month** curated manifest (`web/public/catalog.json`) of four upstream models covering speech, general LLM tasks, and Skyfall's direct-mode desktop agent—sized to run comfortably on a **16 GB Apple Silicon Mac**.

---

## 1. $0/month Hugging Face Pinning Strategy

`pocket-distro` hosts **zero** model weights on its own infrastructure, keeping distribution hosting costs at **$0/month**:

- **Direct upstream downloads:** Every entry points directly to its canonical upstream Hugging Face repository (`resolve/<commit>/<path>`).
- **Immutable commit pinning:** URLs are pinned to verified 40-character Git commit SHAs rather than `main`, so upstream updates can never silently break checksums or swap weights out from under a release.
- **LFS SHA-256 verification:** Every file's exact byte length and LFS SHA-256 digest are verified against the Hugging Face API (`https://huggingface.co/api/models/<repo>/tree/main`) and checked locally by `lms-core` before a downloaded model is activated in the shared store.
- **Resumable, deduplicated storage:** `lms-core` downloads each model once into the shared store so `lms-hex-rust`, `lms-skyfall`, and `lms-jan` never duplicate multi-gigabyte files.

---

## 2. Verified Starter Models

| Slot | Model | Repo & Pinned Commit | File | Exact Bytes | Size | License | SHA-256 (LFS) | Used By |
|---|---|---|---|---:|---:|---|---|---|
| **Speech — Fast English** | Parakeet Unified English 0.6B (`Q8_0`) | `handy-computer/parakeet-unified-en-0.6b-gguf` @ `843b1b17` | `parakeet-unified-en-0.6b-Q8_0.gguf` | `731,357,568` | 697.5 MiB | NVIDIA Open Model License | `4b50b6dd862bf6e346929aaf4f5eaacec003bfa3f56462d6c874b41ef2f38795` | `lms-hex-rust`, `lms-skyfall` |
| **Speech — Multilingual** | Whisper Large v3 Turbo (`Q5_0`) | `ggerganov/whisper.cpp` @ `5359861c` | `ggml-large-v3-turbo-q5_0.bin` | `574,041,195` | 547.4 MiB | MIT | `394221709cd5ad1f40c46e6031ca61bce88931e6e088c188294c6d5a55ffa7e2` | `lms-hex-rust`, `lms-skyfall` |
| **Local LLM — Daily Driver** | Qwen3 4B (`Q4_K_M`) | `Qwen/Qwen3-4B-GGUF` @ `bc640142` | `Qwen3-4B-Q4_K_M.gguf` | `2,497,280,256` | 2.33 GiB | Apache-2.0 | `7485fe6f11af29433bc51cab58009521f205840f5b4ae3a32fa7f92e8534fdf5` | `lms-jan`, `lms-hex-rust` |
| **Direct-Mode App (Skyfall)** | Gemma 4 E2B Skyfall (`4k`) | `KamilPyc/gemma-4-E2B-skyfall-coreai` @ `3b011f7c` | `gemma-4-E2B-skyfall_coreai_4k.litertlm` | `3,193,123,456` | 2.97 GiB | Apache-2.0 | `205e18aeb786ebbc435af080a42545948f90e974969baae90482993c3fc57278` | `lms-skyfall` |

---

## 3. Disk & Unified RAM Budget Math (16 GB Mac)

### Disk Footprint
Downloading all four starter models into the shared `lms-core` store totals:

```text
  731,357,568 B  (Parakeet Unified EN Q8_0)
+ 574,041,195 B  (Whisper Large v3 Turbo Q5_0)
+ 2,497,280,256 B (Qwen3 4B Q4_K_M)
+ 3,193,123,456 B (Gemma 4 E2B Skyfall 4k)
─────────────────
= 6,995,802,475 B (~6.52 GiB / ~7.00 GB)
```

Without a shared store, running three separate local AI apps means each app downloads and retains its own copy of speech and LLM weights. With `lms-core`, speech and LLM artifacts are stored once and shared across `lms-hex-rust`, `lms-skyfall`, and `lms-jan`.

### Unified RAM Budget (16 GB Baseline)
On a 16 GB Apple Silicon Mac:
- **macOS + desktop apps (browser, editor, UI shells):** ~5.0–6.0 GB baseline.
- **Available unified memory headroom for AI workloads:** ~8.0–10.0 GB before swap pressure.
- **Shared memory ceiling (`lms-core` memory broker):** Instead of allowing three apps to pin separate models in RAM simultaneously (which easily exceeds 10 GB and triggers macOS swap thrashing), `lms-core` enforces a single shared RAM budget:
  - **Speech slot active:** ~0.6–0.8 GB resident (shared across dictation and voice commands, unloaded after idle TTL).
  - **LLM or Direct-Mode slot active:** ~2.5–3.5 GB weights + KV/runtime overhead (~3.5–4.5 GB total).
  - **Combined peak (1 speech model + 1 LLM):** ~4.1–5.3 GB, keeping total system memory comfortably under 16 GB with zero swap thrashing.

---

## 4. Why We Ship Both Fast English and Multilingual Speech Picks

- **Fast English (`parakeet-unified-en-0.6b-Q8_0.gguf`):** Matches `hex-rust`'s default English model and delivers low-latency, high-accuracy English transcription for daily dictation and voice commands.
- **Multilingual (`ggml-large-v3-turbo-q5_0.bin`):** Parakeet Unified English (and alternatives like Cohere Transcribe 2) do not cover Hindi or other Indian languages. Shipping Whisper Large v3 Turbo (`Q5_0`, 547.4 MiB) gives users immediate coverage for Hindi, Indian languages, and 90+ global languages without sacrificing the 16 GB disk or RAM budget.
