# AetherCore model switch smoke — Kaggle receipt

**Recorded:** December 20, 2026 (Brasília time, UTC−3)
**Scope:** two CPU-only Kaggle smokes of ordered conversation-history transport between two local Ollama models. No accelerator was used.
**Privacy:** no prompt, model response, credential, or user data is included here. The Kaggle notebooks and AetherCore source repository remain private, so this metadata receipt is not a public rerun package.

## Results at a glance

| Kaggle run | AetherCore candidate | Model A → model B | History transport | Synthetic task check | Overall |
| --- | --- | --- | --- | --- | --- |
| `385721089` | `3c06b7915d20b5f840d6fa063ad3ec2cbf570cbe` | `qwen2.5:0.5b` → `smollm2:135m` | Passed | Failed | Failed |
| `385736749` | `d426482f1ebcf541304af137f73f403d2feaa480` | `qwen2.5:0.5b` → `smollm2:1.7b-instruct-q4_K_M` | Passed | Failed | Failed |

The predeclared synthetic-task rubric asked model B to return an exact 26-character marker from the prior turn. Neither run passed that check. The response text was not retained, so this receipt cannot diagnose why the rubric failed. A larger model in the second run did not change the outcome.

## Run `385721089`

- Private notebook: `mattgrandizoli/aethercore-switch-3c06b791-2026-12-21`, version 1.
- Candidate base: `c0f983ef2140c1afb18de8ac7753c5a8986791e3`.
- Overlay patch SHA-256: `cada810a9780be3edb90e2a33611f392d2bb6a79984caafcfd682af0c93fdea2`.
- Scope manifest SHA-256: `cb6add59e1731d4158f10eddb35433f2632aae5f74ed76a2fbe45ef5a3518c6c` (152 verified entries).
- Kernel Host build: passed, 114.27 s. Structural history test: passed, 0.22 s.
- Model digests: `qwen2.5:0.5b` — `a8b0c51577010a279d933d14c2a8ab4b268079d44c5c8830c0a93900f1827c67`; `smollm2:135m` — `9077fe9d2ae1a4a41a868836b56b8163731a8fe16621397028c2c76f838c6907`.
- The recorded requests to model B included the earlier user turn, model A's answer, and the new turn in order. Transport passed; task completion failed.
- Downloaded `results.json` SHA-256: `78f0a75bbab0f3a3f5e15cc41eff47554744d7a54b3fbb2e4de9b36881edc1b7`.
- Downloaded `ollama-switch.json` SHA-256: `9dbd10cf4ce8057b9f206d265949521b58baae6a2d238a01c8a3e2aedd9f7504`.

## Run `385736749`

- Private notebook: `mattgrandizoli/aethercore-switch-d426482f-2026-12-21`, version 1.
- Candidate base: `c0f983ef2140c1afb18de8ac7753c5a8986791e3`.
- Overlay patch SHA-256: `5026b2a13e30637352b95ad4bfe40ac7768efd3556f63ee9c552252fcaa742f7`.
- Scope manifest SHA-256: `c7593ae3ef09c12d3e659ab32609e12a44ef6f63c8c7c07a45294492b48a2268` (153 verified entries).
- Kernel Host build: passed, 118.55 s. Five structural history tests: passed, 0.22 s.
- Model digests: `qwen2.5:0.5b` — `a8b0c51577010a279d933d14c2a8ab4b268079d44c5c8830c0a93900f1827c67`; `smollm2:1.7b-instruct-q4_K_M` — `8ea75f835db9a9b29bb19d2740ea8217e3027e687e5f66b42fd44ff9cbaa4cb9`.
- The single recorded request to model B included the earlier user turn, model A's answer, and the new turn in order. Transport passed; task completion failed. The `ollama-switch` stage took 213.67 s; this is a test-run duration, not a product performance benchmark.
- Downloaded `results.json` SHA-256: `b12447721327c1967fadff2b04c6e458d82d6a30f0f41d3e11e9d250f4ecb347`.
- Downloaded `ollama-switch.json` SHA-256: `452b5b8ba3bb6643f54dd4a595cf0bbfd0edb3bfa2e1d6a5643e77cb7ff24e34`.

## Interpretation and limits

These runs support one narrow statement: for the recorded candidate, model pairs, and synthetic scenario, the Kernel Host sent ordered conversation history to model B. They do not establish end-to-end task completion, general model quality, tool continuity, provider compatibility, privacy or telemetry behavior, UI correctness, Windows support, or AetherCore performance. The build and history tests cover only their named scopes, not the full application.

The run IDs, notebook names/versions, recorded dates, and manifest entry counts were taken from the private Kaggle interface and execution logs. The downloaded JSON files do not independently contain all of those fields. The four SHA-256 values above were recomputed from the downloaded artifacts. The association between each run and its candidate/manifest depends on the private notebook receipt and UI record; this page is a sanitized metadata summary, not a public rerun package.
