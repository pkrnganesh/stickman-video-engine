# Ramayana: Visual Bible (cast, sets, props)

Everything here extends the existing engine:
- the rig: `src/Character.tsx` (`Look`, 12 poses, 8 expressions)
- sets: `src/Backgrounds.tsx` and `src/Sets2.tsx`
- props: `src/Props.tsx` and `src/Props2.tsx`

Nothing has been coded yet. These are specs, and the engine work is sized in `animation_upgrades.md`.

**Design rule:** every look is built from the channel's own rig and Valmiki's descriptions. Nothing is traced from or "inspired by" a TV serial, film, comic or other channel. Keep the ink line (`C.ink`, stroke 4), the paper palette and the round-head stickman proportions, so the series looks like *this channel*.

---

## 1. Rig extensions (new `Look` fields)

The current `Look` has `skin, hair, hairColor, glasses, mustache, outfit, color, tie, kid, sleeves, grin`. Proposed additions, all optional, so `lego.ts` and `jensen.ts` render unchanged:

```ts
export type Hair = /* existing */ | "jata" | "jataLong" | "braid" | "wild" | "topknot";
export type Outfit = /* existing */ | "dhoti" | "saree" | "valkala" | "armor" | "robe" | "loincloth";

export type Look = {
  // ...existing fields...
  species?: "human" | "vanara" | "bear" | "rakshasa";   // switches head + extras
  lower?: string;          // dhoti / saree / skirt colour (`color` stays the upper body)
  border?: string;         // zari border on dhoti/saree hem, default gold #d9a93a
  angavastram?: string;    // shoulder cloth: diagonal sash + hanging tail that sways
  crown?: "kirita" | "mukuta" | "diadem" | "rakshasa";  // tall / domed / thin band / spiked
  beard?: "short" | "long" | "white" | "forked";
  tilak?: "U" | "tripundra" | "bindi";
  jewels?: 0 | 1 | 2;      // 1 = earrings + necklace, 2 = royal (armlets, layered necklaces, waist belt)
  heads?: number;          // 1 default, 3 Trishira, 10 Ravana (see §1.3)
  arms?: number;           // 2 default, 20 Ravana "war mode", 1000 Kartavirya (fan of ghost arms)
  fangs?: boolean;
  horns?: "small" | "curved";
  fur?: string;            // vanara/bear body + head colour (replaces skin)
  muzzle?: string;         // lighter face/muzzle colour
  tail?: boolean;          // vanara tail (default true for species vanara)
  aura?: string;           // halo colour; drawn only when the scene item sets glow:true
  size?: number;           // giant multiplier (Kumbhakarna 4–6, Tataka 2.2). Coverage must know it.
  bent?: boolean;          // stooped posture (Manthara, the very old)
  quiver?: boolean;        // quiver on the back, arrows visible over the right shoulder
};
```

New skin tones (append to `C.skin`; indices 0–3 keep their meaning):

| idx | name | hex | used for |
|---|---|---|---|
| 4 | shyama (dusky blue) | `#6f86b0` | Rama, Bharata (Valmiki: Rama is *shyama*, dark as a rain-cloud). Traditional blue iconography made subtle. **User decision**: use skin 3 `#8c5a3c` (dark brown) instead if preferred. |
| 5 | ash-violet | `#8b7aa3` | Ravana, Indrajit, royal rakshasas |
| 6 | ember | `#b86a55` | Shurpanakha, Tataka, Khara, fierce rakshasas |
| 7 | slate-sea | `#7c9aa0` | Kumbhakarna, Viradha, soldiers |
| 8 | pale-moon | `#b9c3d6` | Vibhishana, Trijata, Sarama (the gentle rakshasas: softer, cooler tone) |
| 9 | golden | `#f0c987` | Sita (Valmiki: golden-complexioned), Lakshmana (fair, *gaura*) |

**Rakshasas are fantasy beings.** They are drawn with non-human hues, fangs, horns, flame hair and heavy gold jewellery, never as a darker-skinned human. Rama himself is the darkest-toned hero in the cast.

### 1.1 New poses (added to `POSES` the same way as the existing 12)
- `drawBow`: left arm straight forward, right elbow pulled back to the ear.
- `release`: the right hand snaps open backwards. Overshoot via the existing `backOut`.
- `anjali`: palms joined at the chest (namaste). Used for every respectful greeting.
- `abhaya`: right palm raised, facing out. Blessings, Rama as king.
- `bowDown`: torso tilted 35°, hands to the feet of another (pranam).
- `kneel`, `sitCross` (meditation, tapas), `lie` (fallen or sleeping, rotated −90° at the feet).
- `strike` (mace or sword swing, two keys), `block`, `throw` (boulder over the head), `lift` (both arms up holding an object: the Kailasa or medicine-mountain pose).
- `fly`: body tilted forward to horizontal, one arm forward. Used with path flight.
- `run`: a faster walk cycle with forward lean.

### 1.2 New expressions
- `serene`: closed-eye soft smile, the default for Rama in quiet moments.
- `fierce`: narrowed eyes and set jaw. Righteous anger: Rama at the ocean, Hanuman in battle.
- `weep`: the `sad` face with animated tear drops (reuse the `worried` sweat-drop shape, in blue and falling).

**Restricted set for Rama, Sita, Lakshmana, Bharata, Hanuman and all deities:** `neutral`, `happy` (with `grin: false`), `serene`, `sad`, `weep`, `think`, `worried`, `fierce`. Never `smug` or slapstick `shock`. Add a `dignified: true` flag that makes `Character` swap `shock` → `worried` and `smug` → `serene`, so a typo can't break the rule.

### 1.3 Ten-headed Ravana
- `heads: 10` draws the main head at the normal position, plus 4 smaller heads (scale 0.82) on each side in a gentle upward arc, plus one more, so the line is 5 + main + 4.
- Each head is the existing `Head` component with its own `seed`, so blinks and glances are independent. That small touch makes him feel alive.
- Every head shares the scene's `ex`. An optional `exHeads` array lets side heads react differently (for example, one head looks worried at Kumbhakarna's advice).
- Crowns: a tall `rakshasa` crown on the main head and small diadems on the side heads.
- Arms: `arms: 20` adds 9 extra pairs fanned behind the main pair. They are thinner, with a 60 % ink outline, and their poses are offset copies of the main arms with a stagger, so they ripple. War scenes only. In court he has 2 arms, which reads more regal.
- `heads: 3` reuses the same code for Trishira.

### 1.4 Vanara head (species `vanara`)
- The same round head, in `fur` colour, with:
  - a lighter `muzzle` ellipse over the lower half (mouth and lip-flap sit on the muzzle);
  - round ears on the sides;
  - a heavier brow ridge;
  - a small tuft on top instead of `hair`.
- Hanuman's *hanu* (jaw) is subtly fuller. That is our own design: no red face and no copied iconography.
- Tail: a cubic bezier from the hips that sways, `sin(t*1.7)`, and curls up at rest. `tailFire` (Ep 17) adds the fire prop along the tail path.
- Hands and feet use `fur`. The body gets a loincloth plus `angavastram` (Hanuman) or armour (generals).

### 1.5 Bear (species `bear`): Jambavan
- A rounder, bigger head, dark fur, a pale crescent on the chest, long white eyebrows (he is ancient), and small round ears. No tail.

### 1.6 Bird rig (new component `Bird`, not `Character`)
- Body ellipse, neck, hooked beak and head with an eye.
- Two wings, each 3 segments, with a flap cycle and a glide pose. Feather tips are drawn as a scalloped edge.
- Variants:
  - `jatayu`: grey-brown, an aged white ruff and a gold ornament.
  - `sampati`: same shape, `burnt: true` for bald wings, later regrown with a glow.
  - `garuda`: golden, larger, in a radiant aura.
  - `krauncha`: small cranes (Ep 1).
  - `crow`: small (Ep 16).
- It can "talk" (beak open-close on `talk`).

---

## 2. Cast, ranked by how many episodes use them

Eps = number of episodes (out of 30) where the character appears on screen. Looks are in the extended format. Ages and variants are separate cast keys, as in `jensen.ts` (`jkid`, `jteen`, `jcollege`…).

| Rank | Character | Eps | Episodes | Variants (cast keys) | Look |
|---|---|---|---|---|---|
| 1 | **Rama** | 29 | 1–30 except 15 | `rama_boy` (1), `rama_young` (2–3), `rama_prince` (4–5), `rama_exile` (5–25), `rama_armor` (18–24), `rama_king` (25–30) | skin 4, `outfit:"dhoti"`, `color:"#f2c14e"` (yellow upper: *pitambara*), `lower:"#f2c14e"`, `border:"#d9a93a"`, `angavastram:"#e98a3a"`, `jewels:2`, `crown:"kirita"`, `tilak:"U"`, `quiver:true`, `dignified:true`. Exile: `hair:"jata"`, `outfit:"valkala"` (bark brown `#9a6b43`, lighter strips), `jewels:0`, no crown. Armour: valkala plus a gold chest plate. King: crown, `jewels:2`, a few grey streaks in Ep 30. |
| 2 | **Lakshmana** | 24 | 1–3, 5–14, 17–25, 28, 30 | `lakshmana_boy`, `lakshmana_young`, `lakshmana_prince`, `lakshmana_exile`, `lakshmana_armor`, `lakshmana` (king's brother) | skin 9 (fair), the same dhoti cut in **deep green-blue** `#2f7d78`, angavastram `#f2c14e`, `crown:"mukuta"` (lower, domed: never the same as Rama's), `quiver:true`, `dignified:true`. Exile: jata, valkala, and a slightly taller, sterner brow (vigilant). Always stands half a step behind Rama. |
| 3 | **Sita** | 21 | 3–11, 14–17, 19, 20, 22 (illusion), 23–25, 28, 29 | `sita_young` (3), `sita_princess` (4–5), `sita_exile` (5–11), `sita_captive` (11–24), `sita` (adorned, 24–25), `sita_queen` (25–28), `sita_ashram` (28–29) | skin 9, `outfit:"saree"`, `color:"#c0392b"` (deep red), `lower:"#c0392b"`, `border:"#d9a93a"`, `hair:"braid"`, `jewels:2`, `tilak:"bindi"`, `dignified:true`. Exile: an ochre saree (`#d98c3a`), Anasuya's ornaments, `jewels:1`. Captive: a single faded yellow saree (`#d8c48a`), `jewels:0`, one long braid (*ekaveni*), slightly thinner. Ashram: saffron. Never depicted in a sexualised way: loose drape, no exaggerated figure. |
| 4 | **Hanuman** | 16 | 12–25, 27, 30 | `hanuman`, `hanuman_brahmin` (12 disguise: a human brahmin look), `hanuman_tiny` (s 0.35), `hanuman_giant` (`size:4–8`), `hanuman_baby` (27), `hanuman_young` (27) | `species:"vanara"`, `fur:"#d9962e"`, `muzzle:"#f3d6a6"`, `outfit:"loincloth"`, `lower:"#e2622f"`, `angavastram:"#f2c14e"`, `jewels:1`, `tail:true`, holds a gada (mace) in battle, `dignified:true`. |
| 5 | **Ravana** | 14 | 1 (shadow), 9–11, 15–21, 23, 24, 26 | `ravana`, `ravana_war` (`arms:20`), `ravana_mendicant` (10: saffron robe, one head, *heads appear on reveal*), `ravana_young` (26: Dashagriva, plain crown) | `species:"rakshasa"`, skin 5, `heads:10`, `crown:"rakshasa"`, `outfit:"robe"`, `color:"#5b1f3a"` (maroon), `lower:"#2b1530"`, `jewels:2`, gold chest ornaments, `fangs:true` (small, regal), `beard:"forked"` short, `mustache:true`. Majestic and handsome in Valmiki's terms, never comic. |
| 6 | **Generic vanaras** | 12 | 11–14, 17, 19–25 | `v1…v8` (randomised for crowds) | vanara, fur from palette `#c99a4a, #b5793a, #a8875a, #8a6a3e, #d1a95e`, loincloth in assorted colours. |
| 7 | **Generic rakshasa soldiers/guards** | 11 | 9, 11, 15–17, 19–24 | `r1…r8`, `rakshasi1…4` | species rakshasa, skins 5–7, `horns` random, `outfit:"armor"`, spears. Rakshasi guards: saree + armour, `fangs`, wild hair. Fantastical, not grotesque. |
| 8 | **Sugriva** | 10 | 12–14, 17–21, 24, 25 | `sugriva`, `sugriva_king` (from 13) | vanara, `fur:"#c9a24a"`, `muzzle:"#ecd3a0"`, loincloth `#3f7d4f`, `jewels:1`. King: `crown:"diadem"`. In Ep 13 he wears the *gaja-pushpi* flower garland (prop). |
| 9 | **Citizens / courtiers** | 10 | 1, 3–7, 25, 28–30 | `c1…c6` | dhoti/saree in muted palettes, jewels 0–1. |
| 10 | **Vibhishana** | 9 | 17–20, 22–26, 30 | `vibhishana`, `vibhishana_king` (from 18), `vibhishana_young` (26) | rakshasa, skin 8, **no fangs, no horns**, `outfit:"robe"`, `color:"#e8eef5"` (white-blue), `angavastram:"#3c6fb6"`, `tilak:"U"`, `beard:"short"`, gentle brows. |
| 11 | **Sages (generic)** | 9 | 1, 2, 6–8, 12, 24, 26, 28 | `sage1…4` | `hair:"jataLong"`, `beard:"white"`/`"long"`, `outfit:"robe"` saffron/white, `tilak:"tripundra"`, kamandalu. |
| 12 | **Indrajit** | 7 | 17–23 | `indrajit`, `indrajit_invisible` (opacity 0.15 + shimmer) | rakshasa, skin 5 (a touch lighter), single head, `crown:"rakshasa"` (sleek), armour in black-gold, `fangs:true`, `quiver:true`, a young sharp face, no beard. |
| 13 | **Dasharatha** | 6 | 1, 3–6, 25 (heavenly vision) | `dasharatha`, `dasharatha_young` (6 flashback, 4 battle flashback), `dasharatha_heaven` (25: glow) | skin 1, `hair:"gray"`, `beard:"white"`, `crown:"kirita"`, `outfit:"dhoti"`, `color:"#7d2a48"`, `jewels:2`. |
| 14 | **Vasishtha** | 6 | 1, 3, 4, 6, 7, 25 | `vasishtha` | sage: `jataLong`, long white beard, white robe, `tilak:"tripundra"`, staff. |
| 15 | **Kausalya** | 6 | 1, 4–7, 25 | `kausalya` | skin 1, saree `#e9e3d6` (ivory) with gold border, grey-streaked bun, `jewels:1`. |
| 16 | **Bharata** | 6 | 3, 6, 7, 25, 28, 30 | `bharata_boy`, `bharata`, `bharata_exile` (7–25: bark at Nandigram) | skin 4 (like Rama, Valmiki), dhoti in **saffron** `#e2852f`, `crown:"mukuta"`, `dignified:true`. |
| 17 | **Shatrughna** | 5 | 3, 6, 25, 28, 30 | `shatrughna_boy`, `shatrughna` | skin 9, dhoti in **plum** `#7a3b6e`, `crown:"mukuta"`. |
| 18 | **Kaikeyi** | 5 | 1, 4–7 | `kaikeyi`, `kaikeyi_angry` (4: jewels removed, hair loose) | skin 1, saree `#2e6f9e` (royal blue) with heavy gold, `jewels:2`, sharp brows. Repentant in Ep 7: plainer saree. |
| 19 | **Angada** | 5 | 13, 14, 17, 19, 21 | `angada` | young vanara, `fur:"#d4a95a"`, prominent armlets (*angada* means armlet), `crown:"diadem"` later. |
| 20 | **Jambavan** | 5 | 12 (bg), 14, 17, 22, 30 | `jambavan` | `species:"bear"`, `fur:"#4a3a30"`, chest crescent `#e9e3d6`, long white brows, staff. |
| 21 | **Jatayu** | 3 | 8, 10, 11 | (Bird rig) | Bird `jatayu`. |
| 22 | **Valmiki** | 3 | 1, 28, 29 | `valmiki` | sage, very long white beard, white robe, palm-leaf manuscript in hand, a quiet face. |
| 23 | **Vishvamitra** | 3 | 1–3 | `vishvamitra` | sage, but kingly bearing: `jataLong` dark grey, `beard:"long"` dark grey, saffron robe, rudraksha (jewels 1 in brown beads), `fierce` expression available. |
| 24 | **Kumbhakarna** | 3 | 18, 21, 26 | `kumbhakarna` (`size:4–6`), `kumbhakarna_young` (26) | rakshasa, skin 7, huge round body, `horns:"small"`, crown, heavy armour, sleepy lids by default. Gentle humour only in the waking scene. |
| 25 | **Mandodari** | 3 | 15, 16, 24 | `mandodari` | rakshasa queen, skin 8, no fangs, saree `#5b2a6e` (violet), `jewels:2`, a dignified face. |
| 26 | **Shurpanakha** | 3 | 8 (eyes), 9, 10, 26 (young) | `shurpanakha`, `shurpanakha_hurt` (hands covering her face) | rakshasi, skin 6, `hair:"wild"` (red-black), long nails, `fangs:true`, saree `#3b2f2f` with bone-white jewellery. Fierce, never a body-shaming joke. |
| 27 | **Mareecha** | 2 | 2, 10 | `mareecha`, `mareecha_ascetic` (10) | rakshasa, skin 6, horns; in Ep 10 bark cloth, jata, prayer beads (he has become an ascetic). |
| 28 | **Manthara** | 2 | 3 (shadow), 4, 6 | `manthara` | skin 1, `bent:true`, cane, white-grey hair, plain saree `#8a7a62`. Her menace comes from her words and eyes, never from her body. |
| 29 | **Tara** | 2 | 13, 14 | `tara` | vanara queen, `fur:"#cfae78"`, saree-style drape, `jewels:2`, wise eyes. |
| 30 | **Vali** | 2 | 13, 26 | `vali` | vanara, `fur:"#b8862b"`, `s:1.8` (bigger than Sugriva), Indra's gold chain (always visible), `crown:"diadem"`. |
| 31 | **Agastya** | 4 | 8, 24, 26–27 (frame) | `agastya` | short, stout sage, round white beard, radiant smile. |
| 32 | **Bharadvaja, Atri, Anasuya, Sharabhanga, Sutikshna, Gautama, Shatananda, Rishyashringa** | 1–2 each | | | sage template with variations (beard style, robe colour). Anasuya is an elderly woman sage. |
| 33 | **Janaka** | 1 | 3 | `janaka` | skin 1, white beard, gentle crown, white dhoti: a philosopher-king. |
| 34 | **Parashurama** | 1 | 3 | `parashurama` | sage-warrior: jataLong, beard, axe (*parashu*), bow, fierce expression, skin 2. |
| 35 | **Guha** | 2 | 5, 7 | `guha` | Nishada chief: skin 3, headband with feathers, bow. **Respectful: a king and Rama's friend, not a "tribal" caricature.** |
| 36 | **Sumantra** | 4 | 1, 4, 5, 6 | `sumantra` | charioteer-minister: grey moustache, turban. |
| 37 | **Shabari** | 1 | 12 | `shabari` | elderly woman ascetic: white hair in a bun, bark/saffron, `bent:true`, `serene`. |
| 38 | **Trijata** | 2 | 16, 20 | `trijata` | old rakshasi, skin 8, kind eyes, grey wild hair. |
| 39 | **Others, one-episode** | 1 | | | Tataka (giant, skin 6, `size:2.2`), Subahu, Ahalya, Viradha, Khara, Dushana, Trishira (`heads:3`), Akampana, Kabandha (custom body), Swayamprabha, Sampati (Bird), Surasa / Simhika / Lankini (face-silhouette props), Aksha, Jambumali, Prahasta, Dhumraksha, Atikaya, Suparshva, Shuka & Sarana, Vidyujjihva, Sarama, Malyavan, Nala & Nila (vanaras with tools), Sushena (old vanara healer), Matali, Garuda (Bird), Agni, Samudra, Bhudevi, Brahma (light), Vishnu (light), Indra, Vayu, Surya, Kubera, Vishrava, Kaikesi, Sumali, Nandi, Shiva (silhouette), Vedavati, Kartavirya (`arms:1000`), Bhadra, Kala, Durvasa, Lava & Kusha (kid, jata, small bows, veenas), the ascetic boy and his blind parents, Urmila / Mandavi / Shrutakirti, Kesari & Anjana, Ruma, Dadhimukha, Rahu (shadow) | |

**How deities are shown** (respect rule):
- **Brahma, Vishnu, Shiva and Bhudevi** are drawn as luminous silhouettes or light-forms with a soft aura and a simple outline. They have no lip-flap and no expression changes, and they speak only through the narrator.
- **Agni, Samudra, Garuda, Surya, Vayu and Indra** may be full characters with aura.
- **Rama** is a human prince (Valmiki's emphasis) with a *very* faint aura, only at climaxes: the bow breaking, the ocean, the last arrow, and the Sarayu.

---

## 3. Sets, ranked by reuse

New sets live in a new file, `src/SetsRam.tsx` (`Bg3`), wired into `Background` the same way `Sets2.tsx` is. Every set must:
- take a `mood` (U9: dawn, day, dusk, night, storm, divine, memory), so one drawing covers many scenes;
- keep the `FLOOR = 900` ground line.

| Rank | Set id | Eps | Episodes | Description | Variants via props/mood |
|---|---|---|---|---|---|
| 0 | `map` (item, not set) | 30 | all | An old-paper map of the subcontinent and Lanka, with the route line drawing on. Reused by every episode. | per-episode route length |
| 1 | `sky` (existing, upgraded) | 17 | 1–3, 8, 10, 11, 15, 17, 18, 20, 22, 24–27, 29, 30 | The current sky set plus mood: divine gold, storm, starry night, sunrise. Clouds parallax. | moods |
| 2 | `forest` | 12 | 2, 3, 5–11, 13, 16, 26 | An Indian forest with layered silhouettes of banyan (aerial roots), sal, ashoka, peepal; ferns; shafts of light. | `variant`: `chitrakuta` (green, hills), `dandaka` (deep, dark), `ruined` (grey, dead trees: Tataka), `sal` (7 big sal trees: Ep 13) |
| 3 | `ayodhyaHall` | 11 | 1, 3, 4, 5, 7, 25–30 | The throne hall: carved pillars, arches, hanging lamps, a raised throne dais, silk drapes, a chequered stone floor. | `mithila` palette swap (Ep 3), `coronation` (flowers, banners) |
| 4 | `river` | 11 | 1, 2, 5–8, 12, 26, 28–30 | A riverbank with an animated flowing water band, reeds, ghats steps (Ayodhya) or wild banks. | `tamasa`, `ganga` (wide), `godavari`, `pampa` (lotus lake), `sarayu` (ghats, golden hour) |
| 5 | `lanka` | 11 | 9–11, 15, 17, 19–23, 26 | A golden city on Trikuta mountain: walls, gates, domes, towers, gold-and-jewel palette. Seen from outside or from the walls. | `night` (lit windows), `burning` (U13), `walls` (siege) |
| 6 | `ashram` | 10 | 1, 2, 6–8, 10, 12, 27–29 | A hermitage: leaf huts, a sacred fire altar, a deer and a tulsi platform, a clearing, a tree with prayer threads. | `nandigram` (Ep 7, 25), `yagnaGround` (Ep 29, large) |
| 7 | `ravanaCourt` | 10 | 9, 10, 15, 17–21, 23, 24 | A vast dark-gold hall, crystal pillars, a huge throne with a ten-headed motif, braziers. | `sleeping` (Ep 15), `mourning` (Ep 23–24) |
| 8 | `ayodhyaCity` | 8 | 1, 3–6, 25, 28, 30 | Streets, a city gate, white-and-gold mansions, flags, a crowd lane. | `festive`, `mourning`, `gate` |
| 9 | `ashokaVatika` | 8 | 11, 15–17, 19, 20, 23, 24 | A pleasure garden: ashoka trees with red blossoms, the shimshapa tree, ponds, lamps, a guard ring. | `night`, `dawn`, `destroyed` (Ep 17) |
| 10 | `battlefield` | 8 | 9 (clearing), 19–25 | The plain before Lanka's walls, dust haze, broken weapons silhouettes (no bodies), banners, smoke. | `night` (torches), `dawn` (haze), `camp` (Ep 25) |
| 11 | `peak` | 7 | 14, 15, 19, 22, 23, 26, 27 | A mountain summit: rocky top, cloud sea below. | `mahendra`, `prasravana` (cave + rain), `suvela`, `himalaya` (snow, glowing herbs), `kailasa` (snow, light) |
| 12 | `hills` | 5 | 11–14, 17 | Rocky Rishyamuka/Kishkindha hills, boulders, caves, fruit trees. | `madhuvana` (honey forest) |
| 13 | `panchavati` | 4 | 8–11 | The leaf hut by the Godavari, five banyans, campfire, a deer-grazing meadow. | `empty` (Ep 11) |
| 14 | `ayodhyaChamber` | 4 | 4–6, 28 | A queen's chamber; `kopaBhavan` is a dark, bare, single-lamp version. | |
| 15 | `ocean` | 4 | 15, 17, 18, 19 | Open sea from above or level with it, animated waves (U14), horizon with Lanka. | `storm`, `boiling` (Ep 18) |
| 16 | `shore` | 4 | 14, 17, 18, 19 | Beach at Mahendra / Rameswaram, palms, the army camp. | |
| 17 | `cave` | 3 | 13, 14, 27 | A cave interior: Mayavi's (dark), Swayamprabha's (glowing gardens), Vayu's (wind). | |
| 18 | `kishkindhaCity` | 2 | 13, 14 | A city inside a mountain gorge: carved caves, flowers, palace terraces. | |
| 19 | `setu` | 2 | 19, 25 | The ocean set plus the bridge item growing (U15). | |
| 20 | `mithila` | 1 | 3 | A palette swap of `ayodhyaHall` (cooler white and blue). | |

Reused as-is from the engine: `black`, `paper` (text cards), and `chalk` (optional for "the rules of the boon" diagrams).

---

## 4. Props, ranked by reuse

New props go into `src/PropsRam.tsx`, with cases added to `renderProp` and names added to `PropName`.

| Rank | Prop | Eps | Notes |
|---|---|---|---|
| 1 | `palmLeaf` | 30 | A palm-leaf manuscript bundle (chapter cards, Valmiki). Also the chapter-card frame (U7). |
| 2 | `bow` | 24 | A curved bow with a string that flexes when `drawBow`. `a.kind`: `kodanda` (Rama), `plain`, `shiva` (giant, Ep 3), `vishnu` (Ep 3/8), `broken`. Hold prop. |
| 3 | `quiver` | 24 | Part of the Look (`quiver:true`), and also a prop for gifts (Ep 8). |
| 4 | `fire` (upgrade of existing) | 14 | `a.kind`: `yagna` (havan kunda: brick square plus fire), `pyre` (logs, tall flames), `camp`, `city` (U13), `golden` (Agni pariksha: gold-white flames, no smoke), `dark` (Nikumbhila). |
| 5 | `crowd` (item) | 13 | U17. Vanaras, rakshasas or citizens. |
| 6 | `arrowShot` (item) | 13 | U4. Arrows in flight with trails and impacts. |
| 7 | `throne` | 13 | `a.style`: `ayodhya` (gold, lion arms), `lanka` (dark gold, ten-head crest), `sandals` (with padukas on the seat), `bhudevi` (golden lotus throne rising). |
| 8 | `mace` (gada) | 14 | Hanuman's gada / iron bar. Hold prop; swing via the `strike` pose. |
| 9 | `chariot` | 11 | A two-wheeled ratha with 2 horses (a simple trot cycle), banner pole. `a.kind`: `royal`, `war` (Ravana: dark, spiked), `indra` (gold, glow, flying), `donkey` (Ravana's abduction chariot, donkey-faced beasts), `indrajit`. |
| 10 | `kamandalu` | 10 | The sage's water pot; also the ascetic boy's water pot (Ep 6). |
| 11 | `boulder` / `tree` | 7 | Throwable rocks and uprooted trees (vanaras, Hanuman, Tataka). Work with `throw` + `arrowShot`'s path code. |
| 12 | `weapon` | 7 | `a.kind`: `sword` (Chandrahasa), `spear`, `shakti` (glowing spear), `trident`, `axe` (Parashurama). |
| 13 | `lamp` (diya) | 5 | Flicker; `a.out` for the Ep 6 "lamp goes out". |
| 14 | `flowerRain` | 4 | Petals falling from the top of the frame (divine approval). |
| 15 | `pushpaka` | 4 | Pushpaka: a flying palace-chariot with tiers, domes and swan motifs, in its own glow. Flies with U11. |
| 16 | `conch` / `drum` | 4 | War openings; Kumbhakarna's waking. |
| 17 | `crown` (existing) | 9 | Reuse, plus a coronation lowering animation. |
| 18 | `garland` | 3 | Wedding (3), Sugriva's creeper (13), Sita to Hanuman's necklace (25). |
| 19 | `mountainPeak` | 3 | A liftable peak with glowing herbs (22, 23); a snowy Kailasa (26). |
| 20 | `ring` / `chudamani` | 3 | Close-up "macro" props with sparkle; used held at small scale. |
| 21 | `jewelBundle` | 2 | Cloth bundle with anklets spilling out (11, 12). |
| 22 | `padukas` | 2 | Wooden sandals (7, 25). |
| 23 | `boat` | 2 | Guha's boat (5, 7). |
| 24 | `royalUmbrella` | 2 | Chhatra over the throne (7, 25). |
| 25 | `sun` | 2 | A huge sun disk with a light face (24 Aditya Hridayam, 27). |
| 26 | `illusion` | 2 | Shimmer filter over anything (19 head of Rama, 22 Maya-Sita). |
| 27 | Single-use | 1 each | `goldenDeer` (10), `shivaBowCart` (3), `payasam` (1), `dundubhiSkeleton` (12), `salTree` (13), `honeyPot` (17), `foodMountain` (21), `vajra` (27), `goldenStatue` (29), `veena` (29), `ashvamedhaHorse` (29), `fruitBasket` (12), `bonesHill` (8: pale stones, no skulls), `cradle` (28) |

Reused from existing props: `crown`, `door` (Ep 30), `frame` (portrait roll-call, Ep 19), `calendar` (could show "DAY 5" for the bridge), `paper`, `box`.

---

## 5. Build order (from the reuse ranking)

**Tier A: needed from Ep 1, used in 20+ episodes. Build before anything else.**
1. Rig: `dhoti`, `saree`, `valkala`, `robe` outfits, `lower`/`border`/`angavastram`, `jewels`, `crown`, `jata`/`braid`/`jataLong` hair, `beard`, `tilak`, skin tones 4 and 9, `dignified` flag.
2. Poses `anjali`, `drawBow`, `release`, `bowDown`, `sitCross`; expressions `serene`, `fierce`, `weep`.
3. Props `bow`, `quiver`, `palmLeaf`, `throne`, `kamandalu`, upgraded `fire` (`yagna`, `pyre`).
4. Sets `ayodhyaHall`, `forest`, `ashram`, `river`, plus `sky` moods.
5. Items `map`, `arrowShot`; glow (U1).

**Tier B: needed by Eps 8–17, used in 10+ episodes.**
6. Species: `rakshasa` (fangs, horns, skins 5–8) and `vanara` (head, tail, fur).
7. `heads` (Ravana 10, Trishira 3) and `arms` (20).
8. Sets `lanka`, `ravanaCourt`, `ashokaVatika`, `hills`, `panchavati`.
9. `Bird` rig (Jatayu first).
10. Flying paths, size changes (Hanuman), `pushpaka`, `chariot`.
11. Ocean and fire-city.

**Tier C: needed by Eps 18–25.**
12. `crowd`, battle presets, `battlefield`, `setu`, `bear` species, `mountainPeak`, `illusion`, death-dissolve.

**Tier D: Uttara.**
13. Bhudevi throne, `goldenStatue`, `sun`, `vajra`, `arms:1000` fan, Kala silhouette, light column (Sarayu).

---

## 6. Pronunciation guide (for the TTS check before Ep 1)

The British-wise clone may mispronounce Sanskrit names. Before Ep 1, run a 2-minute test: one sentence per name, and listen. Fix only the names it gets wrong, using U-P1 in `animation_upgrades.md`, so on-screen captions keep the correct spelling.

| Name | Respelling | Name | Respelling |
|---|---|---|---|
| Rama | RAH-muh | Ravana | RAH-vuh-nuh |
| Sita | SEE-tah | Kumbhakarna | koom-buh-KAR-nuh |
| Lakshmana | LUCK-shmuh-nuh | Vibhishana | vi-BEE-shuh-nuh |
| Bharata | BHUH-ruh-tuh | Indrajit | IN-druh-jit |
| Shatrughna | shuh-TROOG-nuh | Shurpanakha | shoor-puh-NUH-kah |
| Dasharatha | duh-shuh-RUH-tuh | Mareecha | muh-REE-chuh |
| Kaikeyi | KY-kay-yee | Jatayu | juh-TAH-yoo |
| Kausalya | cow-SULL-yuh | Hanuman | HUN-oo-mahn |
| Sumitra | soo-MIT-ruh | Sugriva | soo-GREE-vuh |
| Manthara | MUN-tuh-ruh | Vali | VAH-lee |
| Vasishtha | vuh-SISH-tuh | Angada | UNG-guh-duh |
| Vishvamitra | vish-vuh-MIT-ruh | Jambavan | JAHM-buh-vahn |
| Valmiki | vahl-MEE-kee | Shabari | SHUH-buh-ree |
| Ayodhya | uh-YODE-yah | Kishkindha | kish-KIN-dah |
| Mithila | MI-ti-lah | Lanka | LUNG-kah |
| Janaka | JUH-nuh-kuh | Ashoka Vatika | uh-SHOH-kuh VAH-ti-kah |
| Agni pariksha | UG-nee puh-REEK-shah | Dharma | DHUR-muh |
| yojana | YOH-juh-nuh | Kanda | KAHN-duh |
