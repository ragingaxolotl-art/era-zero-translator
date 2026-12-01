# DBA translator first release

The broader translator remains unfinished. The [November 22 audit](../reports/full_language_music_audit_2026_11_22.md) documents current sentence failures, meaning-loss findings, mobile layout and musical efficiency; the [next-step plan](full-translator-next-steps.md) orders the remaining work. The successful first-release examples below do not establish arbitrary English or general recorded-audio recovery.

The subsequent [meaning and input-flow repair](../reports/meaning_reliability_2026_11_22.md) fixes the identified future/ability/negation fallback, adds the missing approved-love inverse and makes missing definitions and small-screen choices clearer. The original audit is preserved as evidence of the earlier build. Main sentence controls now distinguish a complete interpretation from verified independent score decoding.

The browser translator makes music from supported English sentences and from words you build yourself. It includes 324 canonical roots, 128 approved compounds and 620 indexed English senses. You can combine earlier compounds in the order you choose, mark the main meaning, and connect participants across the parts. Your definitions stay in your browser and can be exported and imported. [Open the translator](https://ragingaxolotl-art.github.io/era-zero-translator/) · [Open the compound builder](https://ragingaxolotl-art.github.io/era-zero-translator/compound-builder.html)

The field audit tests 51 inputs through the song controls, measures the sound of both arrangements and ranks the remaining bugs. [Field audit](../reports/translator_field_audit.md) · [Story and dialogue audit](../reports/story_readings.md)

December 1: **Nora is angry** and **The closed hatch angered Nora** now share a reusable felt-state definition, with the cause and experiencer kept distinct. If translator files fail to load, **Retry loading** retains your typed sentence. The [combined evidence and remaining limits](../reports/anger_startup_2026_12_01.md) distinguish supported examples from unfinished English and recorded-audio coverage.

December 1: **Both workers waited** and **Both children are angry** now describe the particular pair meant in context. **Not both workers waited** preserves a different negative meaning. If “both … did not” could mean either reading, the translator asks which you intend. See [pair examples and boundaries](../reports/contextual_pairs_2026_12_01.md).

December 1: **Nora kept the hatch closed until Mira arrived** and **Nora waited until Mira arrived** now preserve the interval up to arrival, leaving what happened afterward open. See [until examples and boundaries](../reports/bounded_until_2026_12_01.md).

## Try a sentence

- Enter “I swim.” Choose whether you mean a recurring practice, an unfolding action, or one narrated episode. The choice affects the performed meaning.
- Enter “Pip carries the heavy box to Ada.” Choose the carrying viewpoint, whether Ada is the destination or receives custody, and what standard makes the box heavy.
- Enter “Pip helps Ada.” Select the active-care reading if Pip is protecting, nurturing or sustaining Ada. For a different kind of help, use the builder. Switching Pip and Ada exchanges the two roles in the music.
- Enter “A curious child.” The analyzer singles out the adjective. For the reading in which a particular child wants to know about something, supply a topic, for example “The child is curious about the map.” The translator asks you to confirm that reading.

Nouns and proper names can have phonemic labels. A verb or adjective needs a meaning. Runtime endings [0], [1], and [2] are independent of the trits in the dictionary address. You can negate an assertion at any runtime. Use neutral references with a specified referent in the supported pronoun constructions.

## States, actions and adjectives in a sentence

Try **The gate was open**, **The gate stayed open**, and **Mira kept the gate open**. The first describes passability. The second says it continued through an interval. The third gives Mira responsibility for maintaining it. Change the gate to a hatch and try **Nora kept the hatch shut**. **Available** has a reading in which a resource is accessible and ready for the relevant use. For an ambiguous resource the translator lets you select that reading.

**Push** describes directed contact pressure and leaves the outcome open. **Lift** and **lower** reuse one physical displacement meaning with opposite vertical directions. Each takes an actor and a target.

**Pull**, **release**, **fall** and **drop** now have distinct physical meanings. Try **Nora pulled the full box**, **The empty bottle fell**, or **Please do not drop the box**. Dropping reuses release and falling; releasing alone does not imply movement. **Empty** and **full** describe relevant physical contents under a contextual capacity criterion. Abstract uses ask for clarification. [Vocabulary and sentence evidence](../reports/physical_vocabulary_2026_11_22.md)

Try **The curious child waited** and choose the child's inclination to find things out. **The resumed stream waited** describes which stream waited. Likewise **The hungry child lifted the closed box** attaches hunger to the child and closure to the box. **The child is curious about the map** keeps its existing topic-specific reading.

A saved adjective can describe a subject or an object in the supported story constructions. Build it with a **bearer** role to bind that role to the noun. If its definition needs another independent participant, the translator asks who fills that role. Nested saved definitions reuse the connections you supplied in the builder. The musical listener uses the same exported definition library. [Sentence and music checks](../tests/state_adjective_sentences_test.mjs)

## Put a line into a song

Enter “We have found the program. We need to delete it.” Choose **Play whole passage** to hear the reading or **Add to song** to keep it. Add another supported line, then use **Play song** or **Download song MIDI**. “We” identifies the speaker’s group. “It” refers to the stored program that group found. The second clause places erasure under necessity. The discovery uses the existing generalized reading of a completed change in the finder’s representation of the target. The passage grammar is a draft. Run `node tests/song_lines_test.mjs` to check the MIDI-only inverse, changed actors, runtime endings and assembled song.

Deletion also works across the supported sentence patterns: **Nora deleted the file**, **The routine is deleting the records**, **We cannot delete the backup**, and **We found the program. We deleted it**. The last example keeps the same program across both clauses. A potentially non-information target asks for clarification. This extends the existing erasure structure without adding or changing dictionary roots. [Evidence and remaining limits](../reports/information_erasure_2026_11_22.md)

Try **Nora copied the file** or **We need to copy the record**. The copy is a distinct stored item; this operation does not remove its source. For **Nora remembers Mira**, select **Bring it back to mind** only if you mean mental retrieval. Keeping a memory over time and learning something new are different meanings. Commands can address named targets, including **Recall Mira**. [Copying and retrieval checks](../reports/information_vocabulary_2026_11_22.md)

In **Your song**, choose **Compact chords** or **Original melody** before playing or downloading. Compact chords voice each complete root’s family opening with three notes and its address with three notes in separate pitch ranges. The upper voice carries the runtime ending over two held tones. Names, grammar frames and speech-act contours retain their original melodies. The chord reader can expand a solo MIDI performance back to its original pitches, durations and rests. `node tests/compact_song_chords_test.mjs` checks all 324 roots and all three endings. Mixed recordings and room playback require separate listening tests.

Beside the sentence box, **Hear “care” in chords** and **Hear as a melody** play the same root. In **Your song**, choose an arrangement and press **Hear first root** for an immediate comparison using your own line. **Play song** and **Download song MIDI** use the arrangement shown. The timing beneath the selector gives both durations and the first chord’s position. Sentence openings can introduce names and participants before the first dictionary root. Joined roots inside a compound also receive their two chords.

Each line keeps its original phrase contours. A two-beat rest separates successive lines. The song list is saved in this browser. Dictionary previews identify individual entries. The song action appears once a complete line has been scored.

## Make a missing word

1. Enter your sentence and follow **Find or build this meaning** beside the missing word. Search for existing meanings first.
2. Choose the ordered parts and the main meaning. Enter what the new word means. For a verb, enter its base, third-person and past forms.
3. Add the participants the meaning requires. Use **Review participant connections** when an inner part and the whole describe the same participant.
4. Save and choose **Return to your sentence**. Translate, choose any participant roles that need clarification, and play the music. **Download MIDI** saves the performance. **Save meaning and definitions** includes the sentence and vocabulary needed to interpret it.

A saved word also appears as a component for the next word you build. The builder offers example sentences for verbs with participant roles and adjectives with a bearer.

## What was verified

In a browser, a new movement verb survived reloading. A second word reused that verb as an adjective and shared its mover. “Kira patternstrode. [0]” produced 165 scheduled tones with one mover and a past-time frame. “Nora might not be lifestriding. [2]” scheduled 280 tones with the nested adjective, possibility and negation. Editing the sentence cleared the old result. Play and Stop were exercised with Web Audio.

A second browser walkthrough started with “The routine opened the path,” a line from the Still Room manuscript. Its missing verb led to the builder. We defined one communication sense of *open* from completed distinct actualization and active shared channel. Returning to the original sentence preserved the routine as actor, the path as target, and past time. Playback scheduled 160 tones. This was a worked interpretation of one story line. [Story source](https://github.com/ragingaxolotl-art/cyber-pet-lore/blob/main/sources/haven-stories/still/manuscript.md)

Automated checks exercise MIDI note and timing contrasts, role reversal, nested meanings, JSON library export/import and the exact bytes supplied to export controls. An earlier browser session could not save downloads on that device. The November 22 repair and vocabulary checks subsequently downloaded actual song MIDI in fresh Chromium contexts and independently decoded it; physical iOS/Safari remains unverified. Dated regression evidence is linked from the repair and vocabulary reports above. [Earlier compound tests](../reports/local_compound_release.json) · [Earlier translator tests](../reports/translator_completion_regression.json)

## Remaining limits

English support is construction-based. New definitions extend the vocabulary available in those constructions. Arbitrary multi-clause prose, unrestricted plural reference, and many adjective–noun fragments still need more grammar. The site shows partial dictionary readings when it cannot compose a whole sentence. The first release covers text to meaning to music. Recovery from a speaker-to-microphone recording and wider independent English testing remain future work. [Project history and original completion plan](translator-completion.md)

Physical holding update: hold/holds/held/holding reuse the exact foundation already used by release/drop; no new compound or sound. See [evidence and boundaries](../reports/physical_holding_2026_11_22.md).
