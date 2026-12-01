#!/usr/bin/env ruby
# frozen_string_literal: true

require "fileutils"
require "json"
require "uri"
require "yaml"
require_relative "lib/era_zero_validation"
require_relative "lib/era_zero_general_english"
require_relative "lib/era_zero_renderer"
require_relative "lib/era_zero_presentation"
require_relative "lib/era_zero_browser_compounds"

release_date = "2026-11-23"
root = EraZeroValidation::ROOT
pages = File.join(root, "pages")
data_dir = File.join(pages, "data")
resolution_dir = File.join(data_dir, "resolutions")
FileUtils.mkdir_p(resolution_dir)

startup_recovery = File.read(File.join(root, "app/browser/startup_recovery.js"))
index_html = File.read(File.join(root, "app/public/index.html"))
  .gsub('href="/"', 'href="./"')
  .gsub('href="/styles.css?v=1.15.0"', 'href="./styles.css?v=1.52.0"')
  .gsub('<script src="/app.js?v=1.15.0" defer></script>', "<script id=\"translatorStartupRecovery\">#{startup_recovery}</script>\n<script id=\"translatorModule\" type=\"module\" src=\"./app.js?v=1.52.0\"></script>")
  .sub('<button id="analyzeButton" class="primary">', '<button id="retryEngine" type="button" hidden>Retry loading</button><button id="analyzeButton" class="primary" disabled aria-describedby="serviceStatus">')
  .sub('id="serviceStatus"', 'id="serviceStatus" role="status" aria-live="polite"')
  .sub('    <nav class="app-tabs"', "    <p><a href=\"./compound-builder.html\">Build and save your own compounds →</a></p>\n    <nav class=\"app-tabs\"")
  .gsub('Canonical engine ready', 'Loading canonical browser engine')
  .sub('Use an ordinary sentence. The translator infers intent and state, asks only when your wording has more than one real meaning, and produces canonical Era Zero notation.', 'Write a sentence, choose the intended meaning, and play it as Era Zero music. You can build a missing verb or adjective from words you already have.')
  .sub('Every resolution round-trips exactly', 'MIDI and meaning exports')
  .gsub('Local workbench for', 'Browser workbench for')
  .gsub('DBA Era Zero · Local canonical translator', 'DBA Era Zero · Canonical browser translator')
index_html = index_html
  .sub('<button data-example="I am leaving home now.">', [
    '<button data-example="We need to resolve the redundancy error.">redundancy error</button>',
    '<button data-example="We have found the program. We need to delete it.">found the program</button>',
    '<button data-example="I am leaving home now.">'
  ].join("\n            "))
  .sub('<p class="eyebrow">Interpretation</p><h2 id="resultTitle">Candidate meanings</h2>', '<p class="eyebrow">Interpretation</p><h2 id="resultTitle">Your translation</h2>')
  .sub('<p class="eyebrow">Canonical result</p>', '<p class="eyebrow" id="resultScope">Translation</p>')
  .sub('<button id="hearTranslation"', '<button id="addSentenceToSong" type="button" hidden>Add to song</button><button id="playEntryChords" type="button">Play compact chords</button><button id="hearTranslation"')
  .sub('          <div class="examples"', File.read(File.join(root, "app/browser/chord_preview.html")) + '          <div class="examples"')
  .sub('      <section class="conversation', File.read(File.join(root, "app/browser/song_editor.html")) + '      <section class="conversation')
  .sub('The current performance sounds the ordered approved concepts in each English sentence. Function words and participant pronouns guide interpretation but do not receive invented roots.', 'Supported conversation lines play as complete sentences. The recorded demo and keyed story adaptations identify the concept motifs they use.')
File.write(File.join(pages, "index.html"), index_html)
FileUtils.cp(File.join(root, "app/public/styles.css"), File.join(pages, "styles.css"))
File.write(File.join(pages, ".nojekyll"), "")
FileUtils.cp(File.join(root, "docs/LOVE_ATLAS_ENTRY.html"), File.join(pages, "love.html"))
%w[rig.json head/base.json eyes/happy.json eyes/sad.json eyes/angry.json mouth/sounds.json].each do |relative|
  destination = File.join(pages, "visemes", relative)
  FileUtils.mkdir_p(File.dirname(destination))
  FileUtils.cp(File.join(root, "visemes", relative), destination)
end

senses = EraZeroValidation.load_yaml("lexicon/english_sense_index.yaml").fetch("senses")
game_story_senses = EraZeroValidation.load_yaml("lexicon/game_story_surface_routes.yaml").fetch("senses")
atoms = EraZeroValidation.load_yaml("lexicon/all_atoms.yaml").fetch("atoms")
compounds = EraZeroValidation.load_yaml("lexicon/compound_dictionary.yaml").fetch("entries")
plain_english = EraZeroValidation.load_yaml("lexicon/plain_english_index.yaml")
# The listener shares these dictionary definitions, never the source sentence.
compound_by_id = compounds.to_h { |compound| [compound.fetch("compound_id"), compound] }
compound_plans = EraZeroBrowserCompounds.plans(compounds)
def story_sound(entry, plans)
  # Binding order follows the renderer. A graph may list its qualifiers in a different order.
  nodes = entry.fetch("nodes").to_h { |node| [node.fetch("node_id"), node] }
  order = plans.fetch(entry.fetch("compound_id")).fetch("unbound_components").map { |c| c.fetch("path").first }.chunk(&:itself).map(&:first)
  raise "Story sound needs a single ordered head and complete components" unless order.last == entry.fetch("semantic_head") && order.sort == nodes.keys.sort
  { "id" => entry.fetch("compound_id"), "code" => entry.fetch("conventional_meaning").fetch("sound_code"),
    "parts" => order.map { |part| node = nodes.fetch(part); node["compound_id"] || node.fetch("root_id") } }
end
story_words = JSON.parse(File.read(File.join(root, "lexicon/story_compound_batch.json"))).map do |word|
  entry = compounds.find { |item| item.fetch("display_title") == word.fetch("title") } or raise "Missing story compound"
  raise "Story word convention differs from dictionary" unless word.fetch("code") == entry.fetch("conventional_meaning").fetch("sound_code")
  word.slice("word", "code", "example", "near").merge(story_sound(entry, compound_plans))
end
known = story_words.to_h { |word| [word.fetch("id"), true] }
dependencies = []
pending = story_words.flat_map { |word| word.fetch("parts") }
until pending.empty?
  id = pending.shift
  next unless compound_by_id.key?(id) && !known[id]
  sound = story_sound(compound_by_id.fetch(id), compound_plans)
  known[id] = true
  dependencies << sound
  pending.concat(sound.fetch("parts"))
end
File.write(File.join(pages, "story_words.mjs"), "// Generated by tools/build_pages_release.rb from the reviewed dictionary.\nexport const storyWords = " + JSON.pretty_generate(story_words) + ";\nexport const storyDependencies = " + JSON.pretty_generate(dependencies) + ";\n")
recognition_audio = EraZeroValidation.load_yaml("spec/recognition_audio_1.0.yaml")
lexical_pos_audit = EraZeroValidation.load_yaml("lexicon/lexical_pos_audit.yaml")
lore_conversations = JSON.parse(File.read(File.join(root, "examples/lore_conversation_presets.json")))
allowed = senses.select { |sense| sense["controlled_input_allowed"] == true && %w[atom compound].include?(sense["route"]) }
canonical_by_target = allowed.group_by { |sense| sense.fetch("target_id") }.transform_values do |items|
  items.sort_by { |sense| [sense.fetch("sense_key") !~ /canonical_/, sense.fetch("sense_id")] }.first
end

translator = EraZeroGeneralEnglish::Translator.new
acts = %w[assertion question command definition possibility]
resolution_files = {}
required_roles = {}

canonical_by_target.sort.each do |target_id, sense|
  roles = if sense.fetch("route") == "compound"
            EraZeroRenderer.required_compound_roles(compound_by_id.fetch(target_id), compounds: compound_by_id)
          else
            []
          end
  required_roles[target_id] = roles
  next unless roles.empty?

  variants = {}
  acts.each do |act|
    [0, 1, 2].each do |state|
      result = translator.resolve(sense.fetch("lemma"), sense_id: sense.fetch("sense_id"), runtime_state: state, speech_act: act)
      raise "resolution failed for #{target_id} #{act} #{state}" unless result["status"] == "resolved" && result["round_trip_equal"]
      result["presentation_manifest"] = EraZeroPresentation.manifest(result.fetch("formal"))
      variants["#{act}:#{state}"] = result
    end
  end
  filename = "#{target_id.tr(':', '_').downcase}.json"
  File.write(File.join(resolution_dir, filename), JSON.generate({ "target_id" => target_id, "variants" => variants }))
  resolution_files[target_id] = "./data/resolutions/#{filename}"
end

browser_index = {
  "format" => "EZ-WEB-1", "version" => "1.0.0", "generated" => release_date,
  "counts" => { "atoms" => 324, "compounds" => compounds.length, "senses" => senses.length, "lemmas" => senses.map { |s| s["lemma"].downcase }.uniq.length, "gaps" => senses.count { |s| s["route"] == "gap" }, "plain_language_entries" => plain_english.fetch("entries").length },
  "senses" => senses,
  "game_story_senses" => game_story_senses,
  "everyday_choices" => JSON.parse(File.read(File.join(root, "lexicon/everyday_choices.json"))),
  "plain_english" => plain_english,
  "recognition_audio" => recognition_audio,
  "lexical_pos_audit" => lexical_pos_audit,
  "lore_conversations" => lore_conversations,
  "atoms" => atoms,
  "compounds" => compounds,
  "compound_plans" => compound_plans,
  "controlled" => allowed.map { |sense| sense.slice("sense_id", "lemma", "route", "target_id") },
  "required_roles" => required_roles,
  "resolution_files" => resolution_files,
  "game_story_profile" => {
    "version" => "0.1.0",
    "surface_routes" => game_story_senses.length,
    "canonical_semantic_changes" => 0,
    "note" => "Generalized routes disclose lost detail; unknown predicates remain unresolved; nouns may retain nonsemantic EZNAME labels."
  },
  "online_scope" => {
    "direct_targets" => resolution_files.length,
    "slotted_compounds" => required_roles.count { |_id, roles| !roles.empty? },
    "note" => "Static templates resolve atoms and closed compounds. Reviewed browser sentence constructions bind open slots through compiled plans; advanced controlled role binding remains available in the local Ruby API."
  }
}
File.write(File.join(data_dir, "index.json"), JSON.generate(browser_index))
# Keep preview vocabulary outside the canonical dictionary and counts.
foundation_candidates = EraZeroValidation.load_yaml("reviews/foundation_extension_candidates.json")
EraZeroFoundations.validate!(foundation_candidates.fetch("records"), allow_draft: true)
File.write(File.join(data_dir, "foundation_candidates.json"), JSON.generate(foundation_candidates))
cognitive_candidates = EraZeroValidation.load_yaml("reviews/cognitive_foundation_candidates.json")
preview_candidates = foundation_candidates.merge("records" => foundation_candidates.fetch("records") + cognitive_candidates.fetch("records"))
EraZeroFoundations.validate!(preview_candidates.fetch("records"), allow_draft: true)
File.write(File.join(data_dir, "foundation_preview_candidates.json"), JSON.generate(preview_candidates))


document_extensions = %w[.md .yaml .yml .json .jsonl .txt .svg .mid]
document_directories = %w[docs spec lexicon migrations reviews reports tests examples extraction visemes]
document_paths = document_directories.flat_map do |directory|
  Dir.glob(File.join(root, directory, "**", "*"))
end.select { |path| File.file?(path) && document_extensions.include?(File.extname(path).downcase) }
document_paths.concat(%w[README.md README_TRANSLATOR.md semantic_authority_status.md gate3_withdrawal_record.md canonical_claims.yaml superseded_claims.yaml unresolved_issues.yaml conflict_report.md].map { |path| File.join(root, path) })
document_paths.select! { |path| File.file?(path) }
document_paths.uniq!
category_for = lambda do |relative|
  case relative
  when %r{\Adocs/}, /README/, /semantic_authority_status/, /gate3_withdrawal/ then "Core documentation"
  when %r{\Aspec/} then "Specifications"
  when %r{\Alexicon/} then "Lexicons and authority"
  when %r{\Amigrations/} then "Migrations and approvals"
  when %r{\Areviews/} then "Semantic reviews"
  when %r{\Areports/} then "Validation reports"
  when %r{\Atests/} then "Test evidence"
  when %r{\Aexamples/} then "Examples and presentation"
  when %r{\Aextraction/}, /claims/, /conflict_report/ then "Source extraction"
  else "Project records"
  end
end
documents = document_paths.map do |absolute|
  relative = absolute.delete_prefix("#{root}/")
  encoded = relative.split("/").map { |segment| URI.encode_www_form_component(segment) }.join("/")
  {
    "title" => File.basename(relative, File.extname(relative)).tr("_-", " ").split.map(&:capitalize).join(" "),
    "path" => relative,
    "category" => category_for.call(relative),
    "format" => File.extname(relative).delete_prefix(".").upcase,
    "bytes" => File.size(absolute),
    "url" => "https://github.com/ragingaxolotl-art/era-zero-translator/blob/main/#{encoded}"
  }
end.sort_by { |entry| [entry.fetch("category"), entry.fetch("path")] }
document_manifest = {
  "format" => "EZ-DOCUMENT-MANIFEST-1",
  "generated" => release_date,
  "count" => documents.length,
  "categories" => documents.map { |entry| entry.fetch("category") }.uniq,
  "sources" => [
    { "title" => "Original shared conversation", "detail" => "313 decoded source nodes · 129 visible turns · SHA-256 5a89af8c…2475", "url" => "https://chatgpt.com/share/6a666bd1-8ba4-83ea-90f9-b85db783af13" },
    { "title" => "Integrated DBA ERA 0 Language document", "detail" => "Human-readable long-form standard and milestone history", "url" => "https://docs.google.com/document/d/1btnSrT37YJt1aD4gXGtJBO8e3ZRG6COYmFLaRkykHA8/edit?tab=t.0" },
    { "title" => "Versioned machine authority", "detail" => "Canonical YAML, migrations, semantic reviews, regression evidence, and Git history", "url" => "https://github.com/ragingaxolotl-art/era-zero-translator" }
  ],
  "documents" => documents
}
File.write(File.join(data_dir, "documents.json"), JSON.generate(document_manifest))

puts "Built GitHub Pages release: #{senses.length} senses, #{resolution_files.length} directly resolvable targets, #{required_roles.count { |_id, roles| !roles.empty? }} slotted compounds, #{documents.length} documents"
