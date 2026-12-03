# Ramayana: Engine Upgrades

This is what the Remotion engine needs beyond what it has today. It is prioritized by **the first episode that needs it** and by **how many episodes reuse it**. The reuse numbers come from `cast_and_sets.md`.

## Sizes

These are Claude-assisted coding plus the user's review in Remotion Studio.

| Size | Effort |
|---|---|
| **S** | ≤ half a day |
| **M** | 1–2 days |
| **L** | 3–5 days |

## What exists today (no work needed)

- **Scene engine**
  - Scenes are data with `at`-fraction timing.
  - Entrances: pop, hop, drop, left, right, up, fade.
  - Camera: in, out, left, right, still, or an `{x,y,z}` push.
- **Auto-cutting**
  - Auto-coverage (`Coverage.ts`) cuts long scenes into 2–3 s shots.
  - Whip-pans happen between sets.
- **Rig**
  - The character rig has idle life: blink, glance, sway, talk gestures, walk.
  - It has 8 expressions and 12 poses with overlapping action.
  - `hold` props.
- **Graphics items:** labels, signs, counters, charts and text cards.
- **Sound and production**
  - Auto-SFX: whoosh, riser, pop, money, click.
  - The thumbnail, contact-sheet and Shorts compositions.
- **Localization:** the Telugu font and the `lego_te` re-voicing pattern.

Everything below is additive. `lego.ts` and `jensen.ts` must render pixel-identical afterwards. Check this with `sheet-lego` / `sheet-jensen` before and after each change.

---

## P0: Series foundation (needed for Eps 1–3; most of it reused in all 30)

| ID | Upgrade | Size | First ep | Reuse | Notes |
|---|---|---|---|---|---|
| **U2** | **Indian costume and ornament rig.** Adds `dhoti`, `saree`, `valkala`, `robe` and `loincloth` outfits; `lower`, `border` and `angavastram` (sash with a swaying tail); `jewels` 0/1/2; `crown` (kirita, mukuta, diadem, rakshasa); `jata`, `jataLong`, `braid` and `wild` hair; `beard`; `tilak`; skin tones 4–9. | L | 1 | 30 | The biggest single job; everything depends on it. Spec in `cast_and_sets.md` §1. Saree = the `dress` body path plus a pallu drape over the left shoulder and a hem border stripe. The dhoti draws the lower body as a pleated wrap between the legs. The legs stay strokes, so walking still works. The angavastram tail lags the body by ~0.15 s (cheap secondary motion). |
| **U3** | **New poses and expressions, plus `dignified` guard.** Poses: `drawBow`, `release`, `anjali`, `abhaya`, `bowDown`, `kneel`, `sitCross`, `lie`, `strike`, `block`, `throw`, `lift`, `fly`, `run`. Expressions: `serene`, `fierce`, `weep`. | M | 1 | 30 | `lie` and `sitCross` need leg poses, not just arms. Add a small `LEGS` table next to `POSES`. `dignified:true` remaps `smug`→`serene` and `shock`→`worried`, so the respect rule is enforced by code. |
| **U9** | **Sky moods and day/night.** A scene-level `mood: "dawn" \| "day" \| "dusk" \| "night" \| "storm" \| "divine" \| "memory"`. | M | 1 | 30 | Implement as an overlay in `SceneView`, so *every* set, old and new, gets it for free. Each mood has a tint (`mix-blend-mode: multiply` rect), a sky gradient swap where the set exposes sky, and stars, moon or sun. `storm` adds lightning flashes on a hash timer. `divine` adds slow golden rays. `memory` adds desaturation and a paper vignette (for the "Previously" recaps). |
| **U6** | **Tier-A sets:** `ayodhyaHall` (+ `mithila` palette), `forest` (4 variants), `ashram` (+ `nandigram`, `yagnaGround`), `river` (5 variants). | L (4 × M) | 1 | 10–12 each | Put them in a new `src/SetsRam.tsx` (`Bg3`), wired like `Sets2.tsx`. Use a `variant` prop rather than new set names, so `whipBetween` still fires only on real location changes. Add layered parallax (2–3 depth planes that move against `cam`). |
| **U1** | **Divine glow / aura.** `glow?: true \| string` on char and prop items; `aura` on the Look. | S | 1 | ~20 | Use a pre-built radial-gradient halo behind the item plus a slow pulse (`sin`). **Avoid SVG `feGaussianBlur` on large areas**, which is a big render-time cost in Chrome. Add a `rays` variant for big moments. Use it only for divine moments (rule in `series_plan.md` §5). |
| **U4** | **Arrow shots.** A new item, `{k:"shot", from:[x,y], to:[x,y], at, kind, n?, spread?, arc?, returns?}`. | M | 2 | 13 | Kinds: `arrow`, `astraFire`, `astraWater`, `serpent`, `brahmastra`, `boulder`, `aindra`. Draw the head on a quadratic arc. The trail is a tapered polyline of the last ~8 positions (deterministic, so no state is needed). At `to` there is an impact flash ring. `n` + `spread` = volleys. `returns:true` sends it back to the quiver (Ep 13, 24). Auto-SFX: arrow whoosh on launch, impact on hit. |
| **U19** | **FX item:** `{k:"fx", kind:"flash" \| "dust" \| "burst" \| "shimmer" \| "shake", x, y, at, size}`. | S | 2 | ~15 | The house style for every strike and death, with no gore. `dust` = the death dissolve for rakshasas: the figure fades while particles rise. `shimmer` = illusion (Ep 19, 22). `shake` jitters the camera transform for ~0.4 s. |
| **U5** | **Fire upgrade.** The existing `fire` prop gets `a.kind`: `yagna`, `pyre`, `camp`, `golden`, `dark`, plus `size`. | M | 1 | 14 | Layered flame paths with hash noise, rising ember particles and a ground glow. `golden` (Agni pariksha) = white-gold, no smoke, and gentle. |
| **U7** | **Epic title and chapter cards.** An episode-level `series?: { name: "RAMAYANA", n: 1 }` and `style: "epic"`. | S | 1 | 30 | Chapter cards render on a palm-leaf manuscript strip (two holes, cord, ink border). Title card: "RAMAYANA · EPISODE N" above the title. The current black cards stay the default for money stories. |
| **U8** | **Journey map item:** `{k:"map", upto, labels?}`. | M | 1 | 30 | A paper map of the subcontinent and Lanka, drawn once. The route polyline is Ayodhya → Prayag → Chitrakuta → Dandaka → Panchavati → Rishyamuka/Kishkindha → Mahendra → Lanka, then back via the Pushpaka. It animates with `strokeDashoffset` to the stop `upto`, with a glowing dot at the head and place names popping in. The four search parties (Ep 14) and the Himalaya flight (Ep 22) are extra polylines. |
| **U28** | **"Previously" helper.** `previously(prevEp, [i, j, k])` copies 3 scenes from the previous episode file and sets `mood:"memory"`, `cam:"still"`. | S | 2 | 29 | Reuses real shots, so it needs no new drawing. |
| **U-P2** | **Episode registry.** One `src/episodes/registry.ts` that both `Root.tsx` and `scripts/export_script.ts` import. | S | 1 | 30 | Today every new episode must be added to *both* files by hand. Doing this once saves 30 edits and 30 chances to forget. *(This changes `src/` and `scripts/` files, so it needs the user's go-ahead; it was not done in this planning pass.)* |
| **U-P1** | **Pronunciation overrides.** A `SAY = {"Kaikeyi": "Kai-kay-yee", …}` map applied in `tts/narrate_clone.py` just before synthesis. | S | 1 | 30 | Captions and the SRT keep the correct spelling, and only the audio input is respelled. Fill it from the 2-minute name test (`cast_and_sets.md` §6). *(Changes `tts/`, so it needs a go-ahead.)* |

## P1: Forest, monkeys and rakshasas (needed by Eps 8–17)

| ID | Upgrade | Size | First ep | Reuse | Notes |
|---|---|---|---|---|---|
| **U10** (a: rakshasa, b: vanara/bear) | **Species: rakshasa, vanara and bear.** `species`, `fangs`, `horns`, `fur`, `muzzle`, `tail`. | L | 2 (Tataka); vanara 11 | rakshasa 16, vanara 17 | Split it: **U10a** (rakshasa, S–M) goes into Sprint 1 because Ep 2 needs it. **U10b** (vanara and bear, M–L) goes into Sprint 2. Head variants live in `Head`. The tail is a swaying bezier from the hips. Vanara lip-flap sits on the muzzle. The bear (Jambavan) is a head variant without a tail. |
| **U11** | **Multi-head and multi-arm.** `heads: 3 \| 10`, `arms: 20 \| 1000`, `exHeads?`. | M | 9 | 14 | Ten heads = `Head` ×10 with per-head seeds, so the blinks are independent. Extra arms are offset copies of the arm poses with a 2-frame stagger per pair (they ripple). `arms:1000` draws a radial fan of thin ghost arms (Kartavirya, Ep 26). |
| **U20** | **Head-regrow effect.** `regrow: [frac, headIndex][]` on Ravana. | S | 24 | 2 | A flash, the head is gone for 0.2 s, then it scales back in with `backOut`. **No falling heads, ever.** Also reused for Ep 26 (tapas: heads into the fire, shown as light). |
| **U12** | **Motion paths and scale keys.** `fly: {path: [x,y][], end?, bank?, trail?: "wind" \| "fire" \| "trees"}` plus `sAt: [frac, scale][]` on char and prop items. | M | 10 (chariot) | 13 | Catmull-Rom through the path points. `bank` rotates along the tangent. The `fly` pose is applied automatically. `sAt` drives Hanuman's grow and shrink (Surasa, Lanka, giant form) with a spring. `trees` = the trees that follow his leap (Ep 15). Coverage must not cut away mid-flight (U23). |
| **U22** | **Bird rig.** `Bird` component: `jatayu`, `sampati` (+ `burnt`), `garuda`, `krauncha`, `crow`. | M | 1 (krauncha, small) / 8 (Jatayu) | 5 | Wings are 3-segment, with flap/glide cycles and a beak that opens on `talk`. The Jatayu-vs-chariot fight in Ep 11 uses U12 paths. |
| **U21** | **Chariot and Pushpaka.** The `chariot` prop (horses with a trot cycle, spinning wheel spokes, banner) and `pushpaka` (flying tiered palace, glow). | M | 3 | 11 + 4 | `kind` variants are in `cast_and_sets.md` §4. A flying chariot = `chariot` + U12 + wheels stopped + cloud trail. |
| **U14** | **Ocean.** Layered animated wave bands (3 depths, sine plus foam), `storm`/`boiling` variants, and `rise` (a figure or mountain emerging from the water through a mask). | M | 14 | 6 | Samudra (Ep 18), Mainaka (Ep 15). The `shore` set reuses the same wave component. |
| **U13** | **City fire (Lanka burning).** A `fire` prop of kind `city` that spawns flames along a roofline polyline with a time stagger, plus smoke columns, an orange night tint and floating embers. | M | 17 | 2 | Builds on U5 and U9 (`night`). Hanuman's `tailFire` = a fire instance following the tail bezier. |
| **U16** | **Giant scale and reveal camera.** `size` on the Look, a `cam: {tilt}` vertical reveal, footstep shake, and foreground/background depth for scale. | M | 2 (Tataka) / 21 (Kumbhakarna) | 12 | `Coverage.itemBox` must multiply by `size`, or it frames giants wrong. Allow a "frame from the feet" shot. Tiny characters placed in the foreground at lower `y` with slight blur sell the scale. |
| **U6b** | **Tier-B sets:** `lanka` (+ night/burning/walls), `ravanaCourt` (+ sleeping/mourning), `ashokaVatika`, `hills` (+ madhuvana), `panchavati`, `cave`, `kishkindhaCity`, `peak` (5 variants), `ocean`/`shore`. | L (≈ 9 × S–M) | 8–15 | 2–11 each | `lanka` and `ravanaCourt` are the hero sets (10–11 eps each); give them the most detail. |

## P2: The war (needed by Eps 18–25)

| ID | Upgrade | Size | First ep | Reuse | Notes |
|---|---|---|---|---|---|
| **U17** | **Army crowd generator:** `{k:"crowd", kind: "vanara" \| "rakshasa" \| "citizen", n, x0, x1, rows, anim: "stand" \| "cheer" \| "march" \| "charge" \| "flee" \| "fallen", seed, silhouette?}`. | L | 5 (citizens) / 14 (army) | 13 | Looks are randomised from a palette by `hash(seed+i)`. Depth rows scale down and fade towards the horizon. **LOD:** figures under ~0.6 scale draw a simplified body (no shading, no glances, fixed blink), and very distant rows are flat silhouettes. Cap at ~150 drawn figures per frame and fake the rest with a silhouette band. Without LOD, a crowd shot could double render time. |
| **U18** | **Battle choreography presets.** Helpers that write pose keys: `clash(a, b, at)`, `dodge`, `recoil`, `fall`, `duelExchange(n)`, plus a 3-frame hit-stop and weapon swing trails. | L | 9 | 8 | These are pure helper functions in the episode files plus small engine support (hit-stop = hold the item's local `t` for 3 frames). This is what makes the Indrajit and Ravana duels feel choreographed rather than static. |
| **U15** | **Bridge building:** a `setu` prop with `grow` 0→1 across the scene, stones that drop in (existing `drop` entrance), and a day counter (existing `counter`). | M | 19 | 2 | A long scene with `cover:false` and a slow camera pan along the bridge. |
| **U6c** | **Sets:** `battlefield` (+ night/dawn/camp) and `setu` composite. | M | 19 | 8 | The battlefield has no bodies: broken weapons, banners, dust haze. |
| **U23** | **Coverage rules for the new items.** `shot`, `fx` and `crowd` count as entry events (insert on impact). Don't cut during `fly` or during `glow` "divine holds". Giants use `size`. | S–M | 2 | 30 | All of this lives in `Coverage.planShots` and `itemBox`. |
| **U24** | **SFX library additions:** arrow, impact, conch, war drum, fire crackle, wind, ocean, thunder, temple bell, birds, crowd roar. | S | 1 | 30 | Source them from the YouTube Audio Library sound effects (safe for monetisation), auto-mapped in `buildSfx` by item kind. Keep volumes under the voice the way `pop` is today. |

## P3: Uttara and polish

| ID | Upgrade | Size | First ep | Notes |
|---|---|---|---|---|
| **U25** | **Bhudevi throne rising:** the ground splits as a soft light seam, a golden lotus throne rises, and flowers fall. | M | 29 | |
| **U26** | **Light-column departure:** a figure walks into water or light and dissolves upward into light motes (Lakshmana, Rama, Ep 30). | S | 30 | Reuses U19 with an upward `dust` in gold. |
| **U27** | **Ramayana thumbnail template:** a new `Thumbnail` variant with a saffron/gold palette, the "RAMAYANA EP N" badge (like the existing Nvidia-green `Badge`), the big-face layout, and the `glow` behind the hero. | S–M | 1 | Thumbnails reuse cast Looks at 2.5–3× scale, as the current ones do. |
| **U29** | **Render performance pass.** Bake static set layers to PNG once per episode (render a still, then `<Img>` it) for the hall, court and Lanka. Cap crowds and replace blur filters with gradients. | M | after Ep 3 | Goal: keep a 10–11 min episode at ≤ 45–55 min on this laptop (today ~35–45 min). Measure on Ep 1. |
| **U30** | **Devanagari support and label maps** for Hindi and Telugu versions: add the Kalam `devanagari` subset and an `isHindi()` regex, and add an episode-level `labels` translation map so `label`/`sign` text localises like `t` does in `lego_te.ts`. | S | Hindi Ep 1 | |

---

## Build order (sprints)

**Sprint 1 (≈ 2 weeks): everything for Ep 1–3.**
- Work: U2 → U3 → U9 → U6 (hall, forest, ashram, river) → U1 → U5 → U7 → U8 → U4 → U19 → U28 → U24 → U27.
- Also these **lite pieces that Eps 1–3 need**:
  - U10a, rakshasa species only (fangs, horns, skins 5–8), for Tataka, Mareecha and Subahu.
  - U16-lite, `size` in `Coverage.itemBox` (Tataka).
  - U21-lite, the royal chariot (Ep 3).
  - U22-lite, small flying birds (krauncha, Ep 1).
  - The single-use `shivaBowCart` prop.
- Exit test: render `sheet-ram01` and review every shot. Confirm `sheet-lego` and `sheet-jensen` are unchanged.

**Sprint 2 (≈ 1.5 weeks; runs while Eps 1–5 release; done by Jan 18).**
- Work: U17-lite (citizen crowd for Ep 5's departure) → U10b (vanara + bear) → U11 → U16 full → U22 (Jatayu) → U12 → U21 full (war, donkey, Pushpaka) → U6b (panchavati, lanka, ravanaCourt, ashokaVatika, hills).
- Must be done before Ep 8 goes into production.

**Sprint 3 (≈ 1 week; before Ep 14).** U14, U13, and the remaining U6b sets (cave, kishkindhaCity, peak, ocean/shore).

**Sprint 4 (≈ 1.5 weeks; before Ep 18).** U17 → U18 → U15 → U6c → U23 hardening → U29.

**Sprint 5 (≈ 3 days; before Ep 26).** U25, U26, the remaining Uttara props, and U30 if Hindi is going ahead.

Total ≈ 6–7 weeks of engine work. Only Sprint 1 blocks the launch. The rest overlaps with releasing episodes, as long as each sprint finishes a few episodes ahead of the episode that needs it (see `production_schedule.md`).

## Top 5 to build first

1. **U2: Indian costume and ornament rig.** Every character in every episode needs it.
2. **U3: Poses and expressions, plus the `dignified` guard.** Bow draw and anjali, with the respect rule enforced in code.
3. **U9 + U6: The mood system and the four Tier-A sets** (palace hall, forest, ashram, river). They cover ~70 % of all scenes in Eps 1–8.
4. **U1 + U4 + U19: Glow, arrow shots and the no-gore FX.** The visual grammar of the whole epic.
5. **U7 + U8: Palm-leaf cards and the journey map.** The series identity viewers recognise in every episode.

Right after these, U10 + U11 (rakshasas, vanaras, ten-headed Ravana) are the next most important, and must be in place before Ep 8–9.

## Risks

- **Render time.** Crowds, glows and ten heads all add cost. Measure every sprint against the 35–45 min baseline. U29 is the fallback.
- **Regression.** `Character.tsx` is shared with the money-story episodes. Every rig change must default to the current behaviour. Check by diffing the old contact sheets.
- **Scope creep in battles.** Battles are 8 of 30 episodes. Use the presets (U18) instead of hand-animating each duel, or the war episodes will take 3× as long to write.
