#!/usr/bin/env ruby
# Add reviewed felt fear before its productive cause. Preserve earlier records.
require_relative 'lib/era_zero_validation'
require_relative 'lib/era_zero_compound_conventions'
V = EraZeroValidation
review = 'reviews/fear_conditions_2026_12_01.md'
migration = 'migrations/fear_conditions_2026_12_01.yaml'
dictionary = V.load_yaml('lexicon/compound_dictionary.yaml')
index = V.load_yaml('lexicon/english_sense_index.yaml')
reviews = V.load_yaml('reviews/gate4b_high_frequency_compounds_scored_candidates.yaml')
everyday = JSON.parse(File.read(File.join(V::ROOT,'lexicon/everyday_choices.json')))
prior = {'atomic_inventory_fingerprint'=>V.fingerprint(V.load_yaml('lexicon/all_atoms.yaml').fetch('atoms')),
  'compound_inventory_fingerprint'=>V.fingerprint(dictionary.fetch('entries')),
  'preserved_compound_ids'=>dictionary.fetch('entries').map { |e| e.fetch('compound_id') },
  'prior_sense_fingerprint'=>V.fingerprint(index.fetch('senses')),
  'preserved_sense_ids'=>index.fetch('senses').map { |e| e.fetch('sense_id') }}
base = dictionary.fetch('entries').find { |e| e.dig('conventional_meaning','sense_key')=='felt_self_condition' } or abort 'Missing felt foundation'
definition = 'The bound experiencer consciously feels fear: an emotional felt orientation toward a perceived threat. The perceived threat can be mistaken, imagined or unspecified; no actual danger or damage is asserted. This state does not by itself establish a true belief, a wish to escape, avoidance behavior, intensity, onset, cause, diagnosis or absence of other feelings. A specified feared object is a separate relationship. Polite hedging, an impersonal risk estimate and caution without felt fear are excluded.'
caused_definition = 'A cause productively brings about the bound experiencer\'s consciously felt fear. The exact fear dependency supplies that same experiencer\'s felt orientation toward perceived threat, without asserting real danger. ORI:211 supplies the operative dependence of this fear on the cause\'s contribution; this explicit convention makes that contribution causally productive rather than merely correlated or a necessary background. The cause need not be the feared object, a conscious agent, intentional or dangerous. No direct contact, mechanism, intensity, avoidance behavior or duration is asserted. The causal contribution and felt result remain together inside the event\'s ordered scopes.'
records = [
  {key:'felt_fear',code:92,title:'consciously felt fear',definition:definition,
   excludes:['Objective danger or damage without felt fear','Mere representation, caution or risk calculation without the feeling','A specified feared object, actual hazard, intention or avoidance inferred from the feeling','Polite afraid-that hedging or fear-to/that complements'],
   nodes:[{'node_id'=>'h','kind'=>'compound_ref','compound_id'=>base.fetch('compound_id'),'definition_version'=>base.fetch('definition_version')}],edges:[],
   slots:{'experiencer'=>['h','s-experiencer']},forms:[['afraid','adjective',['afraid']],['fearful','adjective',['fearful']]],
   example:'Nora is afraid.',near:'A sensor estimates a risk without any conscious feeling.',reuse:'Reuse this same bound feeling before adding a cause, feared object, intensity or relief.'},
  {key:'caused_felt_fear',code:93,title:'productive cause of consciously felt fear',definition:caused_definition,
   excludes:['A cause is present or precedes the feeling without producing it','An actual dangerous stimulus inferred from a subjective fear','The causal stimulus automatically identified as the feared object','A commanded, possible or negated causal episode asserted as accomplished'],
   slots:{'cause'=>['s-cause'],'experiencer'=>['q-fear','h','s-experiencer']},
   forms:[['frighten','verb',['frighten','frightens','frightened','frightening']],['scare','verb',['scare','scares','scared','scaring']]],
   example:'The closed hatch frightened Nora.',near:'Nora was already afraid for an unrelated reason when the hatch appeared.',reuse:'Reuse the exact causal episode before adding a mechanism, degree, duration or intended outcome.'}
]
added = {}; senses = []
records.each do |r|
  if r[:code]==93
    r[:nodes]=[{'node_id'=>'q-fear','kind'=>'compound_ref','compound_id'=>added.fetch('felt_fear'),'definition_version'=>'1.0.0'},
      {'node_id'=>'s-cause','kind'=>'slot','slot_name'=>'cause','slot_type'=>'entity'},
      {'node_id'=>'h','kind'=>'root','root_id'=>'ORI:211'}]
    r[:edges]=[{'type'=>'qualifies','from'=>'q-fear','to'=>'h'},{'type'=>'fills_role','from'=>'s-cause','to'=>'h','role'=>'cause'}]
  end
  convention={'profile'=>'EZLEX-1','sense_key'=>r[:key],'sound_code'=>r[:code],'added_definition'=>r[:definition],'excludes'=>r[:excludes]}
  payload={'architecture_version'=>'1.0','semantic_head'=>'h','nodes'=>r[:nodes],'edges'=>r[:edges],
    'lexical_constraints'=>['Every nested felt-self condition is anchored to the explicitly bound experiencer; never substitute the speaker.',
      'The lexical convention supplies the added feeling or productive-cause distinction; root adjacency alone does not entail it.',
      'Time, scope, grammatical negation, speech act, experiential quality and runtime 0/1/2 remain independent.'],
    'conventional_meaning'=>convention}
  digest=V.fingerprint(payload);id="CMP:#{digest[0,24]}";added[r[:key]]=id
  label=r[:code]==92 ? 'Feels fear toward a perceived threat; real danger is not asserted' : 'Brings about the experiencer\'s felt fear; the cause need not be dangerous'
  abort 'Existing everyday fear label differs' if everyday.key?(id) && everyday[id]!=label
  everyday[id]=label
  entry=payload.merge('compound_id'=>id,'content_digest'=>digest,'definition_version'=>'1.0.0','status'=>'approved','approval_date'=>'2026-12-01',
    'display_title'=>r[:title],'english_glosses'=>[r[:title]],'invariant_definition'=>r[:definition],
    'boundaries'=>{'includes'=>r[:definition],'excludes'=>r[:excludes].join('; ')},
    'collision_audit'=>"#{review}; convention #{r[:code]} adds the stated distinction with exact prior dependencies and explicit participant bindings.",
    'confidence'=>'high','approval_record'=>migration,
    'approval_basis'=>"Author semantic review under the user-directed translator completion goal; #{review}. Not independent linguistic validation or separate user approval of each definition.",
    'examples'=>{'ordinary'=>r[:example],'technical'=>payload['lexical_constraints'].join(' '),'future_compound'=>r[:reuse],'counterexample'=>r[:near]},
    'serialization'=>{'canonical_format'=>'EZC-JSON-1','content_digest'=>digest})
  old=dictionary['entries'].find { |e| e['compound_id']==id };abort 'Existing fear definition differs' if old && old!=entry
  dictionary['entries']<<entry unless old
  unless reviews['reviews'].any? { |e| e['compound_id']==id }
    candidates=[['explicit_felt_or_causal_convention','Reuse the exact felt foundation with bound participants and an audible added distinction.',[9,10,10,9,9,10,8,10],'winner'],
      ['danger_or_harm_alias','Actual danger and damage do not entail fear; fear does not entail actual danger.',[8,9,9,2,3,4,3,4],'rejected: subjective and objective meanings differ'],
      ['unmarked_root_or_runtime','Neither generic representation nor runtime state supplies the felt quality or productive causal relation.',[2,3,3,1,2,2,2,2],'rejected: missing meaning']].map do |key,reason,scores,decision|
      {'candidate_id'=>key,'direction'=>reason,'scores'=>V::SCORE_KEYS.zip(scores).to_h,'total'=>scores.sum,'decision'=>decision}
    end
    candidates.first['graph']=payload.slice('semantic_head','nodes','edges','conventional_meaning')
    reviews['reviews']<<{'compound_id'=>id,'display_title'=>r[:title],'current_choice_reason'=>"#{review}; scores are author judgments, not measured accuracy or independent validation.",'candidates'=>candidates,'recommendation'=>'approve explicit_felt_or_causal_convention','confidence'=>'high'}
  end
  r[:forms].each do |word,pos,forms|
    meaning={'lemma'=>word,'part_of_speech'=>pos,'sense_key'=>r[:key],'route'=>'compound','target_id'=>id,'definition'=>r[:definition]}
    sid="ENS:#{V.fingerprint(meaning)[0,24]}"
    sense=meaning.merge('sense_id'=>sid,'display_form'=>word,'surface_forms'=>forms,'selection_cues'=>[r[:example]],'excluded_readings'=>r[:excludes],
      'confidence'=>'high','controlled_input_allowed'=>false,'provenance'=>review)
    old=index['senses'].find { |s| s['sense_id']==sid };abort 'Existing fear sense differs' if old && old!=sense
    index['senses']<<sense unless old;senses<<sid
  end
end
EraZeroCompoundConventions.validate!(dictionary['entries'])
dictionary['entries'].sort_by! { |e| e['compound_id'] };dictionary['metadata']['entry_count']=dictionary['entries'].length
index['senses'].sort_by! { |s| [s['lemma'],s['sense_key'],s['sense_id']] }
V.write('lexicon/compound_dictionary.yaml',YAML.dump(dictionary));V.write('lexicon/english_sense_index.yaml',YAML.dump(index))
V.write('reviews/gate4b_high_frequency_compounds_scored_candidates.yaml',YAML.dump(reviews))
V.write('lexicon/everyday_choices.json',JSON.pretty_generate(everyday)+"\n")
unless File.exist?(File.join(V::ROOT,migration))
  V.write(migration,YAML.dump(prior.merge('authority'=>'User-directed translator-completion goal','review'=>review,'added_compounds'=>added,
    'added_sense_ids'=>senses,'new_convention_codes'=>[92,93],'atomic_meanings_changed'=>false,'existing_compound_meanings_changed'=>false)))
end
felt=records[0];caused=records[1]
routes=felt[:forms].map { |word,_,_| {pattern:word,predicate:added['felt_fear'],key:felt[:key],wording:"is #{word}",role:'experiencer',compoundSlots:felt[:slots],semanticNote:felt[:definition]} }
V.write('pages/fear_conditions.mjs',"// Generated reviewed definitions; exact prior dependencies and sounds are preserved.\nexport const FEAR_CONDITIONS = #{JSON.pretty_generate(routes)};\nexport const CAUSED_FEAR = #{JSON.pretty_generate({predicate:added['caused_felt_fear'],code:93,compoundSlots:caused[:slots],semanticNote:caused[:definition]})};\n")
puts JSON.pretty_generate(added)
