#!/usr/bin/env ruby
# Surface vocabulary for the existing physical comparison grammar, not new roots.
require_relative 'lib/era_zero_validation'
V = EraZeroValidation
path='lexicon/english_sense_index.yaml'
migration_path='migrations/width_comparison_2026_12_01.yaml'
review='reviews/width_comparison_2026_12_01.md'
index=V.load_yaml(path)
everyday=JSON.parse(File.read(File.join(V::ROOT,'lexicon/everyday_choices.json')))
before=V.fingerprint(index.fetch('senses'))
preserved=index.fetch('senses').map { |s| s.fetch('sense_id') }
forms={
  'wider'=>['physical_width','greater_than','physical width','greater','length, area, volume, figurative scope, opportunity or permission'],
  'narrower'=>['physical_width','less_than','physical width','less','length, area, volume, figurative scope, opportunity or permission']
}
added=[]
forms.each do |word,(dimension,relation,property,direction,other)|
  definition="The bound bearer's #{property} is strictly #{direction} than that of the bound comparison participant in the selected context. Both ordered participants are required, with contextually relevant width axes and cross-sections. No numeric measurement, difference magnitude, contextual #{word == 'wider' ? 'wide' : 'narrow'} threshold or persistence is asserted. Negation scopes this strict comparison and allows equality; it is not the opposite strict comparison. Runtime 0/1/2 remains independent of comparison, time and negation."
  payload={'lemma'=>word,'part_of_speech'=>'adjective','sense_key'=>"physical_#{dimension}_#{relation}_comparative",'route'=>'semantic_ir','definition'=>definition}
  record=payload.merge('sense_id'=>"ENS:#{V.fingerprint(payload)[0,24]}",'display_form'=>word,'surface_forms'=>[word],
    'selection_cues'=>["The cup is #{word} than the plate.","Selected #{property} comparison between two participants"],
    'excluded_readings'=>[other,'Absolute state, numerical difference, degree modifier, superlative, or missing comparison participant'],
    'confidence'=>'high','controlled_input_allowed'=>false,'provenance'=>review)
  old=index['senses'].find { |s| s['sense_id']==record['sense_id'] }
  abort "Existing comparative sense differs: #{word}" if old && old!=record
  index['senses']<<record unless old
  label = word == 'wider' ? 'Greater physical width than the comparison participant' : 'Less physical width than the comparison participant'
  abort 'Existing width comparison label differs' if everyday.key?(record['sense_id']) && everyday[record['sense_id']] != label
  everyday[record['sense_id']] = label
  added<<record.fetch('sense_id')
end
index['senses'].sort_by! { |s| [s.fetch('lemma'),s.fetch('sense_key'),s.fetch('sense_id')] }
unless File.exist?(File.join(V::ROOT,migration_path))
  V.write(migration_path,YAML.dump({'date'=>'2026-12-01','status'=>'applied','review'=>review,
    'authority'=>'Author review under the user-directed translator completion goal; not independent linguistic validation.',
    'source'=>{'path'=>path,'before_fingerprint'=>before,'preserved_ids'=>preserved},'added_senses'=>added,
    'atomic_inventory_fingerprint'=>V.fingerprint(V.load_yaml('lexicon/all_atoms.yaml').fetch('atoms')),
    'preserved_compound_ids'=>V.load_yaml('lexicon/compound_dictionary.yaml').fetch('entries').map { |entry| entry.fetch('compound_id') },
    'compound_fingerprint'=>V.fingerprint(V.load_yaml('lexicon/compound_dictionary.yaml').fetch('entries'))}))
end
V.write(path,YAML.dump(index))
V.write('lexicon/everyday_choices.json',JSON.pretty_generate(everyday)+"\n")
puts "Indexed #{added.length} physical width comparative forms; comparison dimension code 4 extends the existing grammar."
