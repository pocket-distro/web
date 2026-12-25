# pocket-distro Before & After Benchmark Playbook

> **Status:** Early foundation. Milestones 1–3 of `lms-core` (`model-store`, `memory-broker`, `model-service`) are built and tested in isolation. **End-to-end 3-app (Hex + Skyfall + Jan) Before/After benchmarks are PENDING** until app integrations ship.
>
> **Core rule:** We always benchmark and go for before and after. No numbers in this document are estimated or extrapolated; every pending cell is explicitly marked `PENDING`.

---

## 1. Current `lms-core` Engineering State (Read-Only Sync)

Synced from `/Users/dhruvbhavsar/Desktop/development/lms-test-run/lms-core` (`HEAD` at `e583a98e`, branch `feat/shared-speech`, 2026-12-25):

| Milestone | Branch / Commit | Component | Status |
|---|---|---|---|
| Setup | `setup/speech-client` (`2adfbab0`) | `Sources/SharedSpeech`, `speech-probe` | Built & probed against Hex `0.0.0-dev-2393` |
| 1. Shared model folder | `feat/model-store` (`21a63253`) | `crates/model-store` | Built & tested (multi-process, resume, claim safety) |
| 2. Memory limit | `feat/memory-limit` (`186d8469`, `ee8e987b`) | `crates/memory-broker`, `crates/service` | Built & tested (shared ceiling, idle unload, review fixes) |
| 3. Shared speech | `feat/shared-speech` (`e583a98e`) | `crates/service`, `crates/client`, `Sources/SharedSpeech` | Built & tested (fair turns, user-chosen model, Rust + Swift clients) |
| App integrations | — | `lms-hex-rust`, `lms-skyfall`, `lms-jan` | **Pending** (not yet wired into real apps) |

---

## 2. Already Measured (Verified Baseline Data)

All figures below are copied directly from [`lms-core/docs/measurements.md`](../../lms-core/docs/measurements.md) and [`lms-core/docs/model-store-spec-draft.md`](../../lms-core/docs/model-store-spec-draft.md) (Appendix A).

**Test Hardware & OS:**
- Mac with **16 GB unified memory**, **macOS 27.2.1** (Apple M5 noted in spec Appendix A).

### 2.1 Speech Sharing Through Hex (25 December 2026)

Tested against Hex `0.0.0-dev-2393` running **Cohere Transcribe 2** (2.4 GB download) using a 4.7-second synthetic English clip.

| Test | Measured Result |
|---|---|
| First transcription after a quiet spell (cold) | ~700 ms |
| Once warm | ~160 ms |
| Memory used by the requesting app | 7 MB |
| Three apps at once, 10 clips each, 4 rounds | 120 of 120 correct |
| Longest wait with three apps at once | 2.2 s |

*Note:* The requesting app loads no speech model. Full-app memory savings in Hex, Skyfall, and Jan have not yet been measured.

### 2.2 Shared Model Folder (`model-store`, 25 December 2026, Release Build)

| Test | Measured Result |
|---|---|
| Import Hex's 2.4 GB speech model | 0.9 s, ~1 MB extra disk space (APFS clone) |
| Second app asks for the same model | 0.8 s (checksum verification) |
| Continue a half-finished download from Hugging Face | Correct file |
| Six programs ask for one file at once | One download |
| Kill a download, then ask from another program | Continues where it stopped |

### 2.3 Shared Speech Service (`model-service`, 25 December 2026, Release Build)

A Rust program and a Swift program each sent the 4.7-second clip 20 times concurrently to one `model-service` instance.

| Test | Parakeet Unified (0.7 GB) | Cohere Transcribe 2 (2.4 GB) |
|---|---|---|
| Correct answers | 40 of 40 | 40 of 40 |
| Loaded copies of the model | 1 | 1 |
| One request, nobody else asking | ~70 ms | ~160 ms |
| Median with both programs asking | 135 ms | 303 ms |
| Longest wait with both asking | 140 ms | 308 ms |
| First request, including loading | 0.3 s *(4.8 s on very first Mac run)* | 0.3 to 0.7 s |
| First request after idle unloading | 0.1 s | 0.2 to 0.3 s |

- Swift client memory: **4 MB**.
- Service memory after unloading: **~90 MB**.
- macOS reported **~160 MB** for `model-service` while serving, because standard process RSS omits model weights mapped from disk (`mmap`).
- **Language coverage note:** Cohere Transcribe 2 lists 14 languages and refuses Hindi; Parakeet Unified is English-focused. User-selectable multilingual models (e.g., Whisper Large v3 Turbo) are required for Hindi/Indian languages.

### 2.4 Mapped Weights Memory Sharing (Spec Appendix A, Single-Machine Reference)

Tested on a 16 GB Apple M5 running macOS 27.2.1 using `vm_stat` deltas (anonymous, file-backed, wired, and compressed pages) for **Qwen3 4B (2.3 GB GGUF)** on GPU with a 2,048-token context:

| Setup | Measured Result |
|---|---|
| Two `llama.cpp` servers, weights mapped (`mmap`) | Second server added 0.5 to 0.6 GB |
| Ollama 0.35.0, then a separate `llama.cpp` server, same file | Second process added 0.5 GB |
| Two `llama.cpp` servers, mapping turned off | Each process held 3.1 to 3.4 GB (`footprint`), vs. 0.4 GB when mapped |

---

## 3. Before vs. After Benchmark Protocol (16 GB Apple Silicon Baseline)

Run both **Before** (stock Hex + stock Skyfall + stock Jan, each with its own private models and runtimes) and **After** (`lms-hex-rust` + `lms-skyfall` + `lms-jan` backed by `LocalModelStore` + `model-service`) on the same 16 GB Apple Silicon Mac, on AC power, with non-essential apps closed.

Record exact hardware/OS metadata before every run:

```bash
sysctl -n hw.model hw.memsize machdep.cpu.brand_string
sw_vers
```

### 3.1 Disk Footprint (Before vs. After)

Measure actual physical disk consumption of model directories and caches.

**Before (Stock Apps):**
```bash
# Inspect stock model & cache directories for each app (adjust paths to installed app versions)
du -sh \
  "$HOME/Library/Application Support/com.kitlangton.Hex" \
  "$HOME/Library/Application Support/Hex" \
  "$HOME/Library/Application Support/Skyfall" \
  "$HOME/Library/Application Support/Jan" \
  "$HOME/jan" \
  "$HOME/.cache/huggingface" 2>/dev/null
```

**After (`pocket-distro` Shared Store):**
```bash
# 1. Shared store size (blobs + partial + metadata)
du -sh "$HOME/Library/Application Support/LocalModelStore"
du -sh "$HOME/Library/Application Support/LocalModelStore/blobs/sha256"

# 2. Per-app overhead (symlinks, config, compiled/private caches only)
du -sh \
  "$HOME/Library/Application Support/LocalModelService" \
  "$HOME/Library/Application Support/Hex" \
  "$HOME/Library/Application Support/Skyfall" \
  "$HOME/Library/Application Support/Jan" 2>/dev/null

# 3. Verify symlinks point to single shared blobs (not accidental copies)
ls -lh "$HOME/Library/Application Support/LocalModelStore/blobs/sha256"
```

### 3.2 Idle & Active Unified RAM (Before vs. After)

Standard Activity Monitor RSS misses `mmap`-backed GPU/Metal buffers. Always combine system-wide `vm_stat` deltas with per-process `footprint`.

**Step 1 — Capture Clean Baseline (Before Launching Apps):**
```bash
vm_stat > /tmp/vm_baseline.txt
memory_pressure -Q
```

**Step 2 — Launch All 3 Apps Concurrently (Idle State):**
- **Before:** Launch stock Hex, stock Skyfall, and stock Jan with their default/configured models.
- **After:** Start `model-service` (with `settings.json` in `~/Library/Application Support/LocalModelService`, default `memoryLimitBytes` = 50% RAM / 8 GB on 16 GB Mac, `idleSeconds` = 300), then launch `lms-hex-rust`, `lms-skyfall`, and `lms-jan`.

Capture idle memory after 30 seconds of settling:
```bash
vm_stat > /tmp/vm_idle.txt
for proc in Hex Skyfall Jan model-service; do
  pid=$(pgrep -x "$proc" | head -n1)
  if [ -n "$pid" ]; then
    echo "=== $proc ($pid) ==="
    footprint "$pid" | grep -E "Footprint:|Phys Footprint|Page-ins|Swap"
  fi
done
```

**Step 3 — Active Concurrent Workload:**
Trigger speech transcription in Hex + Skyfall and an LLM prompt (e.g., 2,048-token context) in Jan simultaneously. Capture `vm_stat > /tmp/vm_active.txt`, per-process `footprint`, and `sysctl vm.swapusage` to detect swap/thrashing.

**Step 4 — Idle Sleep After TTL (After-Only Verification):**
Wait `idleSeconds + 15` seconds (default 315 s, or set `"idleSeconds": 30` in `settings.json` for fast test cycles) with no requests. Verify:
1. `cargo run --release -p model-service -- status` reports the speech/LLM model unloaded.
2. `vm_stat > /tmp/vm_after_ttl.txt` and `footprint` on `model-service` drop back near the ~90 MB unloaded baseline.

**Computing `vm_stat` Delta:**
Multiply page count deltas (`Pages active`, `Pages wired down`, `Pages occupied by compressor`, `File-backed pages`) by the system page size (`pagesize`, typically `16384` bytes on Apple Silicon) to get exact GiB deltas.

### 3.3 Cold vs. Warm Latency & Turn-Taking

1. **Speech Transcription Latency (Cold & Warm):**
   - Use a fixed 4.7 s 16 kHz mono WAV reference clip (and a real-voice 15 s multilingual clip once multilingual testing begins).
   - **Cold:** Measure wall-clock time for the first transcription after service start or after `idleSeconds` unload.
   - **Warm:** Measure median and p95 latency across 20 sequential requests.
2. **Concurrent Speech Turn-Taking:**
   - Run 3 concurrent clients (10 clips each, 4 rounds = 120 clips total, matching `measurements.md`):
     ```bash
     for i in 1 2 3; do
       swift run speech-probe --service "$HOME/Library/Application Support/LocalModelService" clip.wav 10 &
     done
     wait
     ```
   - Record: success rate (`X / 120`), median wait, max wait, and whether turns are fair (no client starved by random retry).
3. **LLM Time-to-First-Token (TTFT) Under Concurrent Load:**
   - Measure TTFT (ms) and decode speed (tok/s) in Jan (and Hex meeting notes) on a 512-token prompt:
     - **Solo:** Only Jan running.
     - **Concurrent:** Jan + Skyfall + Hex active simultaneously (verifying Before swap/thrash vs. After shared `memoryLimitBytes` coordination).

---

## 4. Before / After Results Template Table

Fill this table only with directly observed measurements on the 16 GB Apple Silicon baseline.

| Metric | Before (Stock Hex + Skyfall + Jan) | After (`pocket-distro` + `lms-core`) | Delta | Status |
|---|---|---|---|---|
| **Hardware / OS** | 16 GB Apple Silicon, macOS 27.2.1 | 16 GB Apple Silicon, macOS 27.2.1 | — | Baseline locked |
| **Total Disk Footprint (models + app caches)** | `PENDING` | `PENDING` | `PENDING` | Pending M1–M3 app integration |
| **Idle Unified RAM (`vm_stat` delta, 3 apps)** | `PENDING` | `PENDING` | `PENDING` | Pending app integration |
| **Active Unified RAM (`vm_stat` delta, concurrent)** | `PENDING` | `PENDING` | `PENDING` | Pending app integration |
| **Swap Used Under 3-App Concurrent Load** | `PENDING` | `PENDING` | `PENDING` | Pending app integration |
| **RAM After `idleSeconds` TTL Unload** | N/A (models stay resident) | `PENDING` | `PENDING` | Pending app integration |
| **Speech Cold Latency (first request)** | `PENDING` | ~700 ms *(Hex proxy)* / 0.3–0.7 s *(service, Cohere 2.4 GB)* | `PENDING` | Service measured; real apps pending |
| **Speech Warm Latency (single client)** | `PENDING` | ~160 ms *(Cohere)* / ~70 ms *(Parakeet 0.7 GB)* | `PENDING` | Service measured; real apps pending |
| **Speech Concurrent Turn-Taking (3 clients)** | `PENDING` *(random retry, unfair)* | `PENDING` *(fair queue in `model-service`)* | `PENDING` | 120/120 verified on Hex; 3-app pending |
| **LLM Time-to-First-Token (solo vs. concurrent)** | `PENDING` | `PENDING` | `PENDING` | Pending Jan + Hex notes integration |
| **LLM Decode Speed (tok/s, concurrent)** | `PENDING` | `PENDING` | `PENDING` | Pending Jan integration |
