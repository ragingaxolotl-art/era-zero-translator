require_relative '../tools/lib/era_zero_validation'
V = EraZeroValidation
m = V.load_yaml('migrations/fear_conditions_2026_12_01.yaml')
atoms = V.load_yaml('lexicon/all_atoms.yaml').fetch('atoms')
compounds = V.load_yaml('lexicon/compound_dictionary.yaml').fetch('entries')
senses = V.load_yaml('lexicon/english_sense_index.yaml').fetch('senses')
old_senses=senses.select { |s| m.fetch('preserved_sense_ids').include?(s.fetch('sense_id')) }
old_compounds=compounds.select { |c| m.fetch('preserved_compound_ids').include?(c.fetch('compound_id')) }
abort 'Earlier English senses changed' unless V.fingerprint(old_senses)==m.fetch('prior_sense_fingerprint')
abort 'Canonical roots changed' unless V.fingerprint(atoms)==m.fetch('atomic_inventory_fingerprint')
abort 'Earlier compounds changed' unless V.fingerprint(old_compounds)==m.fetch('compound_inventory_fingerprint')
fear=compounds.find { |c| c['compound_id']==m.fetch('added_compounds').fetch('felt_fear') }
cause=compounds.find { |c| c['compound_id']==m.fetch('added_compounds').fetch('caused_felt_fear') }
abort 'Fear must reuse the earlier felt foundation' unless fear['nodes'].length==1 && old_compounds.any? { |c| c['compound_id']==fear['nodes'][0]['compound_id'] && c.dig('conventional_meaning','sense_key')=='felt_self_condition' }
abort 'Cause must reuse fear at its exact version' unless cause['nodes'].any? { |n| n.values_at('compound_id','definition_version')==[fear['compound_id'],fear['definition_version']] }
puts "PASS #{old_senses.length} earlier senses, #{atoms.length} roots and #{old_compounds.length} compounds unchanged; fear precedes its productive cause."
