#!/usr/bin/env ruby
# Add one explicit English reading of an existing, unchanged mental-state root.
# This is distinct from the earlier remember/recall retrieval transition.
require_relative 'lib/era_zero_validation'
V = EraZeroValidation
index_path = 'lexicon/english_sense_index.yaml'
migration_path = 'migrations/retained_memory_2026_11_30.yaml'
index = V.load_yaml(index_path)
atoms = V.load_yaml('lexicon/all_atoms.yaml').fetch('atoms')
root = atoms.find { |atom| atom['canonical_id'] == 'MIN:010' }
abort 'Persistent target representation must already be canonical' unless root && root['status'] == 'canonical'
payload = {'lemma' => 'remember', 'part_of_speech' => 'verb',
  'sense_key' => 'retained_mental_representation', 'route' => 'atom',
  'target_id' => 'MIN:010', 'definition' => root.fetch('core_definition')}
identity = "ENS:#{V.fingerprint(payload)[0,24]}"
sense = payload.merge('sense_id' => identity, 'display_form' => 'remember',
  'surface_forms' => %w[remember remembers remembered remembering],
  'selection_cues' => ['Retain a mental representation across cognitive episodes', 'The program remembers the route.'],
  'excluded_readings' => ['Bringing a latent representation back to mind',
    'Truth or accuracy of the representation', 'Remembering to perform a future action',
    'External data retention without a mental representation', 'A representation of the cognizer itself'],
  'confidence' => 'high', 'controlled_input_allowed' => false,
  'provenance' => 'reviews/retained_memory_2026_11_30.md')
old = index['senses'].find { |entry| entry['sense_id'] == identity }
abort 'Existing memory sense differs' if old && old != sense
before = index['senses'].reject { |entry| entry['sense_id'] == identity }
migration = {'date' => '2026-11-30',
  'basis' => 'Author semantic review under the user-directed translator completion goal. Exact reuse of canonical MIN:010, with an explicit ordinary-language reading choice; no new root or compound approval is implied.',
  'review' => 'reviews/retained_memory_2026_11_30.md',
  'atomic_inventory_fingerprint' => V.fingerprint(atoms),
  'compound_inventory_fingerprint' => V.fingerprint(V.load_yaml('lexicon/compound_dictionary.yaml').fetch('entries')),
  'preserved_compound_ids' => V.load_yaml('lexicon/compound_dictionary.yaml').fetch('entries').map { |entry| entry.fetch('compound_id') },
  'prior_sense_fingerprint' => V.fingerprint(before),
  'preserved_sense_ids' => before.map { |entry| entry.fetch('sense_id') },
  'added_sense_id' => identity, 'reused_root' => 'MIN:010'}
existing = File.join(V::ROOT, migration_path)
abort 'Existing memory migration differs' if File.exist?(existing) && V.load_yaml(migration_path) != migration
index['senses'] << sense unless old
File.write(File.join(V::ROOT, index_path), YAML.dump(index))
File.write(existing, YAML.dump(migration))
puts "Added or verified #{identity}; earlier senses, roots and compounds unchanged."
