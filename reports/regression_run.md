# Era Zero Complete Regression Run

Status: **FAIL**

Run this complete regression from the project root with:

```text
ruby tools/regress_current_state.rb
```

The command refreshes the current gap inventory, validates every active semantic authority layer, applies the reusable packet contract to the latest completed review packet (`ORI:200–222`), validates Gate 4A typed compounds, the Gate 4B canonical dictionary, and the Gate 4C English sense index, and runs full-family soundness audits for all complete canonical Creation, Data, Logic, Connection, Structure, Warning, Repair, and Origin families.

## PASS — refresh current gap inventory

```text
Gap reports regenerated: 324 canonical, 0 provisional, 0 chunks
Next packet: none — atomic semantic review complete
```

## PASS — validate current authority and translator boundary

```text
Checks passed: 29
Checks failed: 0
Canonical: 324; provisional: 0
Effective promotions: 288; generated-form assertions: 2592
Translator checks passed: 8; failed: 0
```

## PASS — validate latest semantic packet with reusable contract

```text
ORI:200–222: PASS
Mode: canonical; checks passed: 18; checks failed: 0
Candidates: 45; score assertions: 360; stress tests: 115
```

## PASS — validate Gate 4A typed compound architecture

```text
Gate 4A validation: PASS
Checks passed: 21; checks failed: 0
Valid cases: 12; invalid cases: 23; dictionary entries: 0
```

## PASS — validate Gate 4B high-frequency compound dictionary

```text
Gate 4B validation: PASS
Checks passed: 16; checks failed: 0; entries: 128
```

## PASS — validate Gate 4C English concept and sense index

```text
Gate 4C validation: PASS
Checks passed: 17; checks failed: 0; senses: 620; lemmas: 596
```

## PASS — validate Gate 4D coverage and ambiguity report

```text
Gate 4D validation: PASS
Checks passed: 11; checks failed: 0
```

## PASS — validate Gate 4E formal etymology table

```text
Gate 4E validation: PASS
Checks passed: 13; checks failed: 0
```

## PASS — validate semantic IR and executable grammar

```text
Semantic IR validation: PASS
Checks passed: 14; checks failed: 0; valid: 16; invalid: 13
```

## PASS — validate deterministic renderer and inverse decoder

```text
Renderer/decoder validation: PASS
Checks passed: 12; checks failed: 0
```

## PASS — validate controlled English compiler

```text
Controlled English validation: PASS
Checks passed: 13; checks failed: 0
```

## PASS — validate general-English candidate translator

```text
General English validation: PASS
Checks passed: 16; checks failed: 0
```

## PASS — validate glyph and MIDI presentation

```text
Glyph/audio validation: PASS
Checks passed: 10; checks failed: 0
```

## PASS — validate carrier-driven character visemes

```text
Viseme performance: PASS · 6285 variants · 121539 cues · 102186 assertions
```

## PASS — validate optional recognition audio checksums

```text
Recognition audio: PASS · 6285 variants · 37467 assertions
```

## PASS — validate recorded-waveform recognition checks against canonical form

```text
Recognition waveform: PASS · 108 performances · 327 assertions
```

## PASS — validate recognition controls, meaning-rich dictionary, and concept intake UI

```text
Recognition/dictionary UI: PASS · 6 intake probes
```

## PASS — validate persistent DBA concept review queue and noncanonical surface approvals

```text
Concept queue: PASS · 21 assertions
```

## PASS — validate selectable audio voice envelopes

```text
Audio voice envelopes: PASS · 5 voices · release tails and softened stops checked
```

## PASS — validate two-being conversation and MP3

```text
Conversation validation: PASS · 14 passed · 0 failed · 6 turns
```

## PASS — validate keyed lore conversation performances

```text
Lore conversation validation: PASS · 66 passed · 0 failed · 5 presets · 22 turns
```

## FAIL — audit game and story English translation profile

```text
Game/story translation audit: FAIL
Checks passed: 85; failed: 1; phrases: 69
```

```text
FAIL: phrase: I am angry. — anger_affect; i:participant_reference, am:function_word, angry:canonical
```

## FAIL — audit ordinary-language, game, and lore phrase coverage

```text
Ordinary-language corpus: FAIL · 144 phrases · 1 failures
```

```text
game_story: I am angry. — angry must be documented_gap; got canonical
```

## PASS — validate complete plain-English discovery and matching layer

```text
Plain-English matching: PASS (452/452 labels; 452 complete mappings)
```

## PASS — validate lexical/POS audit and DBA concept-intake workflow

```text
Lexical/concept intake: PASS · 7 checks
```

## PASS — validate translator workbench product application

```text
Product application audit: PASS
Checks passed: 16; checks failed: 0
```

## PASS — validate translator workbench frontend syntax

```text
Product frontend syntax: PASS (local source, browser release, viseme compiler)
```

## PASS — validate translator workbench over real localhost HTTP

```text
Product HTTP smoke: PASS (v1.15.0 recognition performance decoding, meaning-rich dictionary, persistent concept review, complete plain-English matching, conversations, selectable voices, layered character rig, health, analyze, exact round trip)
```

## PASS — validate the complete REP:000–222 family

```text
REP:000–222 soundness: PASS
Mode: canonical; checks passed: 24; checks failed: 0
```

## PASS — validate the complete LOG:000–222 family

```text
LOG:000–222 soundness: PASS
Mode: canonical; checks passed: 24; checks failed: 0
```

## PASS — validate the complete DAT:000–222 family

```text
DAT:000–222 soundness: PASS
Mode: canonical; checks passed: 24; checks failed: 0
```

## PASS — validate the complete CRE:000–222 family

```text
CRE:000–222 soundness: PASS
Mode: canonical; checks passed: 24; checks failed: 0
```

## PASS — validate the complete ORI:000–222 family

```text
ORI:000–222 soundness: PASS
Mode: canonical; checks passed: 22; checks failed: 0
```

## PASS — validate the complete CON:000–222 family

```text
CON:000–222 soundness: PASS
Mode: canonical; checks passed: 16; checks failed: 0
```

## PASS — validate the complete STR:000–222 family

```text
STR:000–222 soundness: PASS
Mode: canonical; checks passed: 24; checks failed: 0
```

## PASS — validate the complete WRN:000–222 family

```text
WRN:000–222 soundness: PASS
Mode: canonical; checks passed: 24; checks failed: 0
```

## Regression coverage

- all active canonical titles and invariant definitions;
- all 30 effective approval migrations and 288 selective promotions;
- all 324 deterministic records and 2,592 generated-form assertions;
- immutable 36-root source-canonical fingerprint and replication;
- live 324/0 authority counts across lexicons and specifications;
- exact provisional complement and current 0-chunk gap inventory;
- withdrawn Gate 3 isolation;
- prohibited dependencies and translator gate boundaries;
- the latest detailed semantic packet's candidates, scores, definitions, boundaries, collisions, examples, and stress tests.
- Gate 4A single-head graph structure, node and edge typing, semantic roles, scope, runtime separation, serialization, versioning, 12 valid cases, 23 invalid diagnostics, and zero dictionary entries.
- Gate 4B content-derived compound identities, graph connectivity, canonical-atom references, semantic records, three-direction scored review, atom-collision discipline, gap honesty, IR deferrals, authority integration, and atomic immutability.
- Gate 4C exact atom and compound label coverage, typed sense routes, explicit polysemy, gap/grammar/IR routing, controlled-input boundaries, index integrity, authority integration, and atomic/compound immutability.
- Gate 4D route partitioning, coverage arithmetic, family and compound coverage, high-frequency benchmarks, explicit gap and ambiguity registers, no-first-match policy, source fingerprinting, and translator boundary.
- Gate 4E complete atomic and compound derivation coverage, exact generated forms and invariant semantics, source/review provenance, compound graph and digest identity, English-label independence, and no-fictional-ancestry policy.
- semantic IR graph typing, lexical occurrence authority, runtime/polarity/modality/time separation, roles, scope, quantity, measurement, transitions, coordination, seriality, parallelism, repetition, recursion, coreference, errors, canonical identity, and later-gate isolation.
- deterministic atom and compound rendering, required compound-slot bindings, generated forms, note paths, runtime endings, role registers, speech-act and secondary contours, structural timing, literal glosses, exact inverse decoding, corruption rejection, and transposition-invariant identity.
- controlled-English grammar restriction, unique canonical sense mapping, explicit roles and scope, open compound-slot enforcement, structured unsupported-input errors, golden translations, all 352 lexical routes, and full compiler-to-renderer-to-decoder round trips.
- general-English deterministic ranking, exact-lemma recall across all 436 indexed senses, evidence and confidence, runtime alternatives, material ambiguity, structural and grammar routing, explicit gaps, role clarification, conservative auto-resolution, and selected-sense round trips.
- validated EZF-1 to accessible SVG and Standard MIDI, deterministic byte output, three-anchor transposition behavior, all 972 atom/runtime presentations, invalid-input rejection, example artifacts, and semantic-identity preservation.
- carrier-driven character visemes across all 324 atoms and all 5,265 hosted formal variants, with independent base-head, happy/sad/angry eye, and timed mouth-sound layers; complete syllable coverage; note preservation; cue timing; grammatical-tone sustain; and transposition invariance.
- selectable synthesized audio voices with unchanged canonical fundamentals, bounded release tails, smooth interruption fades, and concept-boundary continuity.
- game/story English routing across care, need, nourishment, rest, health, discovery, participant references, labeled nouns, disclosed generalizations, explicit semantic gaps, and rejection of phonemic fallback for unknown verbs and descriptors.
- local translator API and responsive workbench, reviewed-sense evaluation corpus, conservative clarification journeys, API error paths, EZB-1 import/export integrity, SVG/MIDI download, accessibility markers, and canonical semantic immutability.
- full-family locus/process/affordance-relation separation, triplet coherence, runtime-state tailoring, collision routing, and rerun safety for `CON:000–222`.
- constituent-position/interface/composite-arrangement entities; reconfiguration/incorporation/integration processes; matching reconfigurability/incorporability/integrability affordances; triplet coherence; lexical/runtime separation; collision routing; layer non-entailment; and rerun safety for `STR:000–222`.
- intrinsic-fault/external-hazard/distributed-fault entity separation, persistence/manifestation/dormancy coherence, lexical/runtime separation, collision routing, and rerun safety for `WRN:000–022`.
- internal/target/shared restoration-condition entities; inward/target/systemic restorative processes; matching recoverability/applicability/pathway affordances; triplet coherence; lexical/runtime separation; collision routing; layer non-entailment; and rerun safety for `REP:000–222`.
- internal formal criteria, target-directed formal constraints, and shared formal regimes; persistent/operative/dormant coherence; lexical/runtime separation; collision routing; and rerun safety for `LOG:000–022`.
- internal generative patterns, generated artifacts, and shared generative repertoires as entities; internal pattern formation, outward artifact generation, and systemic co-generation as productive processes; internal pattern-forming capacities, source-artifact generative relations, and systemic co-generative capacities as affordances; triplet coherence; lexical/runtime separation; collision routing; layer non-entailment; and rerun safety for `CRE:000–222`.
- source-ground, distinct-existence, and shared-world conditions; persistent/occurrent-or-operative/latent coherence; separation from cause, time, truth, observation, substrate, and modality; lexical/runtime separation; collision routing; and rerun safety for `ORI:000–022`.
- source-ground establishment, distinct actualization, and shared-world transition processes; completed/active/nonactualized coherence; condition/process separation; nonactualization neutrality; collision routing; and rerun safety for `ORI:100–122`.
- source-grounding capacity, target-ground dependence, and shared-world constraint relations; persistent/operative/latent coherence; three-layer separation; latency neutrality; collision routing; and rerun safety for `ORI:200–222`.
