// A short glossary of the collecting words, so they never get muddled.
import { MASTERY } from "../game/museum";
import { Modal } from "./common";
import { TierGem } from "./Collection";

const WORDS: [string, string][] = [
  ["Crystal", "One mineral in one shape and one colour, like a Pale Ruby Quartz Prism. There are 2,000,000, and with the 50 mutations 102,000,000 forms."],
  ["Mineral", "What the crystal is made of. Each pair of ores makes one. 250 in all, 8,000 crystals each (408,000 forms counting mutations)."],
  ["Shape", "How the crystal grew: Prism, Cube, Halo and so on. 40 shapes."],
  ["Colour", "Set by the trace element you forge with. 40 colours, five per trace element."],
  ["Tone", "A shade of a colour: Pure, Pale, Dusky, Misty or Vivid. 40 colours × 5 tones = 200."],
  ["Variant", "A rare finish on a crystal: Silver, Gold or Rainbow, and a Shiny version of each. 8 counting Normal."],
  ["Mutation", "A strange extra effect that sometimes appears, like Frosted or Hollow. 50 kinds."],
  ["Form", "One variant with one mutation (or none). Every crystal and seed has 8 × 51 = 408 forms."],
  ["Deep Press", "A Forge setting that crushes the same ores into a rarer sister mineral. Opens at rank 6."],
  ["Found / total found", "Found means you've had it at least once. Total found counts every copy you ever grew."],
  ["Hall", "A family of minerals in the Collection, like Silica or Oxides. 11 halls."],
  ["Copy", "A crystal you're holding in your Inventory. Copies can be fused, melted, cut or brewed. Using them never changes your Codex."],
  ["Potion", "Brewed in the Lab from spare copies and shards. Boosts odds for a number of forges: Minor ×1.5, Strong ×2, Grand ×3."],
  ["Mastery tier", "How far through something you are: Bronze to Prismatic. Find more to climb. Each hall's tier gives a bonus."],
];

export function Glossary({ onClose }: { onClose: () => void }) {
  return (
    <Modal onClose={onClose} title="What the words mean">
      <div className="glossary">
        {WORDS.map(([w, d]) => <div key={w} className="gl-row"><b>{w}</b><span>{d}</span></div>)}
      </div>
      <div className="label" style={{ marginTop: 14 }}>Mastery tiers</div>
      <div className="gl-tiers">{MASTERY.map((t, i) => <span key={i} style={{ color: t.color }}><TierGem tier={i} size={12} />{t.name}</span>)}</div>
    </Modal>
  );
}
