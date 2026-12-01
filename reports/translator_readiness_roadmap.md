# Era Zero Translator Readiness Roadmap

**Current status — December 1:** the full translator remains unfinished. The [active plan](../docs/full-translator-next-steps.md), [temporal release evidence](reduced_temporal_2026_12_01.md) and [unchanged-intention diagnostic](goal_followup_2026_12_01_temporal.md) supersede the historical core-release summary below. The active priorities are reusable verbs/adjectives and whole-sentence usability. Current inventory is 324 roots, 126 compounds and 614 indexed senses. The diagnostic verifies 31 intended meanings, three appropriately unresolved cases and 24 unsupported meanings in 58 authored cases; it is not representative English accuracy. General recorded-audio recovery remains deferred.

## Historical core-release answer

Era Zero now has a validated conservative general-English candidate translator over its canonical semantic inventory. It is suitable for ranked sense analysis and explicit-resolution translation; it does not claim exhaustive English coverage or permission to guess.

- 324 meanings are canonical;
- 0 meanings remain provisional in 0 nine-root chunks;
- all atomic semantic packets are complete;
- 28 compounds, 436 indexed English senses, and 352 formal derivations are canonical;
- Semantic IR, deterministic rendering/decoding, controlled English, and general-English candidate analysis are executable and validated;
- 11 vocabulary gaps and every material ambiguity remain explicit.

## Historical core gate status

| Order | Gate | State |
|---:|---|---|
| 1 | Atomic semantic freeze | Complete |
| 2 | Compound and coverage, Gates 4A–4E | Complete |
| 3 | Semantic IR and executable grammar | Complete |
| 4 | Deterministic renderer and inverse decoder | Complete |
| 5 | Controlled-English compiler | Complete |
| 6 | General-English candidate translator | Complete — canonical 1.0.0 |
| 7 | Glyph and audio outputs | Complete — SVG and MIDI canonical 1.0.0 |

## Historical candidate-translator behavior

The general-English interface ranks all indexed senses deterministically and exposes its scoring evidence. A unique exact reading still requires an explicit runtime state. Polysemy, close scores, open compound slots, grammar or Semantic-IR routes, missing roles, and gaps cause clarification rather than first-match selection. Explicit resolution passes through the controlled grammar, canonical Semantic IR, EZF-1 renderer, and inverse decoder.

## What the earlier completion statement covered

The original release recorded “All planned translator-readiness gates are complete” for its bounded candidate/controlled pipeline. That statement does not establish full ordinary-language coverage, complete sentence grammar or audio-only recovery. The old counts above are a historical snapshot. The current sentence flow preserves supported participants, relationships and scopes, asks about genuine ambiguities, and leaves missing vocabulary or grammar explicit. Continue the dependency-ordered work in the active plan; passing implementation checks is evidence for the tested scope, not completion of the larger goal.

## Regression command

Run `ruby tools/regress_current_state.rb` from the project root. A release is acceptable only when the complete atomic, compound, sense, coverage, etymology, IR, renderer, controlled-English, general-English, and family soundness suite passes.

## Gate 4C completion — 2026-10-09

This dated milestone recorded a core sense index with **460 senses** across **443 English lemmas**, with Gate 4D and implementation authorization then pending. It preserves the historical sequence; it does not describe the current inventory or restrict the user's later authorized implementation.
