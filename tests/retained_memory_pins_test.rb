require_relative '../tools/lib/era_zero_validation'
V = EraZeroValidation
m = V.load_yaml('migrations/retained_memory_2026_11_30.yaml')
atoms = V.load_yaml('lexicon/all_atoms.yaml').fetch('atoms')
compounds = V.load_yaml('lexicon/compound_dictionary.yaml').fetch('entries')
senses = V.load_yaml('lexicon/english_sense_index.yaml').fetch('senses')
old = senses.select { |s| m.fetch('preserved_sense_ids').include?(s.fetch('sense_id')) }
abort 'Earlier senses changed' unless V.fingerprint(old) == m.fetch('prior_sense_fingerprint')
abort 'Roots changed' unless V.fingerprint(atoms) == m.fetch('atomic_inventory_fingerprint')
prior_compounds = compounds.select { |entry| m.fetch('preserved_compound_ids').include?(entry.fetch('compound_id')) }
abort 'Earlier compounds changed' unless V.fingerprint(prior_compounds) == m.fetch('compound_inventory_fingerprint')
sense = senses.find { |s| s['sense_id'] == m.fetch('added_sense_id') }
root = atoms.find { |a| a['canonical_id'] == 'MIN:010' }
abort 'Memory must reuse the exact canonical meaning' unless sense && sense.values_at('route','target_id','definition') == ['atom','MIN:010',root.fetch('core_definition')]
puts "PASS #{old.length} earlier senses, #{atoms.length} roots and #{compounds.length} compounds unchanged; memory reuses exact MIN:010."
