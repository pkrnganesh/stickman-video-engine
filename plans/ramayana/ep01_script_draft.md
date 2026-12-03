# Ramayana Ep 1: The King Without an Heir (script draft)

- **Episode id:** `ram01`
- **Sources:** Valmiki, Bala Kanda sargas 1–2, 5–22 (Dutt; cross-checked with Griffith)
- **Target:** 1,300–1,450 words ≈ 10–11 min at the British-wise pace

## Format

The draft uses the same shape as `src/episodes/jensen.ts`. Each `>` line is **one scene's `t`** (one shot). The italic line under it is the visual note for the scene file:
- `[bg · cam]` = set and camera
- the rest = items, using the cast ids in `cast_and_sets.md`

`CARD` = a black text card (`card()`), `CHAPTER` = `chapter()`, `TITLE` = a title scene.

The narrator reads every line. Dialogue is reported or quoted *through the narrator* (no character voices), the recommended default. Lines starting with a quote mark would be routed to a preset speaker by `narrate_clone.py`, so none of the lines below start with `"`.

---

## COLD OPEN (hook)

> CARD: Before there was a story, there was a poet, a dying bird, and a curse that came out as poetry.

*[black card]*

> That curse became the Ramayana. And this is where it begins.

*[river (Tamasa), mood dawn · in] valmiki standing in reeds, ex serene; two krauncha birds circling above (Bird krauncha)*

---

## TITLE

> TITLE: Ramayana. Episode one. The King Without an Heir.

*[palm-leaf title card: RAMAYANA · EPISODE 1 / The King Without an Heir] → map (no narration, music swell): the dot glows on Ayodhya*

---

## CHAPTER 1: The First Verse

> CHAPTER: Chapter one. The first verse.

> Long ago, in a quiet forest hermitage, lived a sage named Valmiki.

*[ashram · right] valmiki sitCross by a small fire; label "VALMIKI"*

> One day the wandering sage Narada visited him, and Valmiki asked him a question.

*[ashram · in] narada enters left with a veena (walk), valmiki rises, anjali*

> Is there anyone alive today who is truly good? Brave, but gentle. Powerful, but honest. Someone who never breaks his word?

*[ashram · still] valmiki talk, pose think; three labels pop: "BRAVE" "GENTLE" "TRUTHFUL"*

> Narada smiled. There is one, he said. A prince named Rama. And he told Valmiki the whole of Rama's life.

*[ashram · in] narada talk, present; valmiki happy; glow (soft) at.6 behind narada*

> Later that day, Valmiki went down to the river Tamasa to bathe.

*[river (Tamasa), mood day · left] valmiki walks in; a disciple carries his bark garment*

> On a branch, two krauncha birds were singing to each other, a pair in love.

*[river · in] two krauncha birds on a branch, heads together; valmiki happy, looking up*

> Then a hunter's arrow flew out of the trees, and the male bird fell.

*[river · still] arrowShot from left off-frame into the branch, fx flash; one bird gone; a single feather drifts (no body shown)*

> His mate circled above him, crying, again and again.

*[sky, mood dusk · in] one krauncha circling slowly; valmiki below, ex sad*

> Valmiki's heart broke. And words came out of him, in anger: hunter, may you never find peace, for you killed a bird in the middle of its love.

*[river · {x:960,y:560,z:1.3}] valmiki fierce, pointUp; tx transliterated verse "mā niṣāda pratiṣṭhāṃ…" fades in, small, in gold*

> He stopped, astonished. The words had come out in a perfect rhythm, a verse that could be sung.

*[river · in] valmiki shock→think (he is not a dignified-guard character, but use worried, not slapstick); the verse text glows*

> That night, the creator god Brahma appeared before him. That rhythm was my gift, Brahma said. Use it. Tell the story of Rama.

*[ashram, mood divine · in] brahma as a light silhouette, glow rays; valmiki bowDown*

> And as long as mountains stand and rivers flow, people will tell this story.

*[sky, mood divine · out] mountains and a river in silhouette; label "THE FIRST POEM"*

> So Valmiki sat down and composed it. Twenty-four thousand verses. The Ramayana.

*[ashram, mood night · in] valmiki sitCross writing on a palmLeaf, lamp; counter 0 → 24,000 "VERSES"*

> Seven books, called Kandas. And in this series, we are going to tell you all of it, from the very first verse to the very last.

*[paper · in] seven palmLeaf bundles pop in a row, labelled BALA · AYODHYA · ARANYA · KISHKINDHA · SUNDARA · YUDDHA · UTTARA*

---

## CHAPTER 2: The City on the Sarayu

> CHAPTER: Chapter two. The city on the Sarayu.

> The story begins in the kingdom of Kosala, on the banks of the river Sarayu.

*[map · still] map item, route dot on Ayodhya; label "KOSALA"*

> Its capital was Ayodhya. A city of wide streets, white palaces and gardens, so well defended that its name means the one that cannot be conquered.

*[ayodhyaCity, mood day · left] flags, citizens c1–c4 walking; label "AYODHYA = UNCONQUERABLE"*

> It had been built, the old stories said, by Manu, the very first king of humankind.

*[ayodhyaCity, mood memory · still] faded silhouette of a crowned figure laying a foundation stone; label "MANU"*

> Its people were happy. No one went hungry, and no one lied.

*[ayodhyaCity · in] citizens happy, a market; c2 hands fruit to c3*

> And its king was Dasharatha, a great warrior from the ancient line of Ikshvaku, a family that traced itself back to the Sun.

*[ayodhyaHall · in] dasharatha on the throne, crown, ex neutral, s 1.8; sun emblem behind throne glows faintly; label "KING DASHARATHA"*

> He had won every war he ever fought. He had wealth, wise ministers and three queens.

*[ayodhyaHall · out] dasharatha center; sumantra and vasishtha at the sides; label "UNDEFEATED"*

> By now he was old. His hair had turned white.

*[ayodhyaHall · {x:960,y:520,z:1.3}] dasharatha close, ex think; hair:gray*

> Kausalya, his first queen. Kaikeyi, the youngest, and the one he loved the most. And Sumitra.

*[ayodhyaHall · right] kausalya, kaikeyi, sumitra pop in one by one (at .1 .4 .7); labels with names*

> But the king had one sorrow that no army could fix.

*[ayodhyaChamber, mood night · {x:960,y:560,z:1.25}] dasharatha alone by a lamp, ex sad, pose sad*

> He had no son. No heir to carry on the line of the Sun.

*[ayodhyaChamber, mood night · still] an empty small cradle; dasharatha looks at it; label "NO HEIR"*

---

## CHAPTER 3: The Great Sacrifice

> CHAPTER: Chapter three. The great sacrifice.

> So Dasharatha decided to perform the greatest ritual a king could perform: the horse sacrifice, the Ashvamedha.

*[ayodhyaHall · in] dasharatha talk, present; vasishtha nods; label "ASHVAMEDHA"*

> His charioteer and minister, Sumantra, remembered an old prophecy. A young sage named Rishyashringa would help the king of Ayodhya have sons.

*[ayodhyaHall · left] sumantra talk, point; frame portrait of rishyashringa pops in at .5*

> Rishyashringa was found and brought to Ayodhya with great honour.

*[ayodhyaCity, mood day · in] rishyashringa arrives in a chariot; citizens throw flowers (flowerRain light)*

> He was a gentle young sage who had grown up deep in the forest. Wherever he went, it was said, the rain followed him.

*[forest, mood storm→day · in] rishyashringa walking; rain lines fall around him, flowers open*

> For a whole year, a sacred horse roamed free, followed by soldiers. Then, on the banks of the Sarayu, the sacrifice was held.

*[river (Sarayu ghats) · left] ashvamedha horse walking; calendar "1 YEAR"; then yagnaFire at .6*

> Dasharatha held nothing back. Gold, cattle and grain were given to every priest and every poor person who came.

*[river (Sarayu ghats) · in] dasharatha present; money/gold stacks (existing money prop restyled gold) and grain sacks; citizens receive*

> And after it, Rishyashringa lit one more fire, a special ritual for the birth of sons.

*[ashram (yagnaGround), mood dusk · in] rishyashringa sitCross at yagnaFire, offering; dasharatha anjali beside him*

---

## CHAPTER 4: Meanwhile, in Heaven

> CHAPTER: Chapter four. Meanwhile, in heaven.

> At that very moment, far above, the gods had gathered in fear.

*[sky, mood divine · in] devas group (light figures) huddled; label "THE GODS"*

> They had come to Brahma with a complaint. A complaint about a king of the rakshasas named Ravana.

*[sky, mood divine · still] brahma light silhouette; devas talk; ravana shadow (ten-headed silhouette) rises behind at .6*

> Years earlier, Ravana had prayed so hard that Brahma gave him a gift. No god, no demon, no spirit, no serpent could ever kill him.

*[sky, mood storm · in] ravana silhouette, heads glowing; labels pop: "NO GOD" "NO DEMON" "NO SPIRIT"*

> Since then, Ravana had attacked the gods, the sages, and everyone in between. Nobody could stop him.

*[sky, mood storm · left] ravana silhouette towers; small devas flee; fx shake*

> But in his pride, he had forgotten to ask for one thing. He never asked for protection from humans. He thought humans were too weak to matter.

*[chalk · in] tx chalk list "GODS ✗ DEMONS ✗ SPIRITS ✗"; then "HUMANS ?" circled in red at .6*

> And then a great light appeared among the gods. It was Vishnu, the protector of the world.

*[sky, mood divine · {x:960,y:520,z:1.2}] vishnu as a luminous blue-gold light form, rays; devas bowDown*

> The gods asked him: be born on earth, as a man. Be born as the sons of King Dasharatha.

*[sky, mood divine · in] devas anjali; vishnu glow pulses*

> And Vishnu agreed.

*[sky, mood divine · still] the light grows and drifts down toward the earth (fly path, small)*

> He would be born not as one son, but as four.

*[sky, mood divine · still] the light splits into four smaller lights (one larger)*

> The gods prepared too. Valmiki says they fathered a race of mighty monkeys and bears, who would one day stand beside him.

*[hills, mood dawn · out] silhouettes of vanaras and bears appearing on the hills; label "REMEMBER THEM"*

---

## CHAPTER 5: The Bowl from the Fire

> CHAPTER: Chapter five. The bowl from the fire.

> Back on earth, the sacred fire suddenly blazed up.

*[ashram (yagnaGround), mood dusk · in] yagnaFire grows (size up), fx burst*

> And out of the flames rose a shining figure, dressed in red, holding a golden bowl with a silver lid.

*[ashram (yagnaGround), mood divine · {x:960,y:540,z:1.25}] yagna_being rises from the fire (enter up), glow; holds payasam bowl*

> It was filled with payasam, a sweet rice pudding. The gods have sent this, the figure said. Give it to your queens, and you will have sons.

*[ashram (yagnaGround) · in] dasharatha anjali, ex happy (soft); the bowl passes to him*

> The king's joy was like a poor man finding treasure.

*[ayodhyaHall · in] dasharatha happy, holds the bowl up; flowerRain*

> He gave half the bowl to Kausalya. Half of what was left to Sumitra. A share to Kaikeyi. And the last of it, again, to Sumitra.

*[ayodhyaHall · still] the three queens; the bowl divides (four portions pop in sequence near each queen: kausalya ½, sumitra, kaikeyi, sumitra)*

> And in time, all three queens were expecting.

*[ayodhyaChamber, mood day · in] the three queens happy together; label "GOOD NEWS"*

---

## CHAPTER 6: Four Sons

> CHAPTER: Chapter six. Four sons.

> In the spring month of Chaitra, on the ninth day, Kausalya gave birth to a son with dark skin and lotus eyes. They named him Rama.

*[ayodhyaChamber, mood dawn · in] kausalya holding a baby (rama_baby), glow very faint; label "RAMA"*

> The name Rama means the one who brings delight.

*[ayodhyaChamber, mood dawn · still] tx "RAMA = DELIGHT" in marker, gold*

> Kaikeyi had a son named Bharata. And Sumitra had twins: Lakshmana and Shatrughna.

*[ayodhyaChamber · out] kaikeyi with baby, sumitra with two babies; labels "BHARATA" "LAKSHMANA" "SHATRUGHNA"*

> Ayodhya celebrated for days. People danced in the streets. The royal priest Vasishtha named the four boys.

*[ayodhyaCity, mood day · left] citizens cheer; vasishtha with palmLeaf; flowerRain*

> The four brothers grew up as two pairs. Lakshmana was Rama's shadow. He would not sleep unless Rama was beside him, and would not eat until Rama had eaten.

*[forest (chitrakuta, palace garden variant) · in] rama_boy and lakshmana_boy walking together; lakshmana_boy half a step behind*

> Shatrughna, the same way, never left Bharata's side.

*[forest · in] bharata_boy and shatrughna_boy playing; happy*

> They studied the Vedas. They rode horses and elephants. And they learned archery.

*[forest · still] rama_boy drawBow → release; arrowShot to a target; lakshmana_boy cheer*

> Rama was the best of them. But people loved him for something else. He was kind, and he spoke first, gently, to everyone he met.

*[ayodhyaCity · in] rama_boy anjali to an old citizen; citizen happy; label "KIND"*

> The years went by, and Dasharatha began to think about finding brides for his sons.

*[ayodhyaHall · in] dasharatha happy, talking with vasishtha*

---

## CHAPTER 7: The Sage at the Gate

> CHAPTER: Chapter seven. The sage at the gate.

> Then one day, a visitor arrived at the palace. The great sage Vishvamitra.

*[ayodhyaCity (gate) · right] vishvamitra walks in through the gate, staff; guards bowDown; label "VISHVAMITRA"*

> He had once been a king. Through thousands of years of discipline, he had become one of the most powerful sages in the world.

*[ashram, mood memory · in] a faded flashback: vishvamitra with a crown → vishvamitra in jata, sitCross, glow*

> Dasharatha rushed to greet him. Anything you want, the king said, I will give you. I promise.

*[ayodhyaHall · in] dasharatha anjali, talk, happy; vishvamitra neutral*

> Vishvamitra said: two rakshasas, Mareecha and Subahu, keep ruining my sacred fire. Give me Rama for ten days, to protect it.

*[ayodhyaHall · {x:960,y:560,z:1.2}] vishvamitra talk, point; frame portraits of mareecha and subahu (shadowed) pop at .5*

> The king went pale.

*[ayodhyaHall · still] dasharatha ex worried → sad (exAt .4)*

> My Rama isn't even sixteen, he said. He's never seen a battle. Take my army. Take me. But not my son.

*[ayodhyaHall · in] dasharatha talk, pose shrug; label "NOT YET 16"*

> I will lead the army myself, he said. I will fight these rakshasas with my own hands.

*[ayodhyaHall · in] dasharatha fierce (he can be), pose up; vishvamitra unmoved*

> And when he heard that these rakshasas were sent by Ravana himself, he was even more afraid. Not even the gods can stand against Ravana, he said.

*[ayodhyaHall, mood storm · in] dasharatha shock (he is not a dignified-guard character; keep it as worried), ravana shadow on the wall behind*

> Vishvamitra's face darkened. A king of the Sun dynasty, breaking his promise? The earth itself, Valmiki says, began to shake.

*[ayodhyaHall, mood storm · {x:960,y:540,z:1.3}] vishvamitra fierce; fx shake; lamps sway*

> It was Vasishtha, the family's teacher, who calmed the king.

*[ayodhyaHall · in] vasishtha walks between them, abhaya*

> This sage knows every divine weapon, Vasishtha said. With him, Rama is safer than with any army. And a king must keep his word.

*[ayodhyaHall · in] vasishtha talk, present; dasharatha think*

> Vishvamitra did not need a bodyguard, Vasishtha said. He wanted to teach the boy.

*[ayodhyaHall · in] vasishtha talk; vishvamitra serene, slight nod*

> Dasharatha closed his eyes for a long time. Then he called for Rama, and for Lakshmana.

*[ayodhyaHall · still] dasharatha sad, nods; rama_young and lakshmana_young enter right (hop), anjali*

> Their mothers blessed them. Vasishtha chanted prayers. And the two brothers picked up their bows.

*[ayodhyaChamber · in] kausalya and sumitra bless (abhaya); the boys bowDown; bow and quiver appear (pop)*

---

## CLIFFHANGER

> CARD: The king let go of his son's hand.

*[black card]*

> Two boys walked out of the gates of Ayodhya behind an old sage, into a forest where something had been killing every traveller for years.

*[ayodhyaCity (gate), mood dusk · out] vishvamitra walks out left, rama_young and lakshmana_young follow (walk); dasharatha small at the gate, wave → sad*

> Next time, on the Ramayana: The Sage Who Came for a Boy.

*[forest (ruined), mood dusk · in] the three walking into a grey forest; giant shadow passes over the trees at .6; TEXT "EPISODE 2" (marker); then outro (add_outro 12.6 s) with end-screen space on the right*

---

## Notes for the scene file

- **Count:** about 83 scenes, including 11 cards, chapters and titles. Run `node scripts/export_script.ts ram01` and check that the word count is in range. This draft is 1,321 words (≈ 10:15 at 129 wpm), counted from the `>` lines only.
- **No "Previously"** in Ep 1.
- **Music plan:**
  - Series theme (flute/sitar, YouTube Audio Library) under the cold open and title.
  - Gentle track for Chapters 1–3 and 5–6.
  - Tense track for Chapter 4 (Ravana) and Chapter 7 from Vishvamitra's anger to the end.
- **⚠ Bird death:** the arrow and feather only; no bird body.
- **Rama's skin tone:** `rama_baby` and `rama_boy` use skin 4 or skin 3 per the user's decision.
- **Facts to verify in `fact_check.md`:**
  - Narada's question (1.1)
  - the krauncha verse (1.2.15)
  - Brahma's command (1.2)
  - the 24,000 verses (1.4)
  - the meaning of Ayodhya and its description (1.5–6)
  - Sumantra's prophecy (1.9)
  - the year-long horse (1.12–14)
  - Ravana's boon excluding humans (1.15)
  - Vishnu agrees (1.15–16)
  - the payasam split (1.16.27–30: Kausalya ½; Sumitra ¼ (half the rest); Kaikeyi ⅛; Sumitra the last ⅛)
  - the vanaras created (1.17)
  - Chaitra navami birth and naming (1.18)
  - Lakshmana/Rama devotion (1.18)
  - Vishvamitra's request for ten days (1.19)
  - "less than sixteen" (1.20.2)
  - Ravana named by Dasharatha (1.20)
  - the earth trembled (1.21)
  - Vasishtha's counsel (1.21)
