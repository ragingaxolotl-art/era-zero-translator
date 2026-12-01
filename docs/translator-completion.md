# Translator completion work

**Current status, December 1:** the full translator remains unfinished. The [ordered next steps](full-translator-next-steps.md), [temporal sentence evidence](../reports/reduced_temporal_2026_12_01.md) and [unchanged-intention replay](../reports/goal_followup_2026_12_01_temporal.md) supersede older status summaries while preserving the history below. The replay verifies 31 intended whole meanings, three appropriately unresolved cases and 24 unsupported meanings. The first two selected priorities remain open. Audit completion is not translator completion.

Baseline: `e8a42f842aeb789b3696936a59a2699d328687ab`, October 28, 2026.
The delivered first-release scope, usage examples, browser verification and remaining limits are recorded in the [first-release guide](first-release-status.md). The implementation notes below retain the history of the work.

The goal is complete ordinary-language interpretation and meaning-preserving DBA
performance, keeping existing roots, sounds, names, and approved poetic meanings.
The [source audit](https://chatgpt.com/space/page_21c6ce0da1a88191abff53c0b13441f3)
is the starting evidence, not a completion certificate.

## Vocabulary first, grammar second, fresh stories last (November 14)

The [ordered follow-up](../reports/story_followup.md) adds six compounds and keeps all 324 roots. Noticing precedes visual spotting; a route precedes its passable and blocked states; both feed reopening. Sentence composition now binds paired adjectives to their noun and can carry a gender-neutral program participant into the next action. A past reopening and a merely passable route sound different in both melody and compact chords.

Of 17 fresh manuscript inputs with [intentions sealed before playback](../tests/story_followup_intentions.json), three preserved their meaning directly, four after clarification, seven had no whole score and three changed the meaning. The most urgent next work is to prevent confident errors about participants and quantities. See the [individual source lines, decoded results and next steps](../reports/story_followup.md). The earlier 29 and the 250 retained implementation checks are separate evidence.

## User-approved first release scope

The user explicitly approved a shorter text → meaning → music release with a
compound builder. Prioritize supported sentence grammar, user-created reusable
compounds (including compounds of compounds), playback and export. Preserve all
324 roots, approved meanings, noun/name sound labels, lexical/runtime 0/1/2 and
existing work. Clarify ambiguity and disclose unsupported constructions.

Defer recorded-audio recovery and physical microphone tests, exhaustive source
history reconciliation, duplicate implementation expansion and exhaustive English
vocabulary coverage. These remain preserved future work, not first-release gates.
The historical full objective below is not evidence that these deferred items
must precede the user-approved first release. The 3–5 working-day estimate is
provisional and has not been validated by a complete implementation inventory.

### Compound-builder delivery

The browser now has a separate registry for user definitions. Search existing meanings, choose ordered components and a semantic head, connect roles, then reuse the saved word in a sentence or another compound. The builder and the composer share the same nested bindings. The canonical dictionary and its musical definitions remain the source for each approved component. The [first-release guide](first-release-status.md) records live browser examples and automated export/import coverage.

## Blind recorded-audio requirement

The user requires audio-only recovery of the intended meaning, including physical
speaker-to-microphone recordings. MIDI inverses and score-aware waveform checks
are insufficient. The [audio transport evaluation](../reviews/recorded_audio_transport.md)
adds this requirement to the existing meaning/music gate without replacing the
vocabulary or grammar work. Its experimental WAV-only decoder reuses current
semantic inverses and tests audible calibration, articulation boundaries and an
error-detection trailer. Physical recording validation and broad predicate
coverage remain open. Chords and additional participant motifs are deferred
until evidence shows a benefit.

## Desired custody-delivery extension

The existing carrying-plus-custody-transfer compound can now be explicitly
selected inside a desire proposition through `desiredDelivery`. The shared
strict delivery reader supports nested foundation music without promoting the
desired event to an assertion. Targeted evidence covers 18 independent runtime
and negation combinations with Ruby parity, nine viewpoint selections, and a
blind synthetic WAV recovery in the object-desire acoustic suite. Existing
standalone delivery tests still pass. No roots or musical conventions changed.

The object-desire clarification interface now exposes explicit custody-delivery
and (when needed) viewpoint selections for carrying-to outcomes. Editing the
outcome clears both choices; pending results are discarded when a selection
changes. Handler tests check complete nested MIDI recovery and draft bundle
verification. This is not live-browser verification. Ordinary affirmative and negated delivery statements now reuse this compound
only after explicit custody-delivery selection. Twelve wording contrasts cover
present, past and progressive forms across runtime 0/1/2. The UI test uses
`delivers`; the blind audio test uses `did not deliver`. Unselected delivery,
spatial-only interpretation, speech delivery and result delivery are not silently
coerced. Other delivery senses, open-ended questions and plural-group references remain
unfinished. Yes/no delivery questions now reuse the same explicit interpretation,
including present/past auxiliaries, progressives and negative contractions.
Eighteen question/runtime contrasts and four explicitly bound singular-they/them
cases preserve complete meanings and music. A separate blind synthetic WAV
probe recovers a past, negated, ongoing delivery question with distinct carrier
and recipient; the decoder receives no text or pronoun bindings. No physical
recording evidence is claimed. The outcome audit retains that failed ordinary wording and separately
reports the explicitly selected carrying-delivery form. Physical recordings and
the full completion gates remain outstanding.

## Current draft status

Draft bodily pain, pain-stimulus relations, intensity comparison and the original
painful-treatment preference now compose and recover meaning from MIDI and clean
synthetic WAVs. They reuse the existing felt-self dependency and reference sounds.
The preference preview requires explicit pain experiencer, actual/expected/
dispositional reading, shared context and comparison target. Independent Ruby
performances and simulated UI checks pass. See
`reviews/painful_treatment_dependencies.md`; canonical admission, broad modifier
coverage, live browser and physical recording evidence remain open.

Object-directed desire now requests an explicit desired outcome rather than
assuming drinking or ownership. Custody, carrying and custody acquisition can be
encoded inside intensional desire and recovered from clean synthetic audio, with
independent scope/runtime and explicit noun-reference identity preserved. The
preview rejects outcomes lacking a complete inverse. The eight-outcome audit still
finds composition gaps for drinking, ownership, availability, the tested delivery
wording and making. See `reports/object_desire_outcome_coverage.json`.

The original 20 desire/preference acceptance cases now have 9 candidate semantic
checks passing, 2 passing with explicit context, and 9 still uncomposed. These are
authored cases, not held-out coverage or vocabulary approval. See
`reports/foundation_requirements_audit.json`.

The latest consolidated run at `a5a5758` passed **240/240 non-acoustic checks**
(2026-11-05 02:41:39–02:47:55 UTC), starting from a clean worktree. It includes
local authoring/storage, canonical dependency reuse, saved-word English routing,
participant controls, MIDI and numeric-name preservation. See
`reports/translator_completion_regression.json`. These are implementation checks,
not a claim of unrestricted English coverage or browser/listening validation.
Recording-to-meaning testing remains deferred under the approved first-release cuts.

The earlier `16b4b13` run recorded 234/235 checks passing, including synthetic audio;
its custody-transfer expectation was corrected and subsequently passed. That
original report is archived as `reports/translator_regression_16b4b13.json`, with
its targeted correction in `reports/custody_transfer_regression_followup.json`.
Physical recordings tested remain **0**; none were attempted in the latest run.

Modified heavy/light preference alternatives now have an explicit API reading
choice, 18 MIDI/Ruby contrasts, and two blind synthetic WAV question recoveries.
Noun labels remain separate from property meanings; audible instance tags keep
the alternatives distinct. UI reading selection and complete draft export now pass handler tests; physical
recordings and live browser QA remain open. See `reviews/nominal_modifier_extension.md`.

The noun-modifier dependency audit now has executable composition probes and an
ordered extension plan in `reviews/nominal_modifier_extension.md`. Existing
numeric mass restrictions are preserved; contextual heavy/light noun restrictions
now pass 12 full carrying-sentence MIDI/Ruby contrasts. Other noun modifiers, modified
preference alternatives and painful/more-painful treatment semantics remain
unfinished. See `tests/contextual_nominal_mass_test.mjs`; this bounded extension does not
establish generic modifier coverage. Two clean synthetic WAVs now pass shared
audio-only decoding; physical recordings remain untested. The standalone
adjective-choice, viewpoint, per-clause and explicit-pronoun handlers expose the
contextual noun option. Targeted handler tests include singular they, independent
clause standards and stale standard-mode results. Live browser validation remains
open.

Mixed cognitive conjunction now composes complete curiosity, understanding,
route-learning and comprehension-acquisition clauses while preserving each
member's scope, participants and runtime. Forty-eight authored pair/runtime
combinations pass independent member-meaning recovery. See
`reviews/cognitive_conjunction.md`; the UI now supports per-clause reading and
pronoun choices with complete playback/MIDI/meaning exports and stale-output
protection. Independent Ruby validation/regeneration now matches 50 conjunction cases. Live
layout/listening and broader coordination remain open. Explicit “It is not true
that A and B” now preserves outer negation separately from member negation, with
nine truth-contrast/MIDI/Ruby cases and scoped UI exports. Joint possibility,
not-possible and possible-not now have nine additional finite-world/MIDI/Ruby
contrasts and ordered-scope UI exports; they do not assert the members as actual.
Whole-message questions now preserve that content/scope under a question contour,
with 15 Ruby/MIDI assertion contrasts and nonasserting UI exports. The 187-check consolidated report below
predates this addition; targeted evidence does not supersede its revision scope.

The contextual inquiry prerequisite for curiosity now preserves a topic without
inventing a particular question or answer. Its 21 meaning/MIDI cases distinguish
inquiry content from a bare topic across reference modes and transpositions. See
`reviews/contextual_inquiry.md`. A subsequent draft now composes epistemic “curious about” sentences through the
unchanged desire foundation and an explicit interest/outcome convention. Twenty-
seven meaning/MIDI cases pass; see `reviews/curiosity.md`. The main UI now supports explicit draft preview, pronoun choices and full
MIDI/meaning exports with stale-output protection. Independent Ruby validation/regeneration now matches all 27 curiosity and 21
standalone inquiry cases. Live layout/listening, broader grammar and canonical
admission remain open.

The full translator goal remains **incomplete**. There are 324 preserved roots,
63 approved compounds and 471 canonical senses. Desire/preference and polar-answer
knowledge foundations remain opt-in candidate vocabulary and are excluded from
those canonical counts. The consolidated regression at `1912afd` passed **187/187**
checks, including the opt-in blind synthetic-audio suites; see `reports/translator_completion_regression.json`. Earlier failures and
repairs remain documented in the historical work log and Git history. This clean
run began from a clean checkout and records its exact revision and timestamps.
It is implementation evidence, not proof of complete ordinary-English coverage
or physical speaker-to-microphone recovery.

The dictionary MIDI audit retains all 1,146 prior performance records exactly and
adds 15 records for the five spatial/entry compounds across runtime 0/1/2. See
`reports/entry_dictionary_music_preservation.json` for its bounded scope. It does
not establish arbitrary-sentence decoding or perceptual equivalence. At the last
check, local browser use was disabled in Work settings; live layout, interaction
and listening validation remain unperformed.

The [cognitive foundation review](../reviews/cognitive_foundations.md)
records the missing content/result-state contracts for learning, understanding
and curiosity, with ten authored contrast requirements. It changes the next
implementation dependency order but adds no supported cognitive phrases. An
opt-in polar-content document now preserves complete propositions without asserting
either answer; its 12 composition checks are included in this baseline.
Draft standalone musical framing now preserves the enclosed predicate token
tree in 12 independent decoding checks. Ruby now validates the entire embedded
proposition and produces byte-identical content MIDI for these cases. Integration
with cognitive predicates is in progress: a separate polar-answer knowledge
candidate now accepts typed question content with browser/Ruby binding and MIDI
parity. An explicit cognitive API opt-in now composes knows/whether sentences,
with 21 full browser/Ruby formal and MIDI comparisons. MIDI-only semantic
recovery now checks the holder, typed question, negation and runtime scopes for
these cases. Main draft-preview routing now includes the cognitive candidate
and explicit pronoun fields, with handler/export checks. Live UI validation and
broader inverse coverage remain unfinished. Desired knowledge now reuses the
existing desire and knowledge candidates with explicit subject binding; 15 cases
have full browser/Ruby parity and independent musical meaning recovery. Past
knowledge and separate outer/content calendar scopes now have 21 additional
meaning/music checks. A subsequent draft acquisition contract reuses ORI:110
and the exact knowledge result with explicit before/culmination binding; 27
partial-information contrasts pass. Draft acquisition music now preserves the
complete result binding in 18 MIDI-only decoding cases with independent event
and result runtime states. Ruby now validates the full result and produces
byte-identical acquisition MIDI. Draft English learned-whether now preserves
event scopes, questions and content timing in 18 musical meaning/parity cases.
A separate draft acquisition export API now regenerates music from meaning and
checks authority/provenance in nine cases. A dedicated acquisition draft card
now offers playback and complete MIDI/bundle downloads with stale-result guards.
Learning-pronoun fields now preserve explicit referents and invalidate stale
previews/downloads, with six exact meaning/music comparisons and handler checks.
Live UI/listening checks and broader learning senses remain open.

The [understanding draft](../reviews/understanding_content.md) now distinguishes
communicated-content, explanatory-reasons and perspective readings, with explicit
choices for bare person objects. It has 27 MIDI-only semantic checks and three
clean WAV-only meaning recoveries. Full Ruby sentence parity now passes 29 cases. A main-UI draft card now provides
reading choices, playback and MIDI/meaning exports with stale-output protection.
Past spoken-content selection now preserves “what Nora said” separately from
matrix scope, with nine Ruby/MIDI cases and one clean WAV recovery. Live UI/listening,
broader communication tense/channel grammar and physical-channel validation remain open.

A [comprehension acquisition draft](../reviews/understanding_acquisition.md) now
composes “came to understand” from ORI:110 and the existing understanding state.
Its 27 independent MIDI/Ruby cases preserve separate event/result runtime and
culmination-only result binding. The draft UI exports the complete event and one
clean WAV-only inverse passes. This does not complete broader learning senses.

Recent completed implementation work:

- Spatial interior, exterior and boundary contact are distinct; completed and
  ongoing entry reuse those meanings without conflating arrival, current location
  or successful culmination. May/may-not choices preserve permission, possibility
  and negation scope. Simple-present entry supports narrated, unfolding and habitual
  readings; modal ongoing entry retains an unasserted culmination. See
  [entry review](../reviews/spatial_entry_foundation.md).
- Bodily running includes directed and completed journeys, commands and viewpoint
  choices. Demonstrative noun references, physical brightness comparisons and
  combined pronoun/meaning choices preserve their musical contrasts.

- A [quantified-predicate semantic model](../reviews/quantified_predication.md) now
  distinguishes predicate negation from proposition negation and incomplete
  domains. Draft typed binding, unary English composition, browser/Ruby musical
  parity, independent unary sound recovery and an explicit UI preview are now
  implemented. Nested/compound coverage and canonical admission remain open.
  The current regression includes counted negative contractions and singular
  count-one noun labels.

- Swimming supports explicit simple-present viewpoint choices, explicit habits
  and mixed-clause composition. Across-region swimming preserves the region and
  swimmer without asserting completed crossing. See [swimming across](../reviews/swimming_across.md).
- Physical energization supports counted bearers. Explicit whole-proposition
  negation preserves its scope over counts; counted negative unary predicates
  now have an opt-in draft variable-binding construction. See [energized bearers](../reviews/energized_bearer.md).
- Negative auxiliary contractions preserve expanded meanings, including questions
  and conditional commands with local references. See [contractions](../reviews/negative_contractions.md).
- Candidate desire/preference now preserves question punctuation around runtime
  tags, rejects unresolved pronouns as name sounds, and offers explicit singular
  pronoun referent fields in its preview. See [foundation extension](../reviews/lexical_foundation_extension.md).
- Candidate “wants to swim” reuses the approved swimming compound with a bound
  or explicit swimmer and independent content/runtime scope. See [desired swimming](../reviews/desired_swimming.md).
- Historical preservation failures were reconciled against exact Git snapshots,
  retaining original definition fingerprints. See [reconciliation](../reviews/additive_vocabulary_pin_reconciliation.md).

The authored 40-phrase canonical-path diagnostic is 24 checked, 11 requiring
interpretation and 5 uncomposed. Opt-in candidate previews are tracked separately;
these figures do not estimate general English coverage. Completed swimming
crossings, broader learning/understanding/curiosity, comparative and quantified
grammar, source reconciliation, candidate admission, live use and listening
validation remain open. No original completion gate is closed by these checks.

## Connected-source revision checkpoint

The subsequent [complete visible revision inventory](../reviews/connected_revision_inventory.md)
fetched all 21 connector-visible revisions of the language document. Its report
separates 287 whitespace-normalized current definition matches, 28 apostrophe
matches, and nine MOV definitions approved by reference and exactly matched to the
repository packet/migration. No root meaning changed. This supersedes the five-
revision sampling limitation below, but does not recover the original conversation
ledger or establish exhaustive coverage of all Drive/ChatGPT storage.

A fresh connected Drive read exposed 21 visible revisions of the language document.
Revisions 1, 6, 34, 67 and 68 were fetched. Revision 68 is exactly revision 67 plus
1,970 UTF-16 code units of release notes. Its completeness claim concerns inventory
and phrase preservation, including phonemic labels for unfamiliar terms. Revision
67 explicitly disclaims exhaustive English coverage. This explains the historical
“complete” label without changing the user's broader completion requirement.

The early substantive revision 6 is a compiled Phase 1 reference, not the original
129-turn conversation ledger. The latest ChatGPT Pages search still returns the
existing audit at sequence 11; it does not enumerate all conversations. See
[revision evidence](../reports/source_revision_reconciliation.json). The source
gate remains open, and no external document was modified by this read-only audit.

## Historical coverage work log

The entries below record successive changes. Their inventory counts and stated
limitations describe their respective checkpoints; use the current summary above
and linked current reviews for present status.

[Ongoing swimming across a region](../reviews/swimming_across.md) now binds the
same swimmer through two nested references and a separate traversed-region slot.
Eighteen participant/state/scope contrasts preserve both roles and ongoing path
meaning in Ruby/MIDI and independent recovery. All prior 54 compounds and 462
senses remain exact; the inventory is now 55 compounds. “Is swimming across” does
not assert crossing completion. Bare “swims across” and completed “swam across”
remain unfinished, so the original simple-present audit case is still open.

[Bodily swimming](../reviews/swimming_foundation.md) now reuses a new body-local
locomotor-activity compound. “Eli is swimming” preserves the actor, water and
propulsion without asserting arrival, net ground-relative progress or absence of
assistance. Twenty-one sentence/state/scope cases pass Ruby/MIDI parity and
independent meaning recovery; prior 52 compounds and 460 senses remain exact.
The inventory is 324 roots and 54 compounds. Running, swimming paths and completed
crossing still need composition; the original across-river audit case stays open.

The [locomotion foundation review](../reviews/locomotion_foundations.md) now
separates body-local locomotor activity from environmental displacement, then
running/swimming manner, then path and completion. It rejects speed-only and
mandatory-flight running definitions and passive-water-transport substitutions.
The candidate graph and twelve acceptance obligations are recorded; no new
root or movement translation is claimed by this review.

[Dictionary discovery fidelity](../reviews/discovery_label_fidelity.md) now uses
reviewed atom titles and definitions instead of address-wide paraphrases that
overstated learning or planning. Exact reviewed labels outrank heuristic tense
guesses. All 376 current labels retrieve their intended targets; unsupported full
sentences remain unresolved. This repairs discovery rather than adding meanings.

[Unpleasant feeling and sadness](../reviews/sadness_foundation.md) now extend the
felt-condition dependency chain with two explicit conventional compounds. “Nora
is sad” preserves a sad mood rather than substituting negated happiness, harm or
runtime 0. The inventory is now 324 unchanged roots and 52 compounds. Targeted
tests pass 120 ordinary feeling cases and 27 controlled dependencies, with exact
preservation of the previous 50 definitions. Dictionary/index and generated Pages
checks pass; these are not live browser or listening validation. Browser access
was rechecked and remains disabled in Work settings.

The [surface-texture review](../reviews/surface_texture_foundation.md) rejects
substituting STR engagement loci, damage or attention for roughness. It specifies
surface texture, contextual rough/smooth judgments, then tactile experience and
noun modifiers in dependency order. An additive property/context profile needs
implementation; no root family, sound code, adjective alias or coverage pass is
added by this review.

The first texture implementation now appends contextual profile codes 6/7 for
rough/smooth, preserving codes 0–5 and all root sounds. Twelve typed-IR
norm/state/negation contrasts pass Ruby/browser MIDI parity and inverse recovery;
the existing 36 contextual adjective contrasts still pass. This establishes the
physical texture profile. The subsequent English/UI route now asks for the
physical surface-texture interpretation and uses a local context without numbers.
Single and multi-clause composition are supported; tactile and figurative readings,
texture measurements, noun modifiers and shared-standard comparisons remain open.
The targeted 48-adjective suite includes rough/smooth and checks Ruby/MIDI inverse
parity; the full 111-check baseline predates both texture additions.

The mixed texture/luminance UI test now executes the actual clause-selection
handler, verifies separate physical contexts, and rejects results after input or
panel replacement. Texture clauses no longer construct unused numerical or
temperature-scale controls. Existing multi-clause and 48-adjective targeted checks
pass. These handler tests are not live-browser layout or listening validation.

[Preference between propositions](../reviews/preference_propositions.md) now
connects explicit finite alternatives to the existing candidate preference roles.
Separate subjects, intensional status, nested compounds, inner/outer states,
negation and time survive MIDI recovery. Its targeted 27-state suite and original
requirement audit do not establish general comparative syntax or close a gate.

Re-execution of the original twenty desire/preference requirements finds eight
candidate semantic passes and twelve uncomposed sentences. The
[requirement-by-requirement report](../reports/foundation_requirements_audit.md)
checks original participant, ordering, kind, scope and runtime obligations against
MIDI-only recovery rather than treating parser acceptance as success. Object
desire, curiosity, temporary preference, preference outside present attention and
preference versus actual choice remain missing. The report does not approve the
candidate vocabulary or change the ordinary production coverage count.

The [desired-consciousness viewpoint review](../reviews/desired_consciousness.md)
confirms that the ordinary parser already distinguishes the speaker's LIF:001/002
from LIF:011/012 for others. Candidate desire now preserves those choices for
conscious/dormant content, including explicit “me” subjects, without shifting the
speaker or substituting runtime 2 for lexical dormancy. Its 72-contrast targeted
suite checks independent MIDI meaning recovery and Ruby/browser parity. Both this and the atomic-condition extension below are included in the fresh
111-check full regression at revision `9a6ae06`, with no failures, timeouts or reruns.

Latest targeted extension: [desired atomic conditions](../reviews/desired_atomic_conditions.md)
reuse WRN:001, REP:001 and MIN:201 inside candidate desire, preserving the bearer,
intensional content, negation and independent runtime states. The new 54-contrast
suite passes Ruby/browser rendering and MIDI-only meaning recovery; existing
subject-control and preference-inverse suites also pass. The fresh 111-check regression includes this extension and the subsequent
consciousness and proposition-preference work. No original completion gate is closed by this addition.

The [ordinary phrase audit](../reports/ordinary_phrase_coverage.md) currently has
24 checked compositions, nine uncomposed phrases, and seven phrases requiring an explicit interpretation or contextual standard out of 40 deliberately varied cases. This is an implementation-authored diagnostic set, not a blind evaluation
or a statistical measure of English coverage. Green regression suites do not
override these missing constructions. The corpus records the intended distinctions
even for cases that cannot yet be composed; future support must receive explicit
semantic expectations before it counts as checked.

The next broad usability priorities are ordinary noun phrases, questions and
commands, and time/discourse handling. Sensory dimensions, affect, bodily needs,
and movement manner still need foundation review before vocabulary expansion.
Both kinds of gap matter: adding roots alone cannot repair missing clause structure,
and expanding grammar cannot supply an absent sensory or desire distinction.
Exact mass, temperature and luminance measurements/comparisons now have bounded
implementations. Selected physical heavy/light, hot/cold and bright/dim readings
can use numeric thresholds or local contextual standards without numbers. They do not establish
general sensory adjective coverage.

## Original completion-gate reconciliation

The [root review provenance audit](../reports/root_review_provenance_audit.json)
now inventories all review-history citations in the current roots: 198 unique
cited paths across 288 roots, with 47 missing at their cited repository locations.
The other 36 roots have no such review-path field. These findings require external
source recovery, not an inference that approval never occurred. The
[MOV process reconciliation](../reviews/mov_process_source_reconciliation.md)
corrects stale examples using the existing applied approval migration, preserving
root meanings and both lexical and runtime 0/1/2 distinctions.

First reconciled with the source audit's seven original phases at draft `0f10d62`
on October 29, 2026 (Page sequence 5), preserving all 104 blocks and seven exit
requirements. That historical revision recorded the 80-check baseline and its
targeted follow-up. The November 4 draft adds the felt-condition dependency family, open definite noun labels, coordinated care, explicit disjunction, luminance and local contextual standards. Candidate desire/preference composition now preserves past time, nested content, controlled subjects and desired felt conditions, including compounds of compounds. Candidate meanings remain opt-in, and live listening/browser/deployment validation is unverified. The fresh full implementation regression at `9a6ae06` passes all 111 checks; general-English and product validation separately pass 16 each. These do not include resolution of the seven historical-packet audit failures. Current regression evidence is in `reports/translator_completion_regression.json`; it is an implementation report, not a gate-closure certificate. The ordinary diagnostic has 24 checked compositions out of 40; ten remain uncomposed and six require interpretation. None of these changes closes the gates below.

Seven Google revision snapshots were inspected, and all 47 missing review paths were searched in available non-shallow Git history without recovery. Fresh surviving-packet checks produce 24 passes and seven failures; duplicated candidates and review-coverage gaps remain visible. These reports are newly generated evidence, not replacements for historical approval artifacts. See `reports/drive_revision_recovery_2026_11_04.json` and `reports/missing_review_revalidation.json`.

| Original gate | Current evidence | Outstanding requirement; gate remains open |
|---|---|---|
| 1. One baseline and accurate status | Pinned baseline, local source manifest, editorial migration and source reconciliation records | Recover the full historical provenance ledger and reconcile external snapshots, with authority/conflicts recorded; do not claim every storage was audited |
| 2. Meaning survives rendering | Scoped grammar, participant frames, state contrasts, strict MIDI structure observer, bounded property inverses and destination-carrying, custody, acquisition, transfer and delivery semantic projections | General attachment and discourse recovery, parallel performance, and independent meaning recovery for the claimed supported scope |
| 3. Recursive compounds and reference binding | Versioned expansion, scoped slots, browser plans, nested carrying/support and participant constraints | Broader English compound discovery/reference forms and end-to-end semantic round trips; token recovery alone is insufficient |
| 4. Complete small vertical slice | The exact mandatory phrase composes after explicit spatial-destination, viewpoint and mass choices; nested same-event carrying, selected tense/negation/question variants and explicit custody-delivery interpretation | Broader delivery senses and participant frames, nested grammar, remaining original variants and independent meaning validation |
| 5. Coherent vocabulary batches | Reviewed bounded compounds and contrasts; preservation of existing roots and poetic love | Missing ordinary senses and all required frames, novel combinations, dictionary discovery and pronunciation evidence for each approved batch |
| 6. Sentence grammar and dialogue | Selected questions, commands, conditions, time, quantities and explicit interpretation choices | Relative clauses, broader pronouns/discourse, quantifier/modal scope and held-out construction tests with local/browser agreement |
| 7. Actual-use validation and release | Draft regression and diagnostic reports | All mandatory acceptance cases, an agreed held-out scope/target, listening/accessibility/browser checks and deployed-build verification; no release is authorized by this ledger |

The audit's proposed 95% held-out target remains a proposal, not a measured score.
Correctly reported gaps are successful diagnostics and unsuccessful translations.
Clarifications and exact translations must be reported separately.

### Preserve 0, 1, and 2 at both levels

Lexical trits in root addresses and runtime states are separate semantic layers.
Keep every root's address-specific definition; do not replace it with a generic
three-state gloss. Runtime 0, 1, and 2 retain their specified inactive/ended,
active/expressed, and dormant/pending distinctions and musical endings. Runtime
state is not a substitute for grammatical negation, tense, permission, fatigue,
or uncertainty. In particular, 2 does not make “tired” or “will” expressible.

Every new foundational compound needs positive and contrasting examples across
all three runtime states, including nested use and participant changes. Check
both lexical meaning and audible state preservation. Preserve existing melodies
and do not create new LIF/STR-like families merely to fill the address grid.

### Earlier candidate-foundation milestone

A [candidate additive foundation codec](../reviews/lexical_foundation_extension.md)
now tests a separate FND registry against the new-root-family alternative. Desire
and preference remain candidate definitions with opt-in English routes; neither
is approved production vocabulary. Seventy-two register/anchor/runtime cases match Ruby events
and recover from MIDI, and 972 existing root/state performances decode unchanged.
Draft records are rejected by default. Typed/intensional arguments, compound reuse,
full parser/renderer integration and pronunciation/listening remain admission gates.
This supplies an implementation experiment for the architectural decision below;
it does not change the 324 roots, 50 compounds or ordinary coverage counts.


The [desire/preference foundation review](../reviews/desire_preference_foundation.md)
checks the current 324-root/50-compound authority and separates desire, comparative
preference and curiosity. Twenty [semantic acceptance requirements](../tests/desire_preference_requirements.json)
record direction, alternatives, negative cases, dispositions, intensional content
and runtime independence. The refreshed executable audit verifies nine in candidate preview and leaves eleven uncomposed; none establishes canonical admission or held-out coverage.
The review rejects deriving preference from attention, pleasure, persistent mental
representation or redundant existence predicates. The existing minimum of two
expanded roots is an architectural constraint, not evidence for two entailed
components. Next compare a versioned minimal lexical-foundation extension with a
sparse new-root proposal; preserve all current identities and sounds and require
full semantic/type/rendering support. No new root, convention or preference alias
has been approved by this review. Grammar work can continue independently.


Explicit third-person pronoun resolution now supports otherwise complete single
clauses: “She cares for him” requests a referent for each occurrence rather than
inferring identity or gender from names. Supplied names, quoted names and definite
nouns become the actual graph participants and audible reference labels. The
original input and exact occurrence-to-referent choices remain in the result.
The 30-case pronoun suite checks role reversal, all runtime states, negation,
questions, past and modal scope against direct composition, Ruby rendering and
MIDI-only care decoding. It also checks noun references, compound experiencers,
missing/invalid bindings, caller snapshots and stale UI choices. This is explicit
resolution, not automatic discourse inference; plural/possessive pronouns, general
cross-clause resolution and combinations needing other interpretation choices
remain incomplete. The ordinary diagnostic now separates this clarification from
a completed translation: 24 checked, eleven uncomposed and five clarifications.


The [felt-condition review](../reviews/felt_conditions_foundation.md) introduces
seven dependency-ordered conventional compounds: consciously felt self-condition,
pleasant condition, happy mood, bodily need, hunger, thirst and fatigue. Ordinary
happy/hungry/thirsty/tired predications bind the experiencer through the reused
compound graph. The dictionary has 50 compounds and 458 indexed senses. All 324
roots and the prior 43 compound definitions are preserved exactly. These are new
explicit conventions under the user's completion instruction, not recovered
historical approvals or a claim that existing root adjacency entails each feeling.

The felt-condition suite checks 96 ordinary cases and 21 controlled cases, including
MIDI-only recovery of the bound experiencer, dependency convention, runtime and
scope. All 374 dictionary identities across 0/1/2 have distinct exact MIDI in the
dictionary audit. This is not a perceptual listening test.

Definite single-word nouns such as “the gyroscope” can now label references without
a finite noun dictionary. They do not acquire invented semantic definitions.
“Nora cares for Eli and Orin” binds both targets to one care relation. Its 23-case
suite checks care scopes, target music registers and previously unknown noun labels.
Known nonspatial arrival idioms are rejected rather than interpreted as displacement.
General noun phrases and arbitrary coordination remain unfinished.

Clause disjunction asks whether at least one alternative holds (including both),
or exactly one holds. The selected meaning has a distinct coordination sound;
there is no default. Eighteen sentence/state cases verify Ruby/browser parity,
quoted labels, local negation and mixed felt predicates. UI-handler checks reject
missing and stale choices. Modal attachment and mixed ungrouped conjunctions are
not guessed. This is programmatic handler validation, not live browser validation.

The next unresolved vocabulary includes sensory intensity/texture, preference,
curiosity, learning/understanding and movement manner. Pronouns and general nested
clauses also remain. The original completion gates remain open.

### Previous custody-transfer and delivery milestone

[Custody transfer](../reviews/custody_transfer_foundation.md) now links source loss
and recipient acquisition of the same object in one reallocation. The subsequent
[carrying-mediated delivery](../reviews/custody_delivery_foundation.md) reuses that
exact event and completed carrying arrival, with structural equalities for the
carrier/source, load/object and destination/recipient. No root or prior compound
meaning changes. The dictionary now has 43 compounds and 451 indexed senses.

“Pip carries the heavy box to Ada” supports an explicit choice between spatial-only
carrying and carrying that culminates in custody transfer. Viewpoint, mass standard,
negation, questions, commands and per-clause choices remain separate. Ongoing and
habitual scope do not assert a current completed delivery. Neither delivery nor
transfer asserts ownership, willingness or later persistence.

The two new suites each exercise 36 sentence/state cases and three independently
stated lexical-participant fixtures, with Ruby/browser agreement and MIDI-only
semantic projection. The delivery suite also checks the conditional command and
actual choice-handler behavior. Corrupted sounds with valid musical structure
cannot silently change the carrier, load or recipient. Dictionary-wide audits now
bind synthetic participants by scoped slot identity rather than conflating repeated
role names; all 367 dictionary identities across 0/1/2 have distinct exact MIDI.

The full regression now passes 88 checks. The ordinary 40-case diagnostic remains
19 checked, 18 uncomposed and three requiring interpretation; these new vertical
slice tests do not increase that score or close any original gate. Live browser
verification was attempted again November 4, but local browser use is disabled.
No visual, listening or deployment verification is claimed.

Next, complete the remaining original vertical-slice variants and general scoped
reference/grammar handling, then prioritize the missing ordinary bodily-need,
sensory, affective and movement-manner foundations. Plain controlled ROLE names
cannot distinguish the two nested custody holders. The local controlled compiler
now supports exact JSON-array SLOT paths and backward REF paths, preserving
independent holder identities and shared objects. Its 18 speech-act/event/state
cases and 12 rejection cases complement the exhaustive controlled-label audit.
General nested English grammar and browser controlled-text parity remain gaps. Broader delivery senses must
not be silently reduced to this carrying-and-custody-transfer sense.

### Earlier dependency milestones

[Completed custody acquisition](../reviews/custody_acquisition_foundation.md)
now reuses custody version 1.0.0 under an explicit relation-actualization convention.
“Ada acquired physical custody of the box” preserves a lack-to-control transition
without claiming object creation, movement, ownership or a previous custodian.
Past assertions, negation, questions, commands and selected mass restrictions have
36 Ruby/browser formal and MIDI comparisons, plus three controlled cases with
independent participant states. Its bounded MIDI inverse recovers that event from
performed sound structure. Source-holder transfer and carrying-mediated delivery are now implemented in the subsequent milestone above.


The [custody MIDI inverse](../reviews/custody_musical_inverse.md) now recovers the
bounded custody meaning, holder/object, ordered scope, selected mass restrictions
and independent runtime states from MIDI and root sounds alone. Thirty-six
sentence/state cases and nine controlled performances check the semantic result;
balanced wrong conventions, roles and roots are rejected. The shared strict grammar
reader preserves the carrying inverse. General nested/discourse meaning recovery
remain open; the subsequent milestone adds bounded custody transfer.

[Practical physical custody](../reviews/physical_custody_foundation.md) now has an
explicit conventional compound and the sentence construction “Ada has physical
custody of the box.” It preserves a distinct holder/object relation, qualified
material target, independent runtime states, negation, questions and selected
clause scopes. Custody is established practical control, not ownership, mere
support or arrival. Controlled intermediaries and nonexclusive control are
permitted; legal custody and abstract possession are separate meanings. The subsequent transfer and delivery conventions now bind the same object across
these states under one event. This addition does not close gate 4.


The [MAT capacity/coupling reconciliation](../reviews/mat_capacity_source_reconciliation.md)
corrects nine examples retained from broader proposals. MAT:210's old ownership
example contradicted its approved physical-coupling invariant. All definitions,
root sounds and lexical/runtime states are preserved; custody still requires an
explicit foundation and cannot be inferred from physical influence or a CON
cross-reference.


[Per-clause interpretation choices](../reviews/clause_interpretations.md) now
compose existing sequences, conjunctions and conditions with different viewpoints,
spatial readings, adjective standards and future readings. The browser keeps the
choices visibly attached to each clause. “If the box is heavy, carry it to Ada”
uses the existing bounded local-reference rule. Fifteen group/runtime cases match
Ruby formal and MIDI, with missing-choice and stale-form checks. General nested
grammar, discourse and independent multi-clause meaning recovery remain open.

[Spatial destination commands](../reviews/destination_carrying_commands.md) now
reuse the completed carrying event type under a command contour. “Carry the heavy
box to Ada” requires spatial and mass choices but no present-tense viewpoint
selection. Eighteen state/negation/property/participant cases have Ruby/browser
formal/MIDI parity and independent MIDI semantic projection. Commands do not
assert actual arrival; broader clause grammar and receipt/delivery remain open.

The [destination-carrying MIDI inverse](../reviews/carrying_musical_inverse.md)
now recovers the bounded event type, ordered scope, carrier/load/destination,
nominal mass restriction and independent runtime states from performed MIDI.
It rejects inconsistent nested references and semantically wrong but balanced
frames. It does not recover arbitrary sentence IR, English spelling, external
object identity or general audio; gates 2, 3, 4 and 7 remain open.

The [destination carrying implementation](../reviews/destination_carrying.md) now
composes the exact phrase “Pip carries the heavy box to Ada” for an explicitly
selected spatial reading, viewpoint and mass standard. Versioned compounds add
same-event approach and completed arrival in dependency order, preserving the
same load and destination. Ongoing reading does not assert arrival; habitual
reading scopes the completed event type without asserting one current occurrence.
The 45 sentence/state cases include properties, role reversal, past, negation and
questions, with Ruby/browser formal and MIDI parity. Six controlled-syntax cases
exercise shared roles through nested identity constraints.

The later custody-delivery milestone adds one explicit recipient reading. Broader participant forms, general nested
grammar beyond the implemented per-clause choices, and the original acceptance variants
remain open. Clarification alone is not an exact translation, and this milestone
does not establish general independent semantic recovery or close gate 4.

The [arrival foundation](../reviews/arrival_foundation.md),
[viewpoint selection](../reviews/carrying_viewpoint_choice.md),
[aspect implementation](../reviews/carrying_aspect.md) and
[nominal mass restrictions](../reviews/nominal_mass_properties.md) remain the
reused dependencies. Existing “toward” phrases and all prior compound meanings
retain their identities; the new “to” conventions are additive.

Finish the mandatory carrying/property vertical slice before counting further
vocabulary growth as completion: reuse the reviewed carrying and mass foundations,
extend the implemented noun-phrase restriction to the remaining required frames,
and resolve the distinction between motion toward a place and delivery to a person.
Extend the original phrase tests with unseen participant/property/tense variants
and broader recipient/delivery readings.
Do not silently treat “toward Ada” as equivalent to “to Ada”.

Alongside this milestone, review sensory, bodily-need and affect foundations by
explicit definitions and counterexamples before proposing new primitives. The
original acceptance suite remains required: swimming and curiosity; hunger,
thirst and fatigue; directed helping; opening doors versus files; repair phase,
tense, ability and obligation; quantifier scope; audible negation, repetition and
simultaneity; shared participants and relative clauses; nested compound/version
failures; poetic love versus preference; and the two demanding lore phrases.

## Dependency order

Choose foundations by semantic usefulness and actual dependencies. Creation date,
English spelling, and the first plausible synonym must not determine meaning.
Reuse an existing term only when its invariant and exclusions match. Distinguish
lexical dependency order from the separately specified performance order.

1. Reuse the canonical 324 roots and currently approved compounds with their exact meanings.
2. Establish referents, participant roles, scope, and recursive compound resolution.
3. Add high-confidence process variants of existing domain-specific compounds.
4. Establish missing property scales, manner distinctions, and sensory/affective
   meanings before compounds that depend on those distinctions.
5. Build everyday and specialized vocabulary from these reviewed foundations.

Do not rewrite established compounds merely to make them reference newer entries.
Such refactoring changes identity and must use a versioned migration. New entries
can reuse an exact version of an older entry. No mutable reference to “latest.”

## Meaning-gap register

This is the initial audit register, retained as historical rationale. It is not a
current feature-status table; see Current draft status and the implementation
records below for work completed since this audit.

This is a review queue, not approved new vocabulary. Root IDs below identify
candidate ingredients; they are not assertions that the whole English sense is
already expressible.

| Foundation | Existing evidence | Next route and constraint | Later dependents |
|---|---|---|---|
| Participant identity | Noun/name sound labels; compound slots and IR roles | Grammar/implementation: bind the same referent consistently; preserve actor versus target | Every action sentence, possession, pronouns |
| Movement with source and destination | MOV:101, MOV:111, MOV:121 | Reuse the appropriate process with explicit roles; do not equate movement with carrying | Carry, bring, take, return |
| Material restoration in progress | REP:111 and MAT:111; existing physical repair uses completed roots | Review an active-process compound; retain the completed entry unchanged | Repairing a tool, healing a body, restoring a structure |
| Internal data restoration in progress | REP:101 and DAT:101; existing data repair is completed | Review active data-restoration compound | Recovering damaged data |
| Internal structural restoration in progress | REP:101 and STR:101; existing structural repair is completed | Review active structural-restoration compound | Rebuilding, reorganizing damaged structures |
| Directed information transfer | DAT:111; existing message datum and addressed message | Reuse process with source, recipient and content roles; distinguish communication CON:101 from arbitrary copying | Send a message, transmit a file |
| Artifact generation | CRE:111; material artifact, composite artifact, machine | Reuse generation with result reference; do not assume every machine is a material artifact | Make, build, assemble |
| Attention and learning | MIN:211 and MIN:111 | Reuse exact senses; attention is not curiosity, and model revision is not necessarily learning a truth | Study, investigate, teach |
| Dependence and need | ORI:210/211 | Conditional dependence alone lacks desire, felt deficit and resource kind; review those separately | Hungry, thirsty, tired, require |
| Physical quantities and comparison | Exact mass/temperature units and comparisons; explicit user-selected hot/cold and heavy/light standards | Extend noun-phrase properties and review further dimensions; no hot=active shortcut or universal adjective threshold | Attributive heavy/light, fast/slow, large/small |
| Sensory modalities | MIN representations do not distinguish sight, hearing, touch, taste or smell | Unresolved semantic foundation; evaluate conventional definitions or architecture extension | See/hear, bright/dark, loud/quiet, rough/smooth |
| Affect and preference | LIF:211 care; approved love; MIN attention | No generic happiness, liking or curiosity follows from these alone | Happy/sad, enjoy, prefer, curious |
| Locomotion manner | MOV movement and MAT physical body | Missing manner distinctions; explicit environment labels alone do not distinguish swimming from being carried in water | Walk, run, swim, jump |
| Access and containment | STR boundary engagement and part–whole arrangement | Engaged is not closed; unengaged is not open. Review traversability, containment, access and permission separately | Open/close a door, open a file, enter/leave |
| Consent and obligation | LOG formal admissibility; CON expression | Formal admissibility is not personal consent or obligation. Needs explicit normative and intentional distinctions | Agree, refuse, promise, must, may |

## Do we need more families?

See [the foundation gap review](../reviews/foundation_gap_review.md) for specific
root definitions, counterexamples, and the dependency order required before broad
vocabulary expansion. That review proposes no canonical new family or meaning.

Not established. The root inventory is complete relative to its 12-by-27 address
scheme, not proven complete relative to everyday meanings. Generic operators over
generic roots cannot by themselves identify an unrepresented sensory quality or
particular movement manner. A noun sound label can identify water; it does not
automatically supply the semantics of drinking or thirst.

For each gap, first attempt an explicit compositional definition and contrasting
examples. If that fails, distinguish a conventional compound whose additional
meaning is explicitly documented from a new primitive. Repeated independent gaps
in one domain can justify proposing a family. Do not mint 27 entries simply to
fill a grid, or silently broaden existing roots. Any family proposal must document
its distinctions, boundaries with current families, sound encoding, migration and
minimal-pair tests. Existing melodies and meanings remain stable.

### Existing-root descriptions

The complete sentence composer now supports named or quoted bearers with `is
conscious` (LIF:011) and `is dormant` (LIF:012), including explicit `is not` scope.
These are unary descriptions with a bearer role, not actor/target actions and not
phonemic adjective labels. Dormant retains identity-preserved, unexpressed meaning;
it is not a synonym for tired or asleep. Bearer rendering uses the renderer's
existing middle-register fallback. Tests compare complete browser and Ruby formal
outputs and distinguish conscious, dormant, and not-conscious MIDI. This bounded
construction does not establish general adjective coverage.

## Implementation gates

- Source manifest and reproducible semantic-gap/dependency report.
- Version-pinned recursive dependency resolution and cycle detection.
- Recursive graph expansion, scoped slots, and head-only external endings.
- Meaning-preserving scheduler, including negation and repetition distinctions.
- Full sentence interpretation and noun/name participant binding in the browser.
- Reviewed vocabulary batches, in dependency order, with positive and contrast cases.
- Novel sentence and audio-semantic tests; honest unsupported/clarification results.

Existing keyword, dictionary-count and static-render tests alone cannot close these
gates. The translator remains unfinished until all gates have direct evidence.

## Initial implementation evidence (historical)

`tools/lib/era_zero_compound_dependencies.rb` resolves exact approved versions,
orders dependencies before consumers, and rejects missing pins and cycles.
`tools/audit_compound_dependencies.rb` emits the current inventory: 32 compounds,
all presently built directly from atoms, with no nested dictionary entries yet.

`tools/lib/era_zero_compound_expansion.rb` expands nested occurrences into unique
array paths and retains scope records, local constraints, scoped slot identities,
and both reference-boundary and resolved-head edge endpoints. Configurable depth
and node limits fail explicitly. Dictionary inputs are not mutated.

Tests include repeated references, three-level nesting, version failures, cycles,
modifier scope, repeated slot names, limits, and preservation of existing entries.
Closed nested compounds now reach the Ruby renderer, retain separate occurrence
paths, and apply the external runtime ending only to the resolved final head.
A three-level render/decode/transposition case verifies this path. Existing flat
dictionary output is preserved. Nested slots explicitly fail pending scoped
binding; they are never silently omitted.

Expanded sibling ordering now uses semantic subtree hashes rather than local node
names; a renaming/storage-order test verifies that invariant. Existing flat output
still uses its historical order pending a versioned renderer migration.

The first three process foundations and their exclusions are reviewed in
`reviews/foundation_process_compounds.md` and entered through
`migrations/foundation_process_compounds_2026_10_28.yaml`. Their exact-label lookup,
controlled target roles, runtime/phase separation and MIDI phase contrasts pass.
The browser inventory now has 32 compounds and 440 canonical English senses.
General English verb routing remains incomplete. Existing release checks still
cover their bounded legacy scope, not the overall completion goal.

The expansion API now validates explicit slot-path bindings against declared
argument types and slot roles. Same-named slots in separate nested occurrences
can bind different participants, and one participant can be reused only through
separate explicit bindings. Missing, duplicate and mismatched bindings fail.
Ruby rendering now consumes explicit `compound_bindings` on lexical occurrences.
Bound lexical participants appear at their scoped slots with role registers,
independent runtime endings, and a binding chain. Argument-only nodes are not
duplicated as standalone sounds. Rendering/decode tests preserve the bindings.
Phonemic referents now render using validated existing EZNAME-0.1 phonemes and
frames, preserving actor/target registers without assigning root meanings.
Cross-language tests verify name notes, participant reversal, formal roundtrip,
MIDI parity and neutral-mouth label cues. Ordinary English interpretation, general
IR validation and boundary timing remain outstanding.

Still required: ordinary English participant integration, complete compound
timing and contour scheduling, grammar-aware MIDI, and browser integration.
Formal round-trip preservation is not proof of audible semantic completeness.

Ruby MIDI export now schedules counted repetition as whole phrases. Parsed MIDI
tests verify two versus three repetitions, compound integrity, sequence order,
and bounded expansion. Browser sound plans, viseme cues, MIDI and SVG now consume
the equivalent JavaScript schedule; Ruby SVG also consumes the schedule. Cross-language
tests compare exact MIDI bytes, SVG and parsed notes. Only repetition fixture
hashes changed in the legacy presentation matrix. Negation and other scopes remain
unresolved musical-fidelity work; this does not complete general sentence playback.

## First browser sentence construction

`pages/sentences.mjs` composes complete named clauses for active care, awakening
another, target restoration and target impairment. It binds both names and generates a new semantic
IR and formal performance rather than returning the static predicate template.
The browser translation action uses this route before keyword lookup. Seven novel
name combinations match Ruby formal rendering exactly; reversed roles change
MIDI. Unsupported negation, descriptors, temporal additions and extra clauses do
not match this construction. They still require the broader interpreter work.

This initial parser accepts single capitalized alphabetic names only. Pronouns,
multiword names, noun phrases, additional predicates, questions and grammar are
not covered. The interface labels these results “Composed sentence” rather than
claiming an independently executed inverse roundtrip. Browser DOM interaction
was verified locally for “Pip is restoring Ada”: the complete result appeared and
39 synchronized tones began playing. “Pip is not restoring Ada” remained in
partial dictionary analysis with no automatic complete result. Module, syntax
and release tests pass. Within this construction fallback, unhandled negation
no longer preselects runtime zero unless the user supplied an explicit state.

Care-construction fallback now stays nonautomatic when the complete parser
declines added meaning. Manual dictionary inspection is labeled “Partial reading”
and its source echo identifies it as partial. This specifically protects the new
care-construction boundary; broader legacy keyword fallback remains audit work.

The composition path now also accepts ongoing physical repair and explicitly
quoted phonemic participant labels, including multiword labels. For example,
`Pip is physically repairing "the machine".` preserves both MAT:111 and REP:111
and the complete label's phonemes. Quotes explicitly request a label: adjectives
or articles inside it are not claimed as separately translated semantics. Nine
sentence cases match Ruby rendering. Unquoted descriptive noun phrases, pronouns,
and scope additions still need grammatical interpretation.

## Explicit multi-clause sequences

The browser composes complete supported clauses connected by `then`, including
`Pip cares for Ada, then Ada is restoring Sol.` Each clause retains its own
participants and predicate; coordination edges record explicit order. Quoted
labels containing “then” do not split the sentence. Any unsupported clause causes
the complete sequence parser to decline. `and` is not treated as temporal order.

Ruby and browser schedules now traverse explicit sequence order even outside
repetition and insert a medium one-beat boundary between clauses. Formal and MIDI
parity tests verify both actions, reversal, boundary placement and rejected partial
sequences. Only the legacy sequence MIDI fixture hashes changed. The parser has a
32-clause implementation bound; this is not a language limit. Parallel conjunction,
pronouns, modifiers and additional predicate frames remain outstanding.

## Negation convention

The original source defines scoped negation but supplies no musical assignment.
`spec/grammar_frames_1.0.yaml` records the new EZGRAM-1 convention, introduced
under the completion goal: short opening and closing grammar frames bracket the
negated subtree without changing roots or runtime endings. These are grammar
events with neutral articulation, not new roots or recognition checksums.

Positive, negative and inactive-runtime forms now have distinct MIDI. Tests check
marker pitch and duration, nested negation, Ruby/browser parity and unchanged
runtime 1 inside a negative clause. The named-action parser accepts explicit
“does not care for” and “is not” progressive forms, including scoped sequences.
Only negated-clause fixture hashes changed. This is a new versioned performance
convention, not a claim about historical DBA phonology. Stored pre-change negative
presentation checksums require migration before publishing this branch.

Tense, modality, quantities, other operators, broad English parsing and independent
listener decoding remain unfinished. Passing presentation regressions does not
prove these remaining meanings are sounded.

### Unsupported musical scope is explicit

Browser and Ruby presentation now refuse unsupported scope operators (quantifier, aspect, and modality with numeric confidence) and coordination (all-of, any-of, exactly-one, parallel), even
when no supported operator appears alongside them. Previously the scheduler's
fast path returned lexical notes unchanged, silently losing these meanings.
This is an interim fidelity correction, not implementation of those operators.
The historical possible-clause, exact-quantity, and parallel presentation hashes
remain recorded but are no longer accepted output; regression checks require an
explicit refusal for these cases. Their eventual musical implementations must
replace refusal with semantic-contrast tests and a documented sound convention.


### Scoped modal music

The versioned EZGRAM-1 implementation convention now defines distinct opening and
closing frames for possible, necessary, permitted, obligated, intended, predicted,
and counterfactual modality. These frame the scoped subtree at the utterance
anchor and preserve lexical runtime, role registers, and speech-act contour.
This is a new explicit convention under the completion goal, not a recovered
historical rule. Ruby and browser MIDI/SVG agree for all seven modes. Numeric
confidence remains explicitly unsupported, including the historical possible
fixture with strength 0.7. Ordinary-English modal parsing and listener decoding
remain unfinished; this change supplies the musical representation they need.


### Explicit modal sentence input

Named action and description clauses accept `It is possible that ...` and `It is
necessary that ...`, including `It is not possible/necessary that ...` and nested
wrappers up to 16 levels. Negation inside the clause stays inside the modality;
negation on the wrapper stays outside. Tests compare full browser/Ruby formal
representations and distinguish the scope orders in MIDI. A leading modal before
an explicit then-sequence is declined because its scope is ambiguous without
grouping. Bare may/must forms, other modal English constructions, and numeric
confidence remain incomplete. These wrappers introduce no lexical roots.


### Dictionary ranking is not sentence completion

The browser's legacy English ranker now permits automatic standalone dictionary
lookup only when the entire normalized input is the selected lemma. Other ranked
inputs retain their candidates but explicitly report a partial dictionary reading;
manual selection cannot turn that into an exact sentence claim. Complete sentence
constructions continue through the separate composer. This intentionally removes
old automatic “successes” such as Go home with zibble, which never bound their
participants. The legacy test expectations were corrected to require partial
status while retaining target-ranking checks. English negation no longer infers
runtime zero anywhere in the ranker; explicit runtime markers still work. Broad
sentence parsing remains a required implementation task, not satisfied by refusal.

### Movement foundations in sentence composition

The named/quoted-participant composer now binds `is moving toward` to MOV:111
with a destination, `is moving away from` to MOV:101 with a source, and `is moving
relative to` to MOV:121 with an environment/reference frame. Existing role
registers remain high, low, and sustained-background respectively. All three
retain the mover as actor; tests verify full Ruby/browser formal equality and
distinct MIDI. Negation and explicit modal wrappers compose with these clauses.
This adds no roots and does not equate moving with carrying, running, or swimming.
Multiple path endpoints and manner modifiers remain unimplemented.


### Three-participant data transfer

The sentence composer now builds participants from explicit role records rather
than a fixed actor/target pair. `Data "the record" is being transferred from Pip
to Ada` uses DAT:111 with source, content, and target, preserving all three labels
in low, middle, and high registers. Negation, modal wrappers, and existing sequence
composition remain available. Tests reverse source/target and compare complete
Ruby/browser formal output and MIDI distinctions. This does not assert message
understanding, communicative intent, successful completion, or a physical transfer.
Existing unary/binary participant and edge IDs are retained.

### Shared participant validation

Semantic IR fixture validation is now a callable shared module. The schema accepts
phonemic_reference nodes, validates their EZNAME encoding and name identity,
requires an explicit entity referent, and forbids lexical runtime on names. Every
composed-sentence regression validates its IR before renderer comparison. Adversarial
checks cover forged identities, unknown phonemes, missing referents, disconnected
names, and malformed containers. This is not yet general validation of compound
bindings, and runtime renderer enforcement remains pending that integration.

### Scoped compound binding validation

The shared semantic validator now validates explicit compound_bindings through the
same version-pinned expander used by the renderer. It checks full nested paths,
slot completeness and uniqueness, argument existence and value type, and declared
roles. Valid bindings contribute argument-to-compound connectivity without adding
unscoped duplicate role edges. Binding cycles and bindings on noncompound nodes
are rejected. Nested fixtures include adversarial missing, duplicate, wrong-path,
wrong-role, wrong-type, unknown-argument, malformed-container and self-cycle cases.
This validates explicitly provided bindings; legacy role-only compounds and full
runtime enforcement still need integration review.

### Runtime semantic validation

The Ruby renderer now invokes the shared validator before producing formal output;
its decoder also reaches this check when regenerating a formal artifact. Unknown
or disconnected participants, duplicate node IDs, malformed runtime containers,
and invalid explicit nested bindings therefore fail during use as well as tests.
Schema and authority documents are cached with file timestamp/size invalidation
to avoid repeatedly parsing the lexicon for each render. Existing valid legacy,
name, nested-compound, and sentence fixtures remain supported. Browser-generated
sentences are cross-validated in tests; this does not yet add a general browser IR
validator or complete validation of every legacy grammar construct.

### Longer performance verification

Optional recognition-phrase verification now uses dynamic programming over note
offsets, with an exact-match pass before mismatch diagnosis. It no longer enumerates
all checksum-presence combinations or rejects more than 12 events. Empty recognition
phrases on names/grammar frames do not create fake present-checksum alternatives.
Cue grouping also avoids rescanning every cue for every event. A 96-event sequence
passes strict, recognition, and mixed-mode checks; changed, omitted, extra, and
empty note streams are rejected. Search work remains explicitly bounded at one
million transitions. This verifies the expected note path against a supplied
formal artifact, not independent recovery of arbitrary language from audio.

### Exact modal confidence in music

EZGRAM-1 now frames an explicit confidence value immediately after its modal
opening. Decimal digits and the point have distinct note patterns, preserving the
canonical string exactly without floating-point conversion. Values range from 0
to 1; redundant zeros, exponent forms, numeric JSON values, and out-of-range values
are rejected. This implementation supports confidence on possible, necessary,
and predicted modes, not deontic force; strings are bounded at 1024 characters.
The historical possible-clause fixture with strength 0.7 now has accepted updated
MIDI/SVG hashes at all three anchors. Tests recover five values from notes and
compare Ruby/browser output. Ordinary-English confidence input remains pending.

### Explicit confidence sentence input

`With 70% confidence, it is possible that Pip cares for Ada` now composes with
strength 0.7 on the outer modality. Percentage conversion shifts decimal text
without floating-point arithmetic, including fractional percentages and normalized
redundant zeros. Inputs above 100%, duplicate confidence declarations, unmodalized
clauses, and outer negation are declined rather than silently assigning another
scope. Negation inside the modal proposition remains supported. This is an
explicit-confidence construction, not a claim that every use of chance, probably,
or belief has the same meaning. Sentence cases now include numeric sound contrasts.

### Cognitive sentence foundations

Existing MIN roots now compose `Pip is paying attention to Ada` (MIN:211), `Pip is
revising a mental representation of Ada` (MIN:111), and `Pip is able to pay
attention` (MIN:201). The first two bind a cognizer/experiencer and target; capacity
binds a bearer without inventing an attention target. Negation and modal wrappers
remain independent. Tests distinguish all three musical readings and decline
curiosity, learning, understanding, and unsupported manner additions. The review
in foundation_gap_review.md records why those broader meanings cannot be aliases.

### Unordered coordination music

All-of, any-of, and exactly-one semantic coordination now render with distinct
EZGRAM-1 opening/closing frames and an explicit member separator. Members play in
deterministic edge-ID order without asserting temporal sequence; unordered members
with sequence-order fields are rejected. Existing then-sequence timing stays
unchanged. Ruby/browser MIDI and SVG match, and all four interpretations produce
different sound. Parallel coordination remains unsupported pending voice scheduling.
English conjunction parsing and broader nested-scope decoding remain incomplete.

### Complete clauses joined by and

The browser now composes supported complete clauses joined by `and` as all-of
coordination, distinct from `then` sequences. Both use a shared clause-group
composer while preserving previous sequence identities. Quotes shield embedded
and/then text in noun labels. Conjunction requires every clause to parse fully;
noun lists, unsupported additions, bare or, and modal clauses with ambiguous scope
over later members remain partial. Tests compare complete Ruby/browser artifacts,
local negation, quoted labels, and the musical and-versus-then distinction.


### Yes/no questions

Supported named descriptions and progressive actions now accept subject–auxiliary
inversion (`Is Orin conscious?`, `Is Pip moving toward Ada?`), and care accepts
`Does Nora care for Eli?`. Explicit negative questions retain negation scope.
Question composition preserves lexical events and participant bindings while
setting the existing rising question contour and question speech act. Ruby/browser
formal equality and assertion-versus-question MIDI distinctions are checked.
Wh-questions, unsupported modifiers, embedded questions, and mixed question/assertion
coordination remain incomplete. The ordinary phrase audit now checks speech acts
explicitly and counts its question case as supported.

### Speaker and addressee references

A separate deictic_reference node now anchors the utterance's speaker or addressee.
The EZREF-1 implementation convention gives each a distinct short musical frame in
its participant-role register. These are not phonemic names, lexical roots, or
runtime states. Ruby rendering/validation and browser scheduling/MIDI/neutral mouth
cues support them. Tests reverse speaker/addressee roles and verify exact event and
MIDI parity. These anchors are context-relative and do not identify a persistent
person; third-person resolution and English pronoun/command parsing remain pending.


### Pronouns and direct commands

Supported clauses now map unquoted I/me to the speaker and you to the addressee;
quoted forms remain phonemic names. First-person conscious/dormant descriptions use
LIF:001/002 rather than the other-person roots. Direct imperatives for supported
care, repair, restoration, awakening, damage, movement, attention, and revision
processes bind the addressee and use the existing command contour. Negative commands
preserve explicit negation. Questions support pronoun agreement forms as well.
Distinct-target constructions reject identical referents rather than misusing an
other-target root for a reflexive meaning. Third-person pronouns, broader discourse
resolution, reflexive root selection, and unsupported modifiers remain unfinished.


### Approved poetic love in sentences

`I love you`, `You love me`, and named-person equivalents now bind the existing
CMP:44718c92b66443c0c0f03ad7 compound to their participants. Its LIF:002 and LIF:101
qualifiers and LIF:210 head remain unchanged. The output explicitly discloses the
approved poetic bond meaning; quoted-object love, generic liking, and reflexive
love remain unresolved rather than being coerced into it. Complete single-predicate
statements also accept explicit [0]/[1]/[2] runtime endings. `I love you [2]` applies
num only to the compound head and retains the approved never-finished-becoming
reading. Ordinary unmarked love uses runtime 1; negation remains a separate scope.
Tests compare reversed roles, active versus num, and all component/root identities.

### Speech-time relations in music

Before, at, and after speech time now frame their related clauses in EZGRAM-1.
These relations previously disappeared on the scheduler's fast path. The new
frames preserve lexical identity and runtime unchanged; the temporal-before
fixture has updated MIDI/SVG hashes at three anchors. Semantic validation checks
time-anchor types and relation endpoints. Musical export rejects unsupported
anchors, relations, and extra anchor parameters rather than ignoring them. Tests
compare all three relations across Ruby/browser output. Calendar offsets such as
yesterday, absolute dates, intervals, aspect, and English tense parsing remain
unfinished and must not be approximated by these three relations alone.


### Calendar-day musical anchors

The implementation now distinguishes the previous, current, and next calendar day
from generic before/at/after speech time. These are new implementation conventions,
not newly discovered historical DBA rules. An interval time-anchor uses
`calendar_unit: day`, `relative_to: speech_date`, and a string `day_offset` of
`-1`, `0`, or `1`, with a `during` edge to its clause. Resolution requires the
utterance's calendar and timezone context; no fixed duration or date is invented.
Ruby and browser rendering preserve these distinctions without changing roots or
runtime state. Other offsets, units, relations, and extra parameters are rejected
by musical export. English tense/day parsing remains unfinished; this milestone
only establishes the semantic and musical representation.


### Calendar-day English composition

Basic past copular/progressive statements and past care statements now accept
“yesterday”; present statements accept “today”; future “will be” and “will care
for” statements accept “tomorrow”. Each creates a calendar interval and a during
relation to its clause, retaining lexical runtime state. Future wording is
explicitly disclosed as a future assertion, without inferring promise, intention,
or willingness. The coverage audit therefore leaves its future ambiguity case
awaiting semantic review. Modal calendar combinations still decline until clause
scope can be represented faithfully. Quoted names are never tense-rewritten.


### Dictionary musical collision gate

`tools/audit_dictionary_musical_identity.rb` checks exact MIDI equality for all
324 atoms and 32 compounds in each runtime state (1,068 performances). Required
roles receive deterministic synthetic fillers. At anchor 60 with assertion
contours, the current dictionary has no exact-output collisions. This is a bounded
lexical check, not a claim that all sentence roles, recursive structures or
perceptually similar melodies are distinguishable.

A regression test demonstrates the failure the gate prevents: assigning a new
compound ID and specialized definition to unchanged component music produces a
new formal identity but identical MIDI. The audit groups by emitted MIDI bytes,
which contain no semantic IDs, so that case fails the collision criterion. New
conventional compounds must pass this gate before joining the approved inventory;
semantic hashes alone cannot establish listener recoverability. General inverse
interpretation and scoped compound sound encoding remain unfinished.


### Past reference and completed target processes

Past copular and progressive statements now compose with an explicit before-speech
relation. “Nora was restoring Eli” retains REP:111; “Nora restored Eli” uses the
existing completed target-restoration root REP:110. Equivalent reviewed mappings
cover awakening, damage and physical repair, including negative statements.
“Did not restore” negates completed restoration; it does not assert that no
restorative activity ever occurred. Runtime state remains independent of tense.

Yesterday can qualify these past statements. A past event today retains both its
current-calendar-day interval and its before-speech relation. Quoted names are
not rewritten, unsupported additions are not dropped, and combinations with modal
scope still decline until their clause structure is represented faithfully.

Past yes/no questions use the same temporal and completion mappings as statements.
“Did Nora restore Eli?” asks about completed restoration; “Was Nora restoring Eli?”
asks about ongoing restorative activity in the past. Negative questions retain
negation, calendar modifiers remain explicit, and the question contour is emitted.
This does not yet cover wh-questions, indirect questions, or arbitrary auxiliaries.

### Unquoted definite noun references

A bounded set of everyday single-word noun heads now accepts “the” without quotes,
including radio, machine, station, child and robot. Nouns retain their phonemic
labels, as requested. A separate reference frame marks definite nominal use;
`the radio` therefore differs from the quoted name `"radio"`. The noun label itself
does not invent a semantic root. The frame requests a contextually identifiable
referent; it does not claim to have resolved a unique real-world object.

The representation, role registers, marker and label survive both renderers,
MIDI/SVG export, and neutral mouth cues. Modifiers, quantities and indefinite
articles still require their own semantics and are not silently consumed as part
of a noun. Generic repair uses the reviewed restoration sense; explicit physical repair
retains its more specific compound.

### Generic repair construction

Ordinary “is repairing” now uses ongoing target restoration REP:111, and “repaired”
uses completed target restoration REP:110. Commands and past questions share those
mappings. Explicit physical repair retains its more specific compound and different
music. This closes the audited unquoted-radio repair sentence without treating all
repair as physical or using phonemic noun labels to infer unspoken mechanisms.

### Capability and ternary-state preservation

“Can repair/restore” and “is able to repair/restore” use REP:211 in its reviewed
currently enabled source-to-target restoration sense. The interpretation explicitly
excludes permission, an ongoing repair event, and guaranteed success. Negative
forms negate that relation rather than selecting runtime zero.

The user's reminder to preserve 0/1/2 applies to both lexical addresses and runtime
endings. Tests keep the REP:211 address unchanged while checking each explicit
runtime code, distinct emitted music, and the difference between inactive and
negated-active. The poetic never-finished-becoming interpretation remains confined
to the approved love construction; other num endings do not inherit that gloss.

Explicit runtime markers now preserve top-level question and command recognition.
Both `Did Nora restore Eli [2]?` and `Did Nora restore Eli? [2]` retain the question
contour and the selected ending. Compound commands place the ending on the external
head only. Tests cover every runtime value for affirmative/negative commands and
ongoing/completed questions. Conflicting punctuation, duplicate markers and nested
commands inside modal propositions are rejected rather than silently reinterpreted.

### Measurement sound preservation

Measurements previously survived in the semantic IR while export could omit their
magnitude and unit. Both schedulers now emit a bounded measurement frame containing
an optional minus sign, exact decimal digits, and a distinct unit frame. All 13
units currently declared in the IR specification have fixed codes. Redundant decimal
forms, unknown units and unsounded extra measurement fields are rejected by export.
The existing measurement fixture's three presentation hashes were updated because
the old bytes omitted meaning; its semantic identity remains unchanged.

This preserves existing measurement data, but does not yet implement everyday
measurement parsing or degree adjectives. A unit does not by itself specify a
property such as height versus width, or distance traveled versus distance to a
target. Temperature units, dimensional comparisons and contextual standards for
hot/heavy/fast still need explicit definitions. None uses 0/1/2 as a magnitude scale.

### Scoped quantity music

Musical export now supports exact, at-least and at-most cardinalities plus all,
some and none quantifiers. Each has an opening/closing frame around its semantic
scope. Counts use exact nonnegative integer strings; they do not repeat the scoped
phrase or alter runtime state. All/some/none reject numeric or other unrepresented
parameters. Range and proportional quantifiers remain explicitly unsupported.

The exact-quantity fixture now has sound-preserving presentation hashes at all
three reference anchors. Eight numerical/operator contrasts agree across Ruby and
browser MIDI/SVG. This establishes the musical representation; plural English
noun phrases and quantifier attachment still require parser and referent work.

Quantity validation now rejects malformed meanings before formal rendering. Exact,
minimum and maximum counts require canonical nonnegative integer strings; all,
some and none carry no numeric value. Unimplemented range/proportional shapes and
unrepresented parameters are rejected at this boundary. Measurements require exact
canonical decimal strings, preserving large values without floating-point coercion.
Negative zero, redundant zeros, exponents and JSON numeric values are rejected;
future English normalization must convert input to this explicit canonical form.
The 1,024-character implementation limit matches musical export.

Quantified participant occurrences now inherit the role register carried by their
quantity wrapper. Previously, a target inside an exact-count scope could fall back
to the middle register because only the wrapper had the target edge. Ruby and
browser composition now follow quantifier scopes to recover the role, with a
visited set to bound malformed cycles. The enclosing predicate does not inherit
its argument's register. Actor, target, environment and experiencer contrasts are
checked against emitted MIDI. This prepares counted noun arguments without yet
claiming a choice between collective and distributive English readings.

### Counted English noun phrases

Explicit “exactly,” “at least,” and “at most” counts now compose with a bounded set
of plural noun heads, including irregular children/child and people/person forms.
Counts accept decimal digits or zero-through-ten words. A nominal-class reference
carries the singular sound label, and a separate quantity scope fills the argument
role. Counted subjects retain subject agreement during parsing. The predicate is
rendered once, with its independently selected runtime ending.

This represents participant cardinality without inventing separate repeated events
or a more specific collective/distributive reading. Negative combinations,
multiple quantified arguments and adjective-modified nouns still decline where
scope or meaning is not yet preserved. Quoted names and definite noun references
keep their existing distinct frames. Full counted-language coverage remains open.


### Movement with both path endpoints

“Moving from … to/toward …” now binds mover, source and destination to the existing
ongoing target-approach sense MOV:111. This does not assert arrival or completion.
The scoped construction supports negation, runtime selection and existing past
question/calendar handling. Endpoint reversal changes the output, and the coverage
audit checks each role-to-label binding rather than only the set of noun labels.
Same-endpoint round trips and extra manner descriptions still need their own
semantics and are not silently flattened into this construction.

### Distinct musical argument roles

A structural audit found that all 22 declared role names collapsed into four exact
MIDI groups when only register distinguished them. Actor/source/cause were identical;
target/destination/result and other role families also collided. The before/after
reports retain that evidence. Explicit role frames now enclose each `fills_role`
argument subtree, using a fixed three-trit grammar code while preserving the
argument's register, root melody and runtime ending. All 22 probes now differ.

The probe tests role encoding, not whether a single lexical predicate licenses every
role. Updated fixture hashes reflect restored meaning. Traversing arguments also
exposed previously unsounded discourse variable/reference nodes; export now rejects
those explicitly until they have a proper musical representation. Inline compound
bindings, lexical valence and independent inverse decoding remain separate work.

### Conditional musical scope

Conditional IR now sounds the antecedent before the consequent inside an explicit frame. Open, satisfied, unsatisfied, and counterfactual conditions have distinct frames. Eight direction/status contrasts match browser and Ruby MIDI and SVG output. Unknown statuses, non-clause endpoints, and implicit multiple conditions fail explicitly. These are grammar conventions; existing root trits and runtime 0/1/2 endings are unchanged. Ordinary English conditional parsing and independent sound-to-meaning evaluation remain unfinished.

### English conditional composition

Explicit `If <supported assertion>, then <supported assertion>` now composes into two clause graphs joined by an open `condition_of` edge. Each clause preserves its own roles, negation, temporal scope, and runtime endings. The UI routes this construction before dictionary fallback. Five examples compare complete formal output and MIDI against Ruby, with an additional reversed-condition sound contrast. Unsupported or ambiguous clauses remain incomplete; conditional commands, anaphoric “it,” nested conditionals, and omitted-then forms still need implementation. This grammar adds no roots and assigns no new meaning to lexical 0/1/2.

### Impairment and restoration adjectives

Reviewed existing-sense constructions now map present “damaged/impaired” to WRN:001 and “restored” to REP:001, with the described entity as bearer and explicit sense notes. These condition meanings remain distinct from ongoing and completed damaging/restoring events. The review in `reviews/impairment_restoration_adjectives.md` records boundaries and counterexamples. Fifteen reference-renderer comparisons cover questions, negation, past time, quantities, and runtime endings; conditional composition also preserves the condition as antecedent. No root or compound definitions changed. This does not supply missing sensory or affective foundations.

### Nested compound binding roles in music

Compound participant bindings now carry role and predicate path at every binding-chain level, rather than losing the inner role when an argument is itself a compound. Musical scheduling wraps the complete argument subtree in role frames and closes/reopens frames when binding paths change. Twelve structural role/runtime contrasts match Ruby and browser MIDI/SVG, preserve inner and outer runtime endings, and emit each payload once. These probes check encoding mechanics, not whether the example predicate semantically licenses every tested role. Old bound formal artifacts must be regenerated to include per-level role metadata. Independent decoding of all compound attachment paths and lexical valence validation remain incomplete.

### MIN source cross references reconciled

Eighteen provisional pointers in nine MIN:0xx records now reflect the later canonical representational-change and selective-attention definitions. Active inventories, the canonical specification and browser index agree. Historical review packets and their baseline fingerprints remain intact. The migration compatibility check reverses only the two documented strings on the nine named roots and requires the full original record hash; it does not ignore changed definitions or musical fields. The foundation inventory snapshot now reports zero active provisional cross-references. Google and other external historical snapshots remain separate reconciliation work.

### Conditional commands and local it reference

The audited phrase “If the radio is damaged, repair it” now composes with WRN:001 in the condition, REP:111 in the consequent and command contour over the utterance. A trailing “it” may resolve to a single definite nominal bearer in the antecedent; both occurrences retain the same referent identity. Multiple participants, quantified classes and other unresolved pronouns are declined. Explicit “then” is optional for imperative consequents. Eight full renderer/MIDI comparisons cover paraphrase equivalence, role identity, separate negation scopes and runtime endings. The ordinary-phrase audit now checks this original case's direction and object identity explicitly. This is bounded local reference resolution, not general discourse anaphora.

### Explicit mass statements

“The box has a mass of 5 kilograms” now binds the mass measurement to a material bearer using the existing semantic IR units and quantity role. Gram input normalizes exactly to kilograms, so equivalent unit expressions share formal and musical output. Eight reference-renderer comparisons cover decimal precision, bearer identity, modal scope and runtime endings. The dimensional review distinguishes this existing foundation from still-missing comparison standards, property axes, temperature identity and contextual adjectives. No new root or compound was introduced.

### Scalar measurement comparison

The additive measurement comparison profile distinguishes greater-than, less-than, inclusive lower/upper bounds and inequality from exact measurement. Its operand direction is explicit: the bearer's measured quantity is compared with the supplied magnitude/unit. Musical frames preserve the operator around the reference measurement. English mass statements use this extension and retain exact unit normalization. Six comparisons match Ruby/browser formal output and MIDI and have distinct sounds; unsupported comparison names fail shared validation and browser scheduling. Root definitions and runtime meanings are unchanged. Entity-to-entity comparison and context-dependent adjectives remain unfinished.

### Mass comparison between two entities

“The box has more mass than the radio” now binds the box as bearer and the radio as comparison standard under an explicit mass-comparison operator. Six relations have distinct frames; twelve direction/relation examples match Ruby/browser formal output and MIDI. Modal wrappers and runtime endings remain separate. The profile rejects unsupported dimensions, quantified operands and malformed role attachments. No numeric mass is inferred, and no root meaning changes. General property comparison, contextual heavy/light interpretation, and normalization of logically equivalent operand-swapped comparisons remain unfinished.

### Independent inverse for strict mass comparison music

`pages/mass_comparison_decoder.mjs` accepts MIDI bytes only and recovers the supported mass-comparison relation, ordered participant phonemes/deictic roles, material root, runtime ending and speech contour. It does not receive the source sentence, semantic IR or formal event plan. Thirty-six relation/runtime/direction cases plus a deictic case pass; octave transposition preserves the result, corruption/truncation fail, and modal wrappers outside this decoder's profile fail explicitly. This is a first independent inverse profile, not general audio recognition or full translator decoding.

The inverse audit also confirms a reference limitation: Kay and Cay have different source name IDs but identical default phonemic music. The decoder returns the audible phonemes and explicitly leaves spelling/external identity unresolved. General decoding needs an ambiguity policy or disambiguating identity mechanism; source name hashes alone do not make the audio identities unique. Preserve the phonemic label channel while resolving that distinction.

### Browser compound plans and ordinary participant binding

The release now compiles exact expanded compound plans for browser use. The browser verifies plan identity and digest, binds actual participants by full slot path, and preserves nested qualifier attachment, role frames, and independent runtime endings. All 5,370 existing released forms retain their exact reference lexical events and glosses; 18 synthetic nested-attachment cases also match the reference renderer directly.

The reviewed construction “Ada has a directed data link to Ben” now uses the existing approved compound with explicit source and target bindings. Names, deictics and definite nouns work through the same path, including negation, modal scopes and clause composition. Twenty-one sentence comparisons preserve full formal output and MIDI. Clause composition prefixes occurrence and argument IDs without changing dictionary-local paths. Invalid bindings, corrupt plans/references and cyclic bindings are rejected. Quantified participants, general reflexive interpretation, broader compound English templates and independent musical inverse remain unfinished. This adds no roots and changes no dictionary meanings.

### Independent recovery of audible structure

`pages/strict_music_decoder.mjs` now reads strict MIDI plus the shared root dictionary, without source text, semantic IR, formal events or an expected sentence. It recovers roots and independent runtime endings, phonemic references, role registers, grammar/convention frames, nested frame matches and exact token boundaries. Suffix parsing rejects ambiguous codewords instead of guessing an identity. Tests cover all 5,370 released forms, sentence scopes, participant references, tagged labels, transposition, malformed data and 18 nested qualified-participant contrasts. No forward encoding changes.

This output is explicitly an audible-structure observation, not complete semantic reconstruction. Compound identities and predicate attachment still require interpretation; balanced frames alone do not prove valid grammar. Homophonic names remain unresolved, and repeated music does not uniquely expose repetition intent. The stricter mass-comparison inverse continues to interpret its supported semantic profile. General inverse decoding and listening validation remain completion requirements.

### Physical load support before carrying

The first load-bearing foundation uses MAT:211 physical influence and a MAT:010 restriction attached to the bound target load. Its explicit convention distinguishes load support from generic physical influence. “Ada is physically supporting the box” and “The shelf is physically supporting the box” bind source and load without implying intention, movement or carrying. Twenty role/runtime/scope cases match reference formal output and MIDI; independent MIDI observation recovers the qualifier inside the target frame and the support convention. Existing compound records remain unchanged by the addition.

The local controlled compiler now converts unique declared roles of scoped compounds into exact slot-path bindings before computing the IR digest. Repeated roles in nested scopes require explicit paths and are rejected by this convenience conversion. Existing unscoped controlled templates retain their previous representation. Carrying still requires linked transport and participant identities, so this support entry is not aliased to carrying, pushing, grasping or emotional support. The inventory is 324 roots and 36 compounds; counts do not establish ordinary-English coverage.

### Participant identity constraints across compound scopes

The optional `binding_constraints` dictionary field now enforces shared argument occurrences and distinct arguments across exact scoped slot paths. It participates in lexical identity and requires an explicit conventional meaning; constraint metadata alone does not introduce an audible semantic distinction. Expansion preserves inherited scope, rejects missing/mistyped paths, and detects transitive equality/distinctness contradictions. Ruby and browser binding reject mismatched participants and explicitly known referent aliases. Existing entries without constraints retain their identities and expansions.

A synthetic support/movement graph tests a load reused as the mover in all three runtime states. It is not approved carrying vocabulary. The next carrying definition still needs a precise transport invariant, temporal linkage, and an English/reference construction that supplies the shared participant. Separate nodes containing the same lexical value are never silently treated as one referent.

### Explicit role reuse and audible identity

The local controlled grammar now accepts `ROLE beneficiary REF actor`, reusing the earlier role's exact argument occurrence. References are clause-local and backward-only; equal lexical labels still create separate occurrences. Scoped compound identity constraints receive the actual shared node rather than an inferred alias.

Testing exposed a musical collision: the old scheduler repeated a shared argument's lexical payload, making it sound like two independent identical occurrences. EZROLE-REF-1 now uses an audible pointer to the first role, inside the later role frame. Sixty-six role/runtime probes distinguish shared from separate occurrences and match Ruby/browser MIDI and SVG; the independent MIDI observer recovers the reference token. Existing dictionary performances without shared direct-role arguments remain unchanged. Cross-clause coreference, unconstrained nested binding identity and complete semantic decoding remain unfinished.

### Physical carrying reuses physical support

The draft now has 37 compounds and 445 canonical senses, with the same 324 roots. “Ada is carrying the box” reuses physical support 1.0.0 and MOV:121. Explicit convention 4 adds conveyance by the moving load-bearing engagement during the same interval; convention 3 remains audible within it. The support target and movement actor must be the same argument, distinct from the carrier. Mere simultaneous support and movement is insufficient.

Twenty ordinary state/role/scope/clause cases match Ruby and browser formal output and MIDI. Independent MIDI observation recovers both conventions and the whole-compound 0/1/2 ending; controlled lexical arguments retain their separate states. Wrong-mover bindings, self-carriers and inferred sharing from equal labels fail. The existing compound records remain unchanged. The canonical-label audit now supplies explicit REF arguments where dictionary equality constraints require them; it does not infer identity for user input.

This implements the carrying dependency left pending in the preceding dated work records. Simple-present habitual carrying, destinations, manner, quantified carriers and metaphorical senses remain unfinished. The broader ordinary phrase diagnostic remains 19 checked, 20 uncomposed and one needing semantic review out of 40 authored cases. Neither dictionary counts nor these regression tests establish full translator completion.

### Carrying toward a destination

“Ada is carrying the box toward the gate” now retains the carrier and shared supported/moving load inside the carrying compound, with a separate destination role on the whole carrying occurrence. The destination is not substituted for the load or interpreted as a recipient. This construction expresses goal-directed ongoing conveyance without asserting arrival or completed delivery. It adds no dictionary meaning or root.

Seventeen runtime, role-reversal, deictic, negated, modal, past-question and conditional cases match Ruby/browser formal output and MIDI. Independent MIDI observation locates the destination phonemes or deictic reference inside its high-register destination frame. Unsupported additions, quantified participants and unreviewed “to” wording remain incomplete. Carrying/supporting phrases now trigger the incomplete-sentence guard, preventing a keyword result from being presented as the whole sentence.

### Carrying and physical-support commands

“Carry the box,” “Carry the box toward the gate” and “Physically support the box” now reuse their reviewed predicates with an explicit addressee carrier/supporter and command contour. Negative commands retain grammatical negation separately from runtime 0/1/2. Conditional commands can resolve “carry it toward the gate” only from the same single definite nominal bearer already required by the local-pronoun rule; multi-participant and indefinite antecedents remain unresolved.

Twenty-one command/state/negation/destination/conditional examples match reference formal and MIDI output. Independent MIDI observation recovers command contour and the addressee inside the source-role frame. These commands add no roots or compound definitions; bare “support,” unreviewed arrival wording, quantities and extra manner remain incomplete.

### Future statements require an explicit interpretation

The browser no longer automatically translates “Nora will care for Eli tomorrow” as an ordinary future assertion. It asks the user to select that reading before generating sound, and records the selection outside the semantic IR. Promise, intention and willingness are not supplied by the selected future-statement meaning. Unsupported readings remain unresolved. The local sentence API enforces the same requirement; multi-clause inputs cannot bypass it.

Nine affirmative/negative/bound-compound examples preserve tomorrow independently of runtime 0/1/2 after selection, with Ruby/browser formal and MIDI parity and independent time/runtime observation. The UI handler is tested for no composition before selection and stale-input rejection. Error and clarification views clear previous translation output. The original diagnostic now records 19 checked compositions, 20 uncomposed phrases and one requiring interpretation; the clarification is not counted as a completed translation.

### Complete published measurement-unit range in the inverse

A fresh full run at e78d0f1 passed 67 checks. A subsequent boundary audit found that the independent strict MIDI decoder's unit table started at zero although the encoder uses unit codes 1–13. Correcting the decoder restores byte (13) and rejects unused zero without changing any existing performance. The expanded inverse test passes 5,423 examples, including 39 unit/runtime probes and rejection of invalid codes; this actual targeted rerun is recorded alongside the full baseline results.

The dimensional review now specifies temperature measurement, exact Celsius normalization, comparison and contextual adjective work in that dependency order. This is pending implementation, not evidence that hot/cold or broad adjective translation is finished.

### Explicit temperature points and scalar bounds

The temperature foundation now appends kelvin as unit code 14 without renumbering the existing thirteen units. “The radio has a temperature of 20 degrees Celsius” and “The radio has a temperature of 293.15 kelvins” share the same material-bearer measurement and performance. Signed decimal point values and scalar bounds normalize exactly, without floating-point conversion. Runtime 0/1/2 is independent of temperature magnitude.

Thirty-four sentence contrasts match Ruby/browser formal and MIDI output, including negative Celsius, exact zero, large decimals, bound comparisons, speaker-body reference and modality. The controlled compiler and independent MIDI observer also recognize kelvin. This extends measurement grammar rather than adding roots or compounds. Temperature differences, Fahrenheit, entity comparisons and contextual hot/cold judgments remain unfinished; numerical acceptance is not a physical-feasibility assessment.

### Temperature comparison with an independent meaning inverse

“The radio has a higher temperature than the box” now binds the radio as bearer and the box as comparison standard under the thermodynamic-temperature dimension. Six relations reuse the existing comparison grammar with dimension code 2; mass retains code 1 and its existing sounds. No numeric temperature, heat content or contextual hot/cold threshold is inferred.

The independent property-comparison decoder accepts MIDI bytes alone and recovers mass or temperature, comparison direction, participant phonemes/deictics, material root, runtime and supported scope. The previous mass-only API remains available and rejects temperature. Thirty-eight temperature cases cover all six relations, reversed operands, 0/1/2, deictics and modal scope, with Ruby/browser parity, octave-transposition invariance and corruption rejection. Full waveform recognition and general inverse interpretation remain unfinished.

### Contextual hot/cold with a supplied temperature standard

“The radio is hot” now requests the intended thermal sense and a numeric contextual threshold. Selecting thermodynamic temperature with a supplied threshold defines hot as strictly above that standard and cold as strictly below it for this translation. There is no default cutoff. The selected standard is recorded outside the semantic IR as interpretation provenance; its normalized numeric bound is included in the IR and music. This reuses temperature measurement and comparison rather than assigning arbitrary new meanings to roots.

Seventeen affirmative/negative/state/question/modal/deictic/calendar cases match Ruby/browser formal and MIDI output. Equivalent Celsius/Kelvin standards produce the same performance; changing the standard changes it. Negation remains distinct from runtime 0/1/2 and from reversing hot/cold. The UI requires a threshold, retains invalid entries for correction, and rejects stale input. Bare thermal adjectives remain unresolved until selection; future or multi-clause contextual-standard combinations, felt warmth, spiciness, emotional meanings and reference-class inference remain unfinished.

The original diagnostic now has 19 verified compositions, 19 uncomposed phrases and two requiring interpretation/standard selection. Requests for clarification are not counted as completed translations.

### Replaced interpretation panels cannot overwrite newer results

A delayed future-interpretation result could overwrite a newer analysis of the same source text because checking input text alone did not identify the replaced choice panel. Future selection now discards results and errors from detached panels. A regression reproduces both late success and late failure while preserving a newer result. This changes UI request handling only; meanings and music are unchanged.

### Contextual heavy/light in the selected mass sense

The adjective-standard workflow now also accepts heavy/light when the user explicitly chooses mass and supplies a nonnegative gram/kilogram threshold. Heavy means strictly above that standard and light strictly below it for the selected translation. It does not substitute mass for weight force, carrying effort, size or brightness. The same UI and selection guards serve thermal and mass standards; no threshold is prefilled.

Exact mass normalization is shared with existing numeric mass sentences. Seventeen adjective cases cover relation direction, negation, runtime states, questions, modality, deictics and current/past calendar context with Ruby/browser formal and MIDI parity. Equivalent units preserve output; a different standard changes the sound. Missing standards, wrong senses/units, negative thresholds and stale selections are rejected. The original phrase diagnostic now records 19 verified compositions, 18 uncomposed and three requiring selection; clarification is not counted as a completed translation.

### Reachable Git source-capture check — November 4, 2026

`reports/git_source_capture_search.json` records an exact SHA-256 check of all
3,399 blobs reachable from the locally available refs at `a764306`. None matches
the historical decoded-source fingerprint. The checkout is not shallow. The
source excerpt file preserves selected Life and Motion records; it is not the
129-turn ledger. This bounds the Git recovery result only: a differently
serialized capture, unreachable objects, other clones, or private conversation
storage remain outside this check. The source-reconciliation gate stays open.

### Running foundation — November 4, 2026

Running now specializes the existing bodily locomotor activity with convention 23,
with no new roots. The same actor remains bound through the nested compound.
Ongoing sentences, questions, negation, time and runtime 0/1/2 preserve the running
gait instead of replacing it with fast generic displacement. The MIDI inverse
checks the complete nested physical payload and recovers actor and scopes without
source text. The definition allows grounded and in-place execution without
asserting a destination, airborne phase, speed threshold or arrival.

The targeted evidence is `reports/running_foundation_validation.json`; it does not
replace the consolidated regression baseline above. Running toward/to a destination,
simple-present aspect selection and completed journeys remain unfinished, including
the original diagnostic “Nora runs to the gate.” This is a reusable dependency for
that construction, not a claim that the diagnostic or full translator is complete.

### Running approach with shared participant — November 4, 2026

Convention 24 combines running with MOV:111 and an explicit same-argument binding
between the runner and approaching actor. It supplies the same-event relation;
concurrent unrelated running and movement do not suffice. “Nora is running toward
the gate” now preserves actor and destination, questions, negation, time, modality
and runtime 0/1/2. The progressive approach does not assert arrival or receipt.
The MIDI inverse checks both repeated actor sounds and every nested root/frame.

`reports/destination_running_validation.json` records the targeted checks, including
24 full Ruby/browser formal and MIDI comparisons, reversed participants, missing
destination and unequal actor bindings, malformed musical payloads, and unchanged
prior 56 compounds. No new root was added. Simple-present “runs to”, completed
running journeys, live listening and the original completion gates remain open.

### Completed running journeys — November 4, 2026

Convention 25 binds the running approach to its culmination at MOV:110 arrival.
The same actor and destination are enforced through all nested dependencies.
“Ran to” and “did not run to”, did questions, contractions, yesterday and runtime
0/1/2 now compose. Running partway followed by a separate arrival is excluded;
continued presence, receipt and ownership are not inferred. Questions and negation
scope the completed event without asserting an arrival.

The targeted report `reports/completed_running_validation.json` includes 30
sentence cases, browser/Ruby formal and MIDI parity, independent recovery of the
nested event, wrong-root rejection and missing/unequal actor or destination
binding rejection. Previous 57 compounds remain exact; the 324 roots are unchanged.
Simple-present “runs to” still needs aspect selection. Temporal modality such as
“It is possible that Nora ran to the gate” remains unresolved because the current
clause-level time representation cannot place past time inside possibility.
No full-language, live-browser or listening completion claim follows from these
checks; the original seven gates remain open.

### Running viewpoint and novel combinations — November 4, 2026

Simple-present runs/run now composes with an explicit habitual, ongoing or bounded
narrative choice, including toward/to destinations, negation, questions and runtime
0/1/2. For a to-destination, ongoing selects approach without arrival; bounded
selects a completed running journey; habitual scopes that completed event type
without asserting a current occurrence. Bare/toward running does not gain an
arrival from a bounded viewpoint. Explicit habitually wording needs no extra choice.
No dictionary definitions, root meanings or lexical sound identities changed.

The actual viewpoint handler labels running correctly, explains endpoint readings,
and rejects stale selections/results. Tests are mocked-handler evidence, not live
browser validation. Fifty-four viewpoint/state/scope cases have full Ruby/MIDI
parity and independent recovery; 15 explicit-habit paraphrases have identical
formals/music; 21 additional habit and mixed sequence/conjunction/conditional cases
preserve each clause's own aspect and runtime. Targeted results are recorded in
`reports/running_viewpoint_validation.json`.

The 40-case authored diagnostic now has 24 checked compositions, 9 requiring
interpretation and 7 not composed. “Nora runs to the gate” moved from uncomposed
to an explicit viewpoint choice. These counts are not representative English
coverage. Temporal modality and the seven original completion gates remain open.

### Temporal scope implementation evidence

An isolated probe at `7bedb8b` established that the existing IR permits a timed
predication clause beneath a modality operator. Ruby validation/rendering accepts
it, browser/Ruby MIDI is identical, and the independent running inverse recovers
possibility-before-time versus time-before-possibility as different scope orders.
`reports/temporal_clause_nesting_probe.json` records the bounded observation. No new
root, grammar operator or musical frame is needed for this example. The next fix
belongs in English composition: nest its timed clause before applying outer
modality or proposition negation, retaining existing clause-level time behavior
for ordinary sentences. The probe does not mean English parsing is implemented.

### English temporal clauses under proposition operators

English composition now reuses nested predication clauses for past or calendar
time inside possibility, necessity and whole-proposition negation. It preserves
inner negation, confidence, participants and runtime 0/1/2. Existing untimed
sentences and ordinary clause-level time keep their previous representation. No
new root, lexical definition, semantic operator or musical frame was introduced.
Future assertions retain their explicit interpretation requirement.

`tests/temporal_proposition_scope_test.mjs` checks 44 running, care, restoration,
consciousness and future-care cases with Ruby/browser formal and MIDI parity and
independent recovery of scope order. Reversing time and possibility changes music
and truth in an explicit finite countermodel whose available possibilities vary
with time. The report is `reports/temporal_proposition_scope_validation.json`.
This supersedes the earlier unsupported examples using “It is possible that Nora
ran to the gate” and “It is not the case that Nora ran to the gate.” It does not
establish arbitrary temporal expressions, all modal meanings, live-browser behavior
or listening validation, and does not close the original completion gates.

### Running commands and conditional requests

Run, run toward a destination and run to a destination now use the existing
running activity, approach and completed-journey compounds under the command
speech act. The runner is the discourse addressee. Negation prohibits the scoped
event; neither positive nor negative commands assert that running or arrival
occurred. The completed-to command drops the past-time anchor used by ran-to
statements, preserving lexical completion independently of tense and runtime.

`tests/running_command_test.mjs` covers 24 runtime/negation/destination/conditional
cases with full Ruby/browser formal and MIDI parity, independent speech-act and
addressee recovery, and three contracted-negative equivalents. Conditional
requests keep the condition's runtime distinct from the requested journey's.
`reports/running_command_validation.json` records the targeted regressions.
No roots, compounds, prior sounds or dictionary meanings were changed. Program
execution, manner adverbs, quantified destinations and dated commands remain
unresolved; this addition does not establish broad imperative or full-language
completion. Live UI and listening remain unverified.

### Demonstrative noun references before brighter-than composition

This/that plus a single alphabetic noun now preserve proximal/distal demonstrative
reference modes. New register-relative reference markers retain that grammatical
distinction while the noun remains its existing phonemic label. No roots or
compound meanings changed, and the prior definite/class reference markers retain
exact sounds. The modes encode a discourse selection, not metric distance, object
coordinates, ownership or proof that differently described external objects differ.

The independent comparison and running inverses recover the modes. Twenty-four
comparison and journey cases preserve reference reversal and runtime 0/1/2 with
Ruby/browser formal and MIDI parity; altered mode/identity combinations reject.
The report is `reports/demonstrative_reference_validation.json`. Quoted names keep
their original treatment. Plural demonstratives, bare this/that, compound noun
heads, modified noun phrases and multiple distinct same-form pointing acts still
need further grammar/context work. The original “This lamp is brighter than that
lamp” also still needs ordinary comparative-adjective sense selection: its explicit
“has a higher luminance than” counterpart now preserves this/that. These grammar
checks do not establish real-world reference resolution or listening validation.

### Brighter/dimmer comparison with explicit sense selection

Brighter than and dimmer than now route to the existing physical luminance
comparison after explicit interpretation selection. This reuses the already
reviewed dimension and comparison relation; no root, compound, threshold or
extra adjective sound was invented. Negated brighter-than scopes the comparison
and does not collapse into dimmer-than, since equality satisfies the former.
Questions, modal scope, this/that references and runtime 0/1/2 remain audible.

Single-clause and multi-clause UI handlers require the luminance choice without
asking for a numeric threshold and discard stale results. Twenty-seven sentence
and mixed-clause cases have Ruby/browser formal and MIDI parity and independent
reference/direction/scope recovery, plus an equality counterexample for negation.
`reports/brightness_comparison_validation.json` records targeted results. These
are handler mocks, not live UI/listening evidence. Perceived brightness and
figurative meanings still require different semantics.

The original “This lamp is brighter than that lamp” now receives a physical-sense
choice. The authored 40-case diagnostic reports 24 checked, 10 requiring
interpretation and 6 uncomposed, not an estimate of general English coverage.
The complete translator goal and original seven gates remain open.

### Pronouns combined with interpretation choices

The explicit pronoun flow now accepts sentences that also require a viewpoint,
destination reading, property standard, brightness-comparison sense or future
interpretation. The API snapshots both referent bindings and interpretation options
before awaiting template loading. The UI collects these choices together and
invalidates pending results when either changes. It no longer rejects such
sentences solely because they need two kinds of clarification. Dummy it in “it is
not the case that” is excluded from pronoun binding, as in the modal wrappers.

`tests/pronoun_interpretation_choices_test.mjs` covers 24 combinations across runtime
0/1/2, exact equivalence with fully named input, Ruby/formal/MIDI parity, independent
brightness/running recovery, immutable snapshots and actual handler mocks. The
report is `reports/pronoun_interpretation_choices_validation.json`. No name-based
gender or automatic identity inference was added. General cross-sentence discourse,
pronouns in arbitrary multi-clause constructions, live UI and listening verification
remain unfinished, and no original completion gate is closed.

### Spatial entry dependency audit

`reviews/spatial_entry_foundation.md` records the missing interior/boundary and
same-event transition commitments for “Nora may enter the archive.” Arrival,
approach, structural engagement and swimming-across cannot stand in for physical
entry. The dependency order is spatial inclusion, completed/ongoing entry, then
manner-specific and modal entry. Existing possible/permitted frames can be reused;
no new modal root or family is justified. The English phrase remains uncomposed.
The review specifies counterexamples and independent musical recovery obligations,
but does not itself add a lexical sense or close a completion gate.

### Consolidated regression after interpretation changes

The suite at implementation revision `5a5a427` completed with 156/157 checks
passing. The sole failure was the glyph presentation spec's renderer fingerprint:
it still pointed to the pre-running-migration renderer specification. An exact
historical comparison found only the already migrated semantic-IR and compound
source references changed. `migrations/glyph_renderer_pin_2026_11_04.yaml` records
that comparison and pin update. Glyph/MIDI validation then passed all 10 checks;
the preserved-vocabulary test passed 24 assertions. The regression report retains
the original failed run and records these targeted follow-ups separately.
This evidence does not close the ordinary-English, source reconciliation, held-out
meaning, live UI, listening or publication requirements.

### Spatial state foundation before entry

Three versioned compounds now distinguish physical interior, exterior and boundary
intersection. “Nora is inside the archive”, its outside/boundary alternatives,
negation, questions and existing modal wrappers compose with independent runtime
0/1/2. Musical recovery checks the bearer, region and relation independently of
English input. A boundary-contact counterexample prevents treating not-inside as
outside. Existing 324 roots and 58 earlier compounds are preserved; the inventory
now has 61 compounds and 469 canonical senses. Entry and “may enter” still require
the transition and interpretation work in reviews/spatial_entry_foundation.md.

Validation: all 11 targeted suites in reports/spatial_relations_validation.json
passed, including semantic IR, controlled English, renderer, glyph/MIDI, named
sentences, combined pronoun choices, compound bindings and browser release checks.
The prior consolidated report still refers to the earlier 58-compound revision;
it is not a full-suite result for this addition.

### Completed physical entry

“Entered” now composes the exterior and interior meanings into one completed
boundary-crossing displacement event. Explicit bindings preserve the same mover
and region across both phases. Ordinary wording requests a physical-entry sense
choice; “physically entered” selects it directly. Negation, did questions, commands,
past/calendar time, modal wrappers, pronoun choices and clause combinations retain
that event meaning independently of runtime 0/1/2. Independent MIDI recovery checks
the internal phase identities and outer scopes. Neither current location nor
arrival outside counts as entry. Existing compounds remain unchanged.

The inventory is now 62 compounds and 470 canonical senses over the same 324 roots.
“May enter”, ongoing entry and simple-present viewpoint still require work; the
original seven completion gates remain open.

Validation: all 13 targeted suites in reports/physical_entry_validation.json pass.
The new test includes 30 sentence cases, Ruby/MIDI parity, independent event-phase
recovery, inconsistent-binding and corrupted-MIDI rejection, semantic countermodels,
and direct, pronoun and multi-clause UI interpretation handlers. This is targeted
implementation evidence, not a full-translator or held-out listening result.

### Permission and possibility for entry

“Nora may enter the archive” now requests the intended physical-entry reading:
possible or permitted. Negative may distinguishes possible non-entry, prohibited
entry and permitted non-entry. Explicit permission phrasing, questions, pronoun
bindings and multiple clauses preserve these choices and their musical scope.
No roots or compounds changed. Missing choice never defaults to permission or
possibility; changing an asynchronous UI choice discards the pending result.

The authored diagnostic is now 24 checked, 11 requiring interpretation and 5
uncomposed. This is not a representative coverage estimate. Ongoing entry,
simple-present viewpoints, dated/perfect modal entry and explicitly named modal
authorities remain unfinished, alongside the original completion requirements.

Validation: all 11 targeted suites in reports/entry_modality_validation.json pass.
The new suite covers 57 cases with exact Ruby/MIDI parity, independent scope
recovery, permission/possibility countermodels, explicit-phrasing equivalence and
direct/group/pronoun UI choice handling. The existing root and compound inventories
were not modified. These checks do not establish held-out or listening completion.

### Ongoing entry without a false completion claim

“Is entering” and “was entering” now use an ongoing entry traversal with an exterior
pre-phase and an unasserted interior culmination criterion. They preserve the same
mover and region while allowing interruption or reversal before completion. The
physical-sense chooser is reused; explicit physically-entering phrasing selects
that sense directly. Negation, questions, past/calendar time, outer modality and
mixed completed/ongoing clauses retain their scopes and runtime 0/1/2.

The independent MIDI reader distinguishes the ongoing and completed conventions
and rejects inconsistent participant sounds. The vocabulary now contains 63
compounds and 471 canonical senses, with all 324 roots and earlier compound
meanings preserved. Simple-present entry viewpoints, may-be-entering and broader
language coverage remain open; counts and implementation tests are not completion.

Validation: all 13 targeted suites in reports/ongoing_entry_validation.json pass.
The new suite covers 36 ongoing and mixed-event cases, Ruby/MIDI parity, independent
phase and scope recovery, corrupted identity, an interruption countermodel and
exact preservation of earlier vocabulary. No full-suite or listening completion
is claimed for this addition.

### Entry viewpoints and modal progress

Simple-present enters now offers bounded narrated, unfolding and habitual readings;
explicit habitually wording selects the last. The unfolding reading reuses ongoing
entry, and narrated/habitual readings reuse the completed event type. Neither past
time nor a current habitual occurrence is invented. Ordinary wording collects
physical sense and viewpoint together; pronoun and multi-clause flows preserve both.

May-be-entering and explicit permitted-to-be-entering retain ongoing entry beneath
the selected modal scope. UI wording identifies entry in progress. The expanded
modal suite checks 96 cases; the new viewpoint suite checks 51 cases, both with
Ruby/MIDI parity and independent meaning recovery. No vocabulary changed in this
step: 324 roots, 63 compounds and 471 canonical senses remain. Dated/perfect modal
forms, named authorities and broader coverage still require work.

### Consolidated entry checkpoint

All 162 checks passed at implementation revision `8cb9ac7`. The dictionary identity
report now covers 1,161 performances; all 1,146 earlier records are unchanged.
The opening status summary has been reconciled with current counts, diagnostic
results and implemented entry/running work. Historical roadmap sections remain
labeled as historical. Source recovery, held-out meaning assessment, live UI,
listening and broader English requirements still prevent a completion claim.

### Cognitive demonstrative references

A reference bug in draft cognitive composition assigned definite IDs to this/that
noun modes, causing otherwise valid preference phrases to fail. The foundation
composer now uses the shared nominal identity mapping; foundation and learned-
whether holders also accept singular demonstrative noun references. This preserves
reference modes through preferences, controlled desired actions, knowledge content
and learning results, without changing noun phonemes or candidate admission.

The new suite checks 18 cognitive and 18 acquisition cases with reference Ruby/MIDI
parity, independent mode recovery, preference reversal and separate runtime states.
It does not supply broader route-learning or understanding meanings, promote the
candidate vocabulary, or close the original completion gates.

Validation: all 14 targeted suites in reports/cognitive_demonstratives_validation.json
pass, including preference, knowledge, acquisition, subject control, pronouns and
preview handlers. The consolidated 162-check report remains evidence for revision
8cb9ac7; this later reference fix has targeted validation, not a new full-suite run.

## Consolidated understanding/audio checkpoint

At `c29456270724ac4b7d16c4566dada3528e54c84b`, the complete runner with
`--include-acoustic` passed 172/172 checks. It started from a clean checkout.
This includes the understanding document/music/Ruby/UI-handler checks, existing
translator regressions, 92 low-note duration cases, ten canonical-path synthetic
audio messages, four existing cognitive draft messages and three understanding
messages. The first fourteen audio messages also have 42 exact simulated-channel
recoveries and fourteen damaged-payload rejections. The three understanding audio
cases are clean synthetic tests only. Physical recordings tested: zero.

The runner now records revision, starting worktree status, timing and whether the
acoustic checks were included, so later report regeneration retains provenance.
All original completion gates remain open. Live browser access was rechecked
and remains disabled in Work settings. The pending physical-capture setup choice
has not been answered; the prepared capture harness is not a tested recording.

## Route-learning draft checkpoint

The original “Nora learned the route” gap now has explicit draft interpretations
for memorization, practical navigation knowledge and familiarity. The API requires
a choice; none silently substitutes for the others. Existing roots and compounds
are unchanged. Result contracts precede acquisition, with later retention left
unspecified. See `reviews/route_learning.md` for the semantic audit and admission
limitations. The three result candidates still need a broader reusable-predicate
review before canonical admission.

Targeted evidence covers 81 meaning contracts, 81 musical inverses, frame collision
checks and three blind clean-synthetic WAV recoveries. Physical recordings remain
zero. The shared draft audio decoder now recognizes the selected result, reference
modes, scope and independent event/result trits. The user-facing route
selection panel now supports explicit reading and pronoun choices, playback
scheduling and MIDI/meaning exports, with stale-output protection checked through
the actual handlers. Independent Ruby validation and MIDI regeneration now match 85 cases, including
additional participant/reference forms and transposition. Live browser/listening
remain unfinished;
these draft cases do not alter the canonical-path
coverage diagnostic or close any completion gate. The consolidated report above
remains evidence for its recorded revision, not this later work.

## Consolidated cognitive and audio checkpoint

At `1912afdf2459094122db4ec69c0a7e1f551fe667`, the complete runner with
`--include-acoustic` passed 187/187 checks from a clean checkout. The recorded run
started 2026-11-04 23:12:11 UTC and completed 23:18:57 UTC. This adds the recent
neutral-pronoun, spoken-content, comprehension-acquisition, route-learning,
contextual-inquiry and curiosity checks to the earlier 172-check baseline. The
report records exact commands and outputs; it is not a general-English benchmark.

The acoustic checks include clean synthetic WAV recovery and the existing bounded
noise/speed/echo simulations and damaged-payload rejection tests. Physical
speaker-to-microphone recordings tested: zero. The new low-frequency search has
112 authored pitch/duration cases; reproduction by physical speakers is unverified.
The canonical 40-phrase diagnostic remains separate from draft vocabulary previews.
All seven original completion gates remain open.


## Original desire/preference acceptance refresh

The original 20 authored acceptance cases were rerun after curiosity integration.
Nine now pass bounded semantic/MIDI checks and eleven remain uncomposed. The
curiosity case uses its actual sentence composer and independent inverse, retaining
Orin, the definite map topic, epistemic interest, unresolved questions and a desired
rather than asserted informational outcome. It is not routed through an attention
alias. See `reports/foundation_requirements_audit.json` for per-case evidence.

The remaining inputs require modified/comparative noun phrases (painful versus
more painful treatment), temporal restrictions, subordinate contrast clauses,
choice/plan predicates, and contextually selected object-desire relations. These
are still rejected as full sentences; the audit does not count translating a
simplified substitute. A useful next dependency is typed noun modification that
preserves an adjective's meaning inside an argument, rather than phonemically
labeling the entire English phrase. No new root is justified by this audit alone.
This does not change the separate 40-case canonical-path diagnostic, approve
candidate vocabulary or establish representative English coverage.

## Local compound registry checkpoint

`pages/local_compounds.mjs` now stores user definitions separately under
`LOCALCMP` identities. Ordered components have one semantic head and qualifying
components; dependencies may refer to canonical roots, approved compounds or
previously saved local compounds. Definitions include part of speech and named
participant-role descriptions. Full definition hashes prevent silent mutation.
Validation rejects missing/forward/cyclic references and duplicate local labels.
Storage/import validation happens before replacing saved data.

`tests/local_compounds_test.mjs` verifies nested reuse, order-sensitive identity,
reload/import fidelity, preservation of canonical authority and rejection of
corrupt definitions without overwriting saved data. This is a registry foundation,
not yet a musical compiler or usable builder. Role descriptions do not by themselves
establish executable semantic bindings. Local musical compilation, explicit role
mapping, UI authoring and sentence integration remain required.

### Local dependency expansion

`pages/local_compound_expansion.mjs` preserves ordered nested local definitions,
semantic-head indices and occurrence paths. Approved compounds remain references
to digest-verified existing compiled plans. Required roles are reported separately
for each occurrence so two uses of one compound cannot silently share participants.
Expansion limits reject excessive size/depth. The targeted test verifies these
properties, reload fidelity and rejection of damaged canonical plans. Explicit
mapping from outer roles to nested roles, music compilation and builder UI remain
unfinished; this expansion does not infer those mappings from prose definitions.

### Explicit local participant bindings

Local expansion now retains canonical slot paths and value types rather than
reducing required arguments to role names. `local_compound_binding.mjs` accepts
explicit entity references for each occurrence/slot, validates those references,
and rejects missing, duplicate or unknown bindings. It includes checks for the
existing canonical same/distinct constraints; non-entity slots currently reject
entity binding rather than being coerced. The targeted binding test verifies two
uses of the same local action with different participants and serialized recovery.
Broader canonical constraint fixtures, non-entity binding, automatic role mapping,
musical rendering and UI remain unfinished.

### Local performance preparation

`local_compound_performance.mjs` prepares a nested performance tree using the
existing lexical renderer for roots, canonical compounds and participant labels.
Participant roles retain their established registers. Runtime tails apply only
to the external semantic head, including across nested local compounds. The new
test covers ordered root payloads, distinct actor labels and all three runtime
values. This is not yet a complete musical export: audible local identity and
scope framing, broader canonical dependency tests and UI remain required.

### Local MIDI export

`local_compound_music.mjs` adds local-only ±39/19 framing with explicit
head/qualifier relation and a 48-bit definition identifier. Registry-wide identifier
collisions reject export. Nested scopes bracket existing root/name payloads and
participant role markers; the export retains the validated registry and performance
tree alongside MIDI. This namespace is separate from approved compound conventions.
The targeted test checks balanced nested frames, identity/relation contrasts and
three runtime performances. It does not prove an audio inverse or unrestricted
sentence translation. Local definitions must accompany shared music. Builder UI,
full-sentence integration and validation of broader canonical dependencies remain
unfinished; recording-to-meaning remains deferred by the user-approved release cuts.

### Compound authoring screen

`compound-builder.html` and `compound-builder.mjs` provide search across canonical
roots/approved compounds and saved local definitions, ordered part editing, head
selection, role descriptions, validated saving, nested reuse and definition
export/restore. The translator links to this screen. Restore refuses to replace a
nonempty local library. User-entered strings are rendered with textContent.
Module syntax and registry tests passed; browser interaction/visual validation,
music controls and sentence integration are still outstanding. The screen clearly
states that sentence integration is under development.

### Builder music controls

Saved-compound cards now expose participant inputs, runtime 0/1/2 selection and
MIDI plus meaning/definition downloads. Actual handler tests verify missing-input
rejection, exported participant/runtime fidelity and stale download invalidation.
These are DOM-adapter tests, not live-browser or audible playback validation.
In-page playback, sentence integration and live-browser validation remain open.

### Local in-page playback

The builder now offers Play/Stop after preparing a saved compound. Playback uses
the established Era Zero voice and limiter settings, preserving MIDI pitches and
durations. One shared player stops previous playback; editing participant/runtime
choices, rebuilding the library or leaving the page stops playback. A generation
check cancels playback if Stop is pressed while browser audio resumes. Targeted
scheduler tests and existing export-control tests passed. Live-browser listening,
visual verification and full-sentence integration remain unfinished.

### Local sentence scope API

`composeLocalCompoundSentence` wraps a participant-bound local verb/adjective in
explicit ordered negation, time and modality scopes and assertion/question contour.
It retains the definitions and full meaning with a digest. Twenty-four targeted
performances cover runtime 0/1/2, questions, past negation, possible(not(P)) and
not(possible(P)); missing participants and unsupported scopes reject. This is a
structured sentence API, not automatic English parsing or proof of every lexical
definition's validity. Sentence UI, English routing and full semantic inverse
checks remain pending. Browser validation was attempted: CUA inventory reports
local browser use disabled in Work settings; no browser test success is claimed.

### Local sentence controls

Verb/adjective music controls now offer compound-only, statement or yes/no question
output, unspecified/before/at/after speech time, and affirmative/not/possibly/
possibly-not/not-possible scope choices. Time takes outer scope; the two mixed
negation/modality choices retain their different orders. Compound-only mode
disables sentence scope controls. The actual-handler test checks exported past
questions, participant/runtime fidelity, both mixed scope orders and invalidation
of stale downloads. This is explicit guided composition; automatic English routing
and live-browser verification remain pending.

### Saved adjective English composition

`local_compound_english.mjs` recognizes exact saved adjective labels in copular
statements and yes/no questions, including negative contractions, past time and
runtime tags. It binds the grammatical subject only to a declared outer bearer
role and leaves all other requirements explicit. It checks subject/copula agreement
and consumes the whole predicate text, so unsupported suffixes cannot disappear.
Twenty-four positive/negative present/past assertion/question/runtime cases pass,
plus contraction and rejection cases. This module is not yet wired into the main
translator UI. Verb constructions, pronoun clarification, inherited role mapping
and broader English remain unfinished.

### Main-translator saved adjective routing

After existing supported sentence routes and before lexical fallback, the main
translator now checks validated local adjective definitions. A dedicated preview
shows the definition, binds the sentence subject and requests remaining roles.
It provides playback, MIDI and full meaning/definition export. Handler evidence
covers a past negative question at runtime 2 and stale-source download rejection;
app syntax checks pass. This is not live-browser evidence. Saved verbs and explicit
nested role mappings remain unfinished.

### Saved verb auxiliary constructions

Saved verbs now compose from do/does/did statements and questions, including
negative contractions and runtime tags. Exact local labels may take one explicit
object. Subject/object semantic roles must be selected from the definition; they
are not guessed as actor/target. Additional compound roles remain explicit.
Twenty-four scope/runtime/question combinations pass with participant fidelity,
plus role-choice, agreement and unsupported-tail rejection. Natural unassisted
inflected forms, verb UI routing and ambiguity clarification remain unfinished.

### Main-translator saved verb routing

The saved-word fallback now recognizes supported local verb auxiliary sentences
as well as adjectives. Verb previews require distinct subject/object role choices
from the saved definition, hide duplicate participant prompts, and request other
roles explicitly. Tests cover a past negative question at runtime 0, exact
participant/role export, required selections and stale-output rejection. The
same adjective handler tests remain green. Inflection and live-browser validation
are still open; this route does not claim unrestricted English coverage.

### Explicit saved verb inflections

The builder accepts optional third-person and past spellings as part of a saved
verb definition; both are required together and included in its identity. Existing
definitions remain valid unchanged. English composition now recognizes these forms
and first/second-person base forms. Tests compare complete meanings and MIDI with
auxiliary equivalents, cover irregular spelling, and reject wrong agreement,
incomplete form records and ambiguous tense (such as “I put”). Ambiguity still
needs a dedicated clarification UI. Builder syntax, registry and English-control
regressions pass; live-browser validation remains unavailable.

### Canonical dependency reuse regression

The initial 11 local suites passed at revision 167269e (recorded in
`reports/local_compound_regression.json`). A broader canonical-dependency test then
exposed a real rendering failure: equal references assigned to same-argument slots
were emitted under different argument node IDs. Local performance preparation now
reuses one argument occurrence for an identical validated reference within a
canonical compound. All 63 approved compounds pass as local heads, with fixture
participants respecting canonical same/distinct constraints. This test demonstrates
reuse/renderability, not validity of arbitrary user-authored meanings. A fixture
using numeric name suffixes also showed that the existing name encoder can collapse
those labels; numeric-name preservation needs separate investigation.

### Numeric identifier sound-label correction

Confirmed that name normalization discarded digits: Participant 1 and Participant 2
had identical normalized labels, reference IDs and music. New input now expands
each ASCII digit to its spoken label before existing phoneme estimation, preserving
order and leading zeroes without changing root or runtime codes. Numeric-name tests
and existing name-participant/Ruby rendering parity pass. Alphabetic identities
remain unchanged. Previously stored labels whose digits were already discarded
cannot recover them from normalized data alone; re-encoding original input is
needed. This change is identifier pronunciation, not a general numeric-quantity
semantics implementation; punctuation/non-ASCII name coverage remains separate.

### Saved verb ambiguity clarification

Verb parsing now exposes all supported interpretations. An explicit selection is
validated against the current sentence and registry before composition; stale or
forged choices reject. Main-translator previews offer reading/time choices before
participant roles for ambiguous forms such as “I put this tea.” Targeted tests
check both tense meanings/music, unchanged participants, stale-choice rejection,
and actual UI selection/export of the past reading. Broader ambiguity, pronoun
resolution and live-browser validation remain open.

### Saved-word pronoun composition

`local_compound_pronouns.mjs` adapts the existing occurrence-based resolver to
saved adjective and supported verb constructions. It validates both probe and
resolved sentences, retains original/resolved text and explicit references, and
requires singular/group clarification for they/them. Tests compare full meaning
and MIDI with explicit-name equivalents, including a negative past question at
runtime 0 and a negative adjective at runtime 2. Quoted names are not treated as
pronouns. Group references remain unsupported. UI pronoun prompts and arbitrary
saved-verb agreement after singular they still need integration.

### Saved-word pronoun interface

The main saved-word route now recognizes supported pronoun constructions and asks
for each referent before interpretation/role selection. They/them requires an
explicit singular/group choice; unsupported groups produce an actionable error
rather than singular coercion. Exports preserve the original sentence and resolved
reference provenance, including through later tense ambiguity selection. Actual
handler tests verify number gating, group rejection, singular adjective export and
stale-output invalidation when a reference changes. Existing adjective, verb and
tense-selection controls still pass. Live-browser validation remains open.

### Non-destructive definition-library import

Builder import now merges a validated library into existing local definitions,
skipping identical IDs and preserving dependency order and existing entries.
Conflicting labels with different definitions reject the entire merge before
storage is updated. Tests cover nested imports, repeat-import idempotence,
conflicts and malformed dependency order without input mutation. This supersedes
the earlier empty-library-only restore restriction. Syntax checks pass; actual
browser file-picker/storage interactions remain unverified.

### Canonically shared participant inputs

The builder now groups internal participant slots only where an existing canonical
same-argument constraint requires them to share one reference. A single input fans
out to the validated internal bindings. Equal role names in different occurrences
remain separate. Tests cover two uses of destination-directed running: six slots
become four inputs, without merging their actors/destinations across occurrences.
Builder handler regressions pass. User-authored outer-to-inner role mappings and
grouped prompts in the main English preview remain unfinished.

### Shared participant prompts in English previews

English previews now use the same canonical participant grouping as builder music
controls. One input supplies all internal slots constrained to share an argument;
outer local roles remain independent unless explicitly connected. The handler test
uses destination-directed running nested in a local adjective: two actor slots
share Eli while the outer bearer stays Nora. Full exported bindings and successful
music generation are checked. Existing pronoun, ambiguity and verb-role tests pass.
User-authored outer/inner role connections remain a separate unfinished feature.

### Explicit outer-to-inner role connections

Local definitions optionally include identity-bearing role_links from declared
outer roles to specific nested local roles or canonical entity slots. Validation
checks paths, role declarations, slot types and duplicate targets. Participant
grouping follows these explicit connections alongside canonical same-argument
constraints; binding propagates supplied references and rejects conflicting ones.
Tests cover outer bearer → canonical actor, chained local bearer connections,
invalid links and conflicting references, with successful full sentence music.
All 63 canonical dependency reuse checks and English-control tests still pass.
The builder has not yet exposed role-connection authoring controls.

### Builder role-connection authoring

The builder now offers a participant-connection review after parts and outer roles
are defined. Each inner participant defaults to separate; users can explicitly
connect it to a declared outer role. Selected connections are saved in the compound
identity. Changing the draft after review blocks saving until connections are
reviewed again, preventing stale positional links after reordering. A handler test
selects outer bearer → inner actor, saves it and successfully composes an English
adjective sentence to music with one supplied participant. Syntax checks pass;
live-browser validation and fuller end-to-end authoring tests remain open.

### Role-connection consistency checks

Participant grouping now checks canonical distinct-argument constraints after
applying all same-argument and explicit author connections. Contradictory links
are rejected during compound creation, import and saving before storage mutation.
Tests construct a custody definition connecting its required-distinct participants
to one bearer, including a correctly rehashed forged library; creation/import/save
reject and existing stored data is preserved. Valid nested links, builder controls
and merge regressions remain green. This enforces existing semantic constraints,
not arbitrary natural-language definition truth.

### Singular-they agreement for saved base-form verbs

Supported direct sentences beginning with they plus a saved base-form verb now
normalize through the existing do/does agreement path before explicit reference
resolution. Original wording and reference provenance remain exported. Tests
compare full meaning/MIDI with named equivalents and cover a speaker reference.
An ambiguous base/past spelling (e.g. “They put it”) is not silently coerced to past
by a singular probe; explicit do/did remains supported. A dedicated tense-choice
path for that pronoun-plus-ambiguous-form combination is still unfinished.
Pronoun and English-preview regressions pass.

### Combined pronoun and tense clarification

Direct singular-they forms whose saved base and past spellings coincide now offer
an explicit present/past choice in the pronoun preview. Resolution normalizes to
do/did only after selection and preserves that choice in exported provenance.
API tests compare participant-equal but time/music-distinct outputs; actual UI
handler tests require a choice and export the selected past reading. This closes
the specific “They put it” gap noted in the preceding checkpoint. Broader group
reference and live-browser validation remain unfinished.

### Saved-compound release gate

The Pages workflow now runs `tools/validate_local_compound_release.mjs` after its
existing release audit. It checks the builder link/assets, recursively resolves
literal browser module dependencies from builder and app entry points, and runs
all local_* test suites. Current evidence: 17/17 suites pass and 132 browser modules
are present. Report: `reports/local_compound_release.json`. This gate does not
execute a browser or prove runtime dynamic imports beyond literal file references,
visual correctness, unrestricted language coverage or audio-only recovery. The
workflow edit has not deployed the branch; it applies when the release workflow
runs on an authorized release.

### Saved-verb possibility in ordinary English

Saved verb statements and yes/no questions now accept might/might not, composing
possibility outside the predicate's negation. Twelve runtime/question/polarity
cases verify meaning scopes, musical boundaries and participant retention. A
singular-they case verifies the same scope through reference clarification. Perfect
forms and ambiguous may remain unsupported rather than losing their extra meaning.
The existing main saved-word preview uses this parser, so no separate UI path is
needed. Live-browser verification remains open.

### Saved adjective possibility in ordinary English

Saved adjective statements/questions now accept might be and might not be, with
possibility outside negation. Twelve cases verify scope, runtime, question contour
and bearer identity; a singular-they case exercises explicit reference resolution.
Missing copulas and perfect-tense forms remain rejected, preserving unsupported
meaning rather than dropping it. Existing English-preview regressions still pass.

### Saved-word examples and translator handoff

Saved-word cards provide syntax examples for declared verb roles and adjective
bearers, including negation, questions, possibility and supplied past forms. Each
example can populate the main translator through a one-time session-storage
handoff; the user then translates and clarifies roles normally. Definitions without
required outer roles do not advertise unsupported sentence examples. Tests verify
all generated examples parse and the handoff is consumed once. Module syntax
checks pass; browser navigation/focus behavior remains unverified.

## Builder authoring integration check

`tests/local_builder_authoring_test.mjs` runs the actual builder script with a DOM
adapter and real registry, role-link, and sentence modules. It exercises search,
ordered component selection, participant links, stale-definition rejection,
save/reload, and “Nora might not be stridebright.” to musical output. It verifies
the shared participant and modality-before-negation meaning. This is not a live
browser or listening test. The local release gate now passes 19/19 suites and
resolves 133 browser modules. Browser interaction and listening remain unverified.

The library button now says “Add to current compound,” accurately describing its
behavior; saving points users to supported sentence examples in the library.

### Compounds of saved compounds

The builder now provides an explicit “Clear draft and start another compound”
action, preserving the saved library and resetting old participant connections.
The authoring integration test builds a second adjective from the first saved
adjective, exports/imports its registry, and composes a sentence with uncertainty
and negation. It checks that all three participant requirements share Nora and
that the musical frames preserve both levels of nesting. The 19-suite local
release gate passes after this change. Live-browser/listening evidence remains
outstanding; this test uses a DOM adapter.
