# Fantasy RPG Ruleset

## Working Draft 0.5 — 10 December 2026

Design status: Confirmed core rules appear in Sections 1–5 and 7\. Section 6 recalibrates all classes down to Shadowdark and AD\&D 1st/2nd Edition power and mortality—stripping 5e Short-Rest ability spam, self-healing buttons, Action Surge, damage-halving reactions, and smite dice—while adding the 1e Oriental Adventures classes and 2e Al-Qadim kit-classes.

# 1\. Core Resolution & Action Economy

* **Shadowdark / AD\&D 1e–2e Power Calibration:** Active class abilities (*Kiai, Ki Frenzy, Battle Fury, Lay on Hands, Battle Chant*) use strict **daily limits** (typically **1/day** at 1st level, \+1/day every 4–5 levels) or **Shadowdark roll-to-use** (works until a failed check locks it until a full night's rest), never Short-Rest loops. Specialized traditions carry binding **Codes, Honor, or Taboos** whose violation revokes supernatural powers until atonement.  
* **Standard Resolution:** All attacks, ability checks, skill rolls, roll-to-cast checks, and saving throws roll **1d20 \+ modifiers** against a target Armor Class (AC) or Difficulty Class (DC).  
* **Stat to Hit Only (No Stat-to-Damage):** Ability modifiers (STR/DEX) apply to attack rolls only, never to damage rolls (Shadowdark rule). Damage is rolled as the straight weapon or unarmed die; extra damage comes strictly from class features (such as Fighter *Weapon Mastery*, Monk *+1/2 level* weapon damage, and Thief *Backstab* multipliers) and magic items.  
* **No Bonus Actions:** The Bonus Action mechanic does not exist. Abilities, off-hand attacks, class features, and spells that traditionally use a Bonus Action are folded into your Movement, integrated into your standard Action, triggered on a hit, or handled as a Reaction.  
* **Difficulty Benchmarks:** Easy **DC 9**, Normal **DC 12**, Hard **DC 15**, Extreme **DC 18** (Shadowdark scale). Prolonged arcane research uses **DC \= 5 x spell level**.

# 2\. Ability Scores & Stat Progression

* **Starting Range & Modifiers:** Ability scores begin in the range **3–18**. Your ability modifier equals floor((Ability Score \- 10\) / 2\) (equivalently floor(Ability Score / 2\) \- 5).  
  * *Examples: 3 \= \-4; 10–11 \= \+0; 16–17 \= \+3; 18–19 \= \+4; 20–21 \= \+5; 30 \= \+10.*  
* **Primary Stat Caps:** You may raise your class's **primary ability scores** (those tied to your class's \+2 Strong saving throws, or Faith for Clerics/Paladins) above 18 via even-level Class Talent progression, up to a hard cap of **20** below level 20 and **30** from level 20 onward.  
* **Non-Primary Stat Ceiling:** Non-primary ability scores cannot exceed **18**. You cannot select or apply a feat whose ability increase would push a non-primary ability score above 18\.  
* **Physical Stat Feat Restriction:** Only Fighters (and Fighter subclasses or variants) may take feats that increase Strength or Constitution.

## Human Aging Modifiers

| Category | Human Age  | Incremental Change  | Cumulative Net Total | Basic Skills |
| :---- | :---- | :---- | :---- | :---- |
| **Young Adult** | 14–20 | \+1 CON, −1 WIS | \+1 CON, −1 WIS | 2 |
| **Mature** | 21–40 | \+1 STR, \+1 WIS | \+1 STR, \+1 CON | 3 |
| **Middle Aged** | 41–60 | −1 STR\*, −1 CON, \+1 INT, \+1 WIS | \+1 INT, \+1 WIS | 4 |
| **Old** | 61–90 | −2 STR, −2 DEX, −1 CON, \+1 WIS | −2 STR, −2 DEX, −1 CON, \+1 INT, \+2 WIS | 5 |
| **Venerable** | 91–120 | −1 STR, −1 DEX, −1 CON, \+1 INT, \+1 WIS | −3 STR, −3 DEX, −2 CON, \+2 INT, \+3 WIS | 6 |

# 3\. Saving Throws

Saving throws are rolled by ability score using three class-assigned progression tracks (**Strong**, **Medium**, and **Weak**), with two abilities assigned to each track.

**Saving Throw Formula:** `Proficiency Contribution + Level Bonus + Ability Modifier`
- **Proficiency Bonus** follows the standard progression (`+2` at Lv 1–4, `+3` at Lv 5–8, `+4` at Lv 9–12, `+5` at Lv 13–16, `+6` at Lv 17–20):
  - **Strong** saves add **full proficiency** (`+2` → `+6`).
  - **Medium** saves add **half proficiency, rounded down** (`+1` → `+3`).
  - **Weak** saves add **no proficiency** (`+0`).
- **Level Bonus:** All characters add `+1` to all saving throws every 5 levels (`+0` at Lv 1–4, `+1` at Lv 5–9, `+2` at Lv 10–14, `+3` at Lv 15–19, `+4` at Lv 20+).
- **Ability Modifier:** Add the relevant ability score modifier to the result.

| Save Group | Proficiency Contribution | Level Bonus (Lv 1→20) | Total Class Bonus (Lv 1→20) |
| :---- | :---- | :---: | :---: |
| **Strong** (2 stats) | Full proficiency (`+2` → `+6`) | `+0` → `+4` | **+2 → +10** *(+ stat mod)* |
| **Medium** (2 stats) | Half proficiency, rounded down (`+1` → `+3`) | `+0` → `+4` | **+1 → +7** *(+ stat mod)* |
| **Weak** (2 stats) | None (`+0`) | `+0` → `+4` | **+0 → +4** *(+ stat mod)* |

## Saving Throw Progression Chart (Levels 1–20)

*(Only levels where at least one bonus changes are shown; bonuses remain unchanged on unlisted levels. Add the relevant ability modifier to all totals.)*

| Level | Strong | Medium | Weak |
| :---: | :---: | :---: | :---: |
| **1–4** | **+2** | **+1** | **+0** |
| **5–8** | **+4** | **+2** | **+1** |
| **9** | **+5** | **+3** | **+1** |
| **10–12** | **+6** | **+4** | **+2** |
| **13–14** | **+7** | **+4** | **+2** |
| **15–16** | **+8** | **+5** | **+3** |
| **17–19** | **+9** | **+6** | **+3** |
| **20** | **+10** | **+7** | **+4** |

## Class Saving Throw Assignments

| Class | Strong (Full Prof) | Medium (Half Prof) | Weak (No Prof) |
| :---- | :---- | :---- | :---- |
| **Fighter / Cavalier / Bushi / Mamluk** | Strength, Constitution | Dexterity, Charisma | Intelligence, Wisdom |
| **Samurai** | Strength, Wisdom | Constitution, Charisma | Dexterity, Intelligence |
| **Paladin** | Strength, Wisdom (Faith) | Constitution, Charisma | Dexterity, Intelligence |
| **Barbarian / Desert Rider** | Strength, Constitution | Dexterity, Wisdom | Intelligence, Charisma |
| **Duelist / Corsair** | Dexterity, Charisma | Strength, Intelligence | Constitution, Wisdom |
| **Kensai** | Dexterity, Wisdom | Strength, Constitution | Intelligence, Charisma |
| **Ranger** | Dexterity, Wisdom | Strength, Constitution | Intelligence, Charisma |
| **Faris / Sohei** | Charisma, Wisdom (Faith) | Strength, Constitution | Dexterity, Intelligence |
| **Cleric / Shukenja / Hakima / Diviner** | Wisdom (Faith), Charisma | Strength, Constitution | Dexterity, Intelligence |
| **Druid / Kahin** | Wisdom, Constitution | Dexterity, Intelligence | Strength, Charisma |
| **The Open Hand (Monk)** | Dexterity, Wisdom | Strength, Constitution | Intelligence, Charisma |
| **Bandit / Sa'luk** | Dexterity, Constitution | Strength, Charisma | Intelligence, Wisdom |
| **Bard / Rawun** | Charisma, Dexterity | Intelligence, Wisdom | Strength, Constitution |
| **Rogue (Thief) / Assassin / Ninja / Holy Slayer** | Dexterity, Intelligence | Strength, Constitution | Wisdom, Charisma |
| **Yakuza / Barber** | Dexterity, Charisma | Intelligence, Constitution | Strength, Wisdom |
| **Sage** | Intelligence, Wisdom | Constitution, Charisma | Strength, Dexterity |
| **Magic-User / Wu Jen / Evoker / Maleficant / Defiler / Necromancer / Alchemist / Ghul Lord** | Intelligence, Wisdom | Constitution, Charisma | Strength, Dexterity |
| **Illusionist / Zakharan Elemental Mage** | Intelligence, Dexterity | Wisdom, Charisma | Strength, Constitution |
| **Mentalist** | Intelligence, Charisma | Wisdom, Constitution | Strength, Dexterity |
| **Sha'ir / Sorcerer / Warlock / Spellfire Caster** | Charisma, Constitution | Dexterity, Wisdom | Strength, Intelligence |

# 4\. Unified Proficiency & Complete Master Skill List

## Combat & Spellcasting Advancement

Class combat accuracy (to-hit) and roll-to-cast spellcasting bonuses use **linear progression with no diminishing returns**, topping out at **20th level** (fractions round down; only integer bonuses are added to rolls):

| Track | Rate | Max (Lv 20\) | Combat Applications | Spellcasting Applications |
| :---- | :---- | :---- | :---- | :---- |
| **Specialised** | \+1 / lv | **\+20** | Fighter, Barbarian, Duelist (blades), Samurai, Bushi, Kensai (chosen weapon), Mamluk, Corsair, Desert Rider; Cavalier & Paladin (Weapons of Choice) | Magic-User, Specialist Wizards, Sorcerer, Warlock, Evoker, Maleficant, Wu Jen, Sha'ir, Ghul Lord, Zakharan Elemental Mage |
| **Expert** | \+2/3 / lv | **\+13** | Cleric, Druid, Ranger, The Open Hand (Monk), Bandit, Sohei, Faris; Cavalier & Paladin (other melee) | Cleric & Druid |
| **Skilled** | \+1/2 / lv | **\+10** | Thief, Assassin, Bard, Yakuza, Ninja, Barber; Duelist (other weapons) | — |
| **Basic** | \+1/3 / lv | **\+6** | Magic-User, Specialist Wizards, Sorcerer, Warlock, Evoker, Maleficant, Wu Jen, Sha'ir, Sage, Ghul Lord, Zakharan Elemental Mage; Cavalier & Paladin (ranged & peasant polearms); Kensai (other weapons) | — |

## Trained Skill Proficiency Tracks

Trained skills (other than Combat and Spellcasting) use four linear progression tracks with **no diminishing returns**, topping out at **20th level** (fractions round down; **Thieves** may continue advancing their core thief **Specialised** skills beyond 20th level):

| Tier | Rate | Max (Lv 20\) | Primary Applications |
| :---- | :---- | :---- | :---- |
| **Specialised** | \+1 / lv | **\+20** | Thief core skills (*Pick Pockets, Open Locks, Find/Remove/Set Traps, Move Silently, Hide in Shadows, Climb Walls* — may advance beyond Lv 20) |
| **Expert** | \+2/3 / lv | **\+13** | Assassin core skills; Monk *Acrobatics* & *Athletics*; Sage focal specialties; class-specific specialist skills |
| **Skilled** | \+1/2 / lv | **\+10** | General trained class skills; Sage secondary-domain specialty |
| **Basic** | \+1/3 / lv | **\+6** | Background & aging skills; class lore baselines |

## Skill Stacking Rules

* **Background \+ Class Stacking:** Class skill proficiencies stack with background and aging **Basic** skills (stepping **Basic** up to **Skilled**, **Skilled** up to **Expert**, or **Expert** up to **Specialised** where permitted by class ceiling).  
* **Class-Locked Tracks:** **Combat** and **Spellcasting** progressions are determined strictly by class features and cannot be acquired or upgraded via background or aging skill picks.

## Part A: Adventuring, Subterfuge, Wilderness, Social & Trade Skills

Blanket 5e skills such as *Stealth*, *Sleight of Hand*, and *Medicine* are replaced by granular old-school adventuring skills and scholarly specialties (*Physick & Anatomy* replaces Medicine).

| Skill | Default | Scope & Adjudication |
| :---- | :---- | :---- |
| **Athletics** | STR | Grappling, shoving, forcing barred doors, bending bars, hauling, jumping, Scaling sheer masonry, wet cliffs, dungeon shafts, and rigging without handholds |
| **Acrobatics** | DEX | Balance, tumbling past foes, narrow ledges, escaping bonds, reducing fall impact |
| **Hide in Shadows** | DEX | Concealing yourself in cover, dim light, foliage, or urban crowds |
| **Move Silently** | DEX | Advancing or withdrawing without audible trace across stone, brush, or floorboards |
| **Pick Locks** | DEX | Opening mechanical padlocks, warded doors, and manacles (requires Thieves' Tools) |
| **Find Traps** | WIS | Spotting tripwires, pressure plates, gas vents, poison needles, and ward triggers |
| **Remove Traps** | DEX | Wedging, bypassing, or disarming mechanical triggers and resetting hazards |
| **Set Traps** | INT | Rigging snares, deadfalls, tripwires, caltrops, and alarm mechanisms |
| **Pick Pockets** | DEX | Palming small objects, cutting purses, ledger-of-hand, planting items unnoticed |
| **Disguise** | CHA | Altering attire, posture, cosmetics, and cadence to impersonate a persona or station |
| **Runes & Ciphers** | INT | Decoding thieves' marks, arcane shorthand, damaged inscriptions, encrypted messages |
| **Perception** | WIS | Spotting ambushes, listening at doors, noticing distant movement, scent/sound cues |
| **Investigation** | INT | Systematically searching rooms, deducing hidden compartments, reconstructing scenes |
| **Survival** | WIS | Tracking, foraging, trailblazing, campcraft, and enduring exposure |
| **Animal Handling** | WIS | Calming panicked beasts, driving teams, falconry handling, training wild mounts, Mounted combat control, vaulting into the saddle, spurring mounts over hazards |
| **Insight** | WIS | Reading motives, detecting lies, sensing charm/compulsion, gauging enemy morale |
| **Persuasion** | CHA | Diplomacy, parley, haggling, rallying henchmen, and courtly petition |
| **Deception** | CHA | Fast-talking, bluffing sentries, feigning weakness, maintaining cover stories |
| **Intimidation** | CHA | Coercion, battle-taunts, forcing surrender, and extracting compliance |
| **Performance** | CHA | Oratory, instrumental music, singing, epic recitation, and crowd distraction |
| **Craft / Profession** | INT | Workshop fabrication, repair, and appraisal by trade (e.g., *Armorer, Weaponsmith, Bowyer/Fletcher, Leatherworker, Mason, Carpenter, Brewer, Calligrapher, Sailor/Seamanship*) |

## **Part B: Knowledge & Sage Domains (16 Scholarly Specialties)**

Standard 5e knowledge skills (*Arcana, History, Religion, Nature*) and *Medicine* are replaced by four scholarly domains of four Intelligence-based specialties each (see [Sage Categories](https://docs.google.com/document/d/10uqSAExRZczoYx1Ze8V5rzt-RzhJOR3qxOJB0H9KaAI/edit?usp=drivesdk)):

| Domain | Specialty | Scope & Absorbed 1e / 5e Lore |
| :---- | :---- | :---- |
| **1\. Humanities & Statecraft** | **History & Chronicles** | Empires, wars, ruins, legends & folklore, oral epics |
|  | **Law & Heraldry** | Jurisprudence, feudal rights, politics & genealogy, noble houses, customs *(Cavaliers start Basic)* |
|  | **Theology & Philosophy** | Gods, cults, heresies, ethics, metaphysics, liturgy *(Clerics start Basic)* |
|  | **Languages & Letters** | Literacy, dead/living tongues, scripts, cryptography/ciphers, rhetoric, art & music |
| **2\. The Natural World** | **Bestiaries & Husbandry** | Wild, monstrous, and domestic fauna, hunting lore, falconry, creature habits |
|  | **Herbalism & Apothecary** | Herbs, fungi, flowers, poisons, antidotes, simples, brewing |
|  | **Agronomy & Forestry** | Grasses, grains, trees, soils, meteorology (weather/seasons) |
|  | **Physick & Anatomy** | Medicine, humoral theory, surgery, plagues, battlefield trauma *(replaces 5e Medicine)* |
| **3\. Applied Arts & Earth** | **Geography & Navigation** | Cartography, topography, trade routes, sea currents (oceanography), tides |
|  | **Architecture & Engineering** | Fortifications, masonry, siegecraft, hydraulics, traps, mechanics |
|  | **Geology & Metallurgy** | Mineralogy, mining, gems, ores, smelting, subterranean strata |
|  | **Mathematics & Astronomy** | Geometry, accounting, calendars, star charts, celestial mechanics |
| **4\. The Arcane & Esoteric** | **Alchemy** | Chemistry, reagents, acids, incendiaries, potions, transmutation |
|  | **Arcana & Thaumaturgy** | Dweomercraeft, signs & sigils, runes, magic items, magical theory *(Wizards start Basic)* |
|  | **Astrology & Divination** | Horoscopes, numerology, omens, prophecy, augury |
|  | **Cosmology & Planar Lore** | Inner & Outer Planes, demonology, celestials, spirits, Outer Dark |

* **Class Lore Baselines:** Clerics start **Basic** in *Theology & Philosophy*; Paladins start **Basic** in *Law & Heraldry* and *Theology & Philosophy*; Magic-Users and Specialist Wizards start **Basic** in *Arcana & Thaumaturgy*; Druids and Rangers start **Basic** across *The Natural World*.

# 5\. Magic, Spellcasting & Item Identification

## Global Magic Rules

* **Armor Prohibition:** You cannot cast Wizard/arcane spells while wearing armor. Acquiring armor training through feats or other features does not bypass this restriction. *(Divine casters—Clerics, Druids, Rangers, Paladins—and Bards in light armor follow their class armor rules.)*  
* **Identifying & Attuning Magic Items:**  
  * *Legend Lore* is a **1st-level ritual** requiring a pearl worth 100+ GP; prolonged visual examination reveals progressively deeper lore.  
  * *Identify* is a **5th-level spell** (not a ritual) that consumes 250+ GP of incense and four ivory strips worth 50+ GP each.  
  * **Cursed Items:** Attuning to a magic item does not reveal whether it is cursed.

## The Eight Books of Magic

All primary arcane casters are **Specialised** in Spellcasting, **Basic** in Combat, and roll **1d4 Concussion Hits** (Lv 1–10) \+ Wounds.

| Book | Engine | Classes | What the Title Tells the Player |
| :--- | :--- | :--- | :--- |
| **Book of Memory** | Vancian | Magic-User, Wu Jen, Sage | *You memorise spells in advance, and casting one wipes it from your mind.* |
| **Book of Prayers** | Faith roll-to-cast | Cleric, Paladin, Shukenja, Hakima, Sohei, Faris | *You ask, and your god may refuse.* |
| **Book of Secrets** | Stonetop Arcana | Druid, Kahin, Ranger, Necromancer | *You find magic, then pay to unlock it.* |
| **Book of Disciplines** | Rolemaster Power Points | Mentalist, Divine Channeler, Spellfire Caster, Bard | *You train in set paths and tire as you draw on them.* |
| **Book of Sorcery** | 5e spell slots | Sorcerer | *You were born with it.* |
| **Book of Fickle Arts** | Shadowdark roll-to-cast | Illusionist, Alchemist, Diviner, Zakharan Elemental Mage | *It works until it doesn't.* |
| **Book of Ruin** | Charge & Backlash | Evoker, Maleficant, Defiler, Ghul Lord | *Power builds until it ruins your enemy or you.* |
| **Book of Pacts** | Patron Debt | Warlock (including Sha'ir & Dark Sun Templar) | *You borrowed it, and the debt will be called in.* |

### 1. Book of Memory *(Vancian)*
*You memorise spells in advance, and casting one wipes it from your mind.*
* **Magic-User (Cap 9th):** AD\&D known and prepared Vancian spellcasting; the only class capable of 8th- and 9th-level arcane spells, with maximum spell level equal to **`floor(INT / 2)`** (half Intelligence rounded down, up to 9th).
* **Wu Jen (Cap 7th):** Vancian prepared Five Elements & spirit magic, bound by progressive eccentric Personal Taboos.
* **Sage (Cap 6th):** Unlocks 1 spell level via research at **Lv 1, 3, 7, 11, 15, and 19**, may learn or research up to their **INT modifier** spells per spell level (max spell level **`INT − 12`**; research `DC = 5 x spell level`), and may memorize at most **1 spell per spell level**.

### 2. Book of Prayers *(Faith Roll-to-Cast)*
*You ask, and your god may refuse.*
* Governed by the **Faith** ability score (starts equal to Wisdom, can diverge in play, and serves as the primary casting stat). **Stat-Gated Ceiling:** capped at **5th-level** prayers by default, rising to **6th level** with **Faith or Wisdom 17**, and **7th level** with **Faith or Wisdom 18+** (within each class's own tier cap). Roll `1d20 + Spellcasting bonus + Faith modifier` against the spell DC: on a success, the prayer takes effect and is not expended; on a failure, it locks until a Long Rest; on a **natural 20**, double one numerical effect; on a **natural 1**, you incur **Divine Displeasure**—the prayer fails and remains locked until you perform **Penance / Atonement** (sacrifice, charity, prayer, or a rite of contrition) rather than triggering an arcane mishap.
* **Cleric (Cap 7th + 1x 8th Intervention):** Expert in Spellcasting and Combat; healing, buff, and reversible prayers + *Turn Undead* (roll-to-turn); *Greater Divine Intervention* grants a single 8th-level cast at Lv 15.
* **Shukenja & Hakima (Cap 7th):** Expert in Spellcasting; Shukenja channels mountain-spirit, purification, weather, and healing prayers; Hakima channels divination, water, protection, and healing prayers.
* **Paladin (Cap 4th, starts Lv 9):** Delayed non-reversed 1e Cleric prayers (1st Lv 9, 2nd Lv 11, 3rd Lv 13, 4th Lv 15).
* **Sohei & Faris (Cap 3rd, starts Lv 5):** Delayed temple/faith prayers (1st Lv 5, 2nd Lv 9, 3rd Lv 13).

### 3. Book of Secrets *(Stonetop Arcana)*
*You find magic, then pay to unlock it.*
* Uses **Stonetop Major and Minor Arcana** rules: spells and rites are unearthed from ruins, dark tomes, sacred groves, ancient idols, or old-world traditions as player-facing double-sided cards with 1–5 concrete unlock prerequisites/sacrifices and baked-in risks.
* **Druid (Cap 7th):** Expert in Spellcasting and Combat; Wisdom-governed nature, weather, beast, and elemental Arcana.
* **Kahin (Cap 7th) & Ranger (Cap 3rd, starts Lv 5):** **Lower-speed Arcana users** who unlock and accumulate primal Arcana at a slower pace.
* **Necromancer (Cap 7th):** Dark folk and late-Numenorean necromantic Arcana unearthed from ruins and forbidden tomes.

### 4. Book of Disciplines *(Rolemaster Power Points)*
*You train in set paths and tire as you draw on them.*
* Uses Rolemaster Power Points, learned spell lists, and a skill roll to cast. Depleting your Power Point pool degrades your casting roll: **\-2** at 3/4 or less, **\-4** at 1/2 or less, and **\-6** at 1/4 or less. A failed roll does not expend the spell unless you roll a natural 1 or miss the required total by 20 or more, which triggers a mishap.
* **Mentalist \[Enchantment\], Divine Channeler & Spellfire Caster (Cap 7th):** Full Power Point progression.
* **Bard (Cap 3rd, starts Lv 2):** **Slow-progression** Power Point casting.

### 5. Book of Sorcery *(5e Spell Slots)*
*You were born with it.*
* Standalone class book: [`Classes/Sorcerer.md`](Classes/Sorcerer.md).
* **Sorcerer \[Illusion, Abjuration & Conjuration (Air)\] (Cap 7th):** Uses **5e spell slots** (capped at 7th level), **Font of Magic / Metamagic**, links to ***Grim Hollow* Transformations** (except *Lunar Sorcery*, which controls its bloodline through the Towers of High Sorcery), and chooses a **Sorcerous Origin (Subclass)** at Level 1:
  * **Draconic Bloodline (Draconic Sorcery):** Dragon-blooded resilience (natural scales/extra vitality), elemental affinity, and Draconic Spells (can choose from **Primordial** Transformation).
  * **Wild Magic:** Chaotic Feywild surges, Tides of Chaos, and fate-bending rolls (no extra Origin spells; **Fey** Transformation).
  * **Storm Sorcery:** Air, wind, and lightning mastery with tempestuous mobility (**Primordial [Air]** Transformation — *Elemental Surge* only, no dual option).
  * **Frost Sorcery:** Primordial winter and rime wards (**Primordial [Water]** Transformation — *Elemental Surge* only, no dual option).
  * **Shadow Magic:** Shadowfell lineage with darkvision, death-warding, Hound of Ill Omen, and Shadow Spells (must choose **Spectre** or **Hag** Transformation).
  * **Divine Soul:** Celestial or planar bloodline granting access to Cleric prayers alongside Sorcerer spells.
  * **Aberrant Mind (Aberrant Sorcery):** Far-Realm psionic telepathy and Psionic Spells (**Aberrant Horror** Transformation).
  * **Haunted:** Restless-spirit sorcery (must choose **Lich** or **Spectre** Transformation).
  * **Hungering Dark:** Void-devouring sorcery (must choose **Aberration** or **Ooze** Transformation).
  * **Skinshifter:** Feral shapeshifting bloodline (**Lycanthrope** Transformation — must start with it at Level 1).
  * **Wretched Bloodline:** Cursed undead-tainted lineage (must choose **Ghoul**, **Spectre**, or **Vampire** Transformation).
  * **Lunar Sorcery:** Alignment-bound Three Moons / Towers of High Sorcery—**Full Moon / Solinari** (Good: White Robes, Abjuration & chosen Divination bonus spells), **Crescent Moon / Lunitari** (Neutral: Red Robes, Illusion & chosen Transmutation bonus spells), or **New Moon / Nuitari** (Evil: Black Robes, chosen Enchantment & Necromancy bonus spells); **cannot** obtain a Transformation.

### 6. Book of Fickle Arts *(Shadowdark Roll-to-Cast)*
*It works until it doesn't.*
* Roll `1d20 + Spellcasting bonus + casting stat modifier` against the spell DC. On a success, the spell takes effect and is not expended; on a failure, it locks until a Long Rest. A natural 20 doubles a numerical effect; a natural 1 triggers an arcane mishap.
* **Illusionist \[Illusion\] (Cap 7th):** Pure Shadowdark roll-to-cast; ongoing illusions require a Focus check each round to sustain.
* **Alchemist \[Transmutation\] (Cap 7th):** Wizard Transmutation + object-focused Divination spells, combining WoW crafter rules with Shadowdark roll-to-cast.
* **Diviner \[Divination\] (Cap 7th):** Mythic Theros Oracle mechanics with Shadowdark roll-to-cast on a Cleric-style chassis.
* **Zakharan Elemental Mage (Cap 7th):** Masters Flame, Sand, Sea, or Wind (+1 chosen element; barred from opposing element).

### 7. Book of Ruin *(Charge & Backlash)*
*Power builds until it ruins your enemy or you.*
* Standalone class book: [`Classes/Book_of_Ruin.md`](Classes/Book_of_Ruin.md). Uses Shadowdark roll-to-cast paired with a 0–5 **Charge & Backlash** meter—continued volatile casting widens both your Critical Cast range (up to 15–20) and your self-damaging Backlash range (up to 1–6).
* **Evoker (Cap 7th):** *Combustion* (flame, lightning, force).
* **Maleficant (Cap 7th):** *Dark Magic / Dhar* (shadow, frost, curse, soul-siphon).
* **Defiler (Cap 7th — *Dark Sun*):** Self-inclusive necrotic/Charisma-save defiling radius paired with the *Ash-Mantle* concentration ritual.
* **Ghul Lord (Cap 7th — *Al-Qadim*):** Taboo desert necromancer commanding 1 HD/level undead with progressive corruption.

### 8. Book of Pacts *(Patron Debt)*
*You borrowed it, and the debt will be called in.*
* Standalone class book: [`Classes/Warlock.md`](Classes/Warlock.md).
* **Warlock (Cap 7th):** Fewer known spells (2–10, Shadowdark roll-to-cast with Charisma), **Eldritch Invocations**, **Otherworldly Patrons** (**Noble Genie / *Sha'ir***, **Sorcerer-King / *Dark Sun* Templar**, **Fiend**, **Archfey**, **Great Old One**, **Celestial**, **Hexblade**, **Fathomless**, **Undead**, and **The Vestige**), and the ***Edge of the Empire* Patron Debt (Obligation) system**.

# 6\. Complete Class Roster (Shadowdark & AD\&D 1e/2e Scale)

## Signature Stat Advantage (Level 1 — Core Quartet Only)

Only four baseline classes gain permanent **Advantage on all d20 rolls** with their signature stat from Level 1 as their core engine: **Fighter (Strength)**, **Rogue/Thief (Dexterity)**, **Bard (Charisma)**, and **Sage (Intelligence)**.

## Part I: Core Western / OSR Classes (Recalibrated)

### **Fighter**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** STR, CON \| **Medium (+1):** DEX, CHA \| **Weak (+0):** INT, WIS.  
* **Gear & Skills:** All armor, shields, and weapons. **Specialised** in Combat; **Skilled** in 1 choice (*Athletics, Riding, Climb,* or *Architecture & Engineering*).  
* **Features (No Second Wind / Action Surge / Indomitable):**  
  * *Strength Advantage & Hauler (Lv 1):* Permanent Advantage on all Strength d20 rolls; add positive CON modifier to gear slots.  
  * *Weapon Mastery (Lv 1):* Master **1 weapon** at Lv 1 (+1 weapon at Lv 5, 9, 13, 17\) for **\+1 damage**, increasing by **\+1 per five levels** (+2 Lv 5, \+3 Lv 10, \+4 Lv 15, \+5 Lv 20).  
  * *Sweep vs. Rabble (Lv 1 — 1e AD\&D):* Against foes of **1 HD or less**, make up to **1 melee attack per Fighter level** per round.  
  * *Extra Attacks & Stronghold:* **2 attacks/round at Lv 5**, **3 at Lv 13**. Establish a stronghold and attract men-at-arms at **Name Level (Lv 9\)**. Exclusive eligibility for STR/CON-boosting feats.

### **Barbarian (Outland / Steppe Berserker)**

* **Vitality & Saves:** **1d10** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** STR, CON \| **Medium (+1):** DEX, WIS \| **Weak (+0):** INT, CHA.  
* **Gear & Skills:** Leather, hide, or chain/scale (no plate) and shields; all weapons. **Specialised** in Combat; **Expert** in native *Survival* terrain; **Skilled** in *Climb* and *Swimming*.  
* **Features (1e UA / OA Scale):**  
  * *Fleet & Sixth Sense (Lv 1):* \+10 ft Speed in Light/no armor (Unarmored AC \= 10 \+ DEX \+ CON, shield allowed). Surprised only on 1-in-6; immune to flanking/Backstab bonuses from behind.  
  * *Arcane Distrust (Lv 1):* Refuse arcane scrolls/wands below Lv 9, gaining **\+1 to saves vs. arcane magic** (+1 per 5 levels).  
  * *Battle Fury (Lv 1 — 1/day, \+1/day at Lv 6 & 12):* For 5 rounds gain **\+2 melee damage**, **\+2 vs. Fear/Charm**, and 1d6 temp Concussion Hits, at **\-2 AC** (followed by \-1 fatigue for 1 turn).  
  * *Springing & Extra Attack:* Double standing jump (Lv 3); **2 attacks/round at Lv 5**.

### **Duelist**

* **Vitality & Saves:** **1d10** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** DEX, CHA \| **Medium (+1):** STR, INT \| **Weak (+0):** CON, WIS.  
* **Gear & Skills:** Light/no armor (**no shields**); *Longsword, Shortsword, Scimitar, Rapier, Dagger*. **Specialised** Combat with Duelist blades (**Skilled** otherwise); **Skilled** in *Acrobatics* and *Insight*.  
* **Features:** *Unencumbered Guard (Lv 1):* Off-hand empty grants **\+1 AC** (+2 Lv 6, \+3 Lv 12\) and **\+1 damage** (+1/5 levels). *Blade Bind (Lv 3):* \+1 to hit foes wielding blades. **2 attacks/round at Lv 5**. *Parry (Lv 7):* **1/round Reaction** contested attack roll to deflect one melee hit (1/day riposte on parry at Lv 13).

### **Ranger**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** DEX, WIS \| **Medium (+1):** STR, CON \| **Weak (+0):** INT, CHA.  
* **Gear & Skills:** Light/Medium armor, shields, all weapons. **Expert** Combat; **Basic** *The Natural World*; **Expert** 1 *Survival* terrain & *Bestiaries (Tracking)*; **Skilled** *Move Silently* & *Hide in Shadows*.  
* **Features (1e AD\&D):** Surprise foes 1–3 on d6 in wilds (surprised only on 1 on d6). *Giant & Raider Enemy:* **\+1 damage per 3 levels** vs. humanoids/giant-kin (*goblins, orcs, gnolls, ogres, trolls, giants*). **2 attacks/round at Lv 5**. Delayed **1st–3rd-level** Druid magic starting at **Level 5** (1st Lv 5, 2nd Lv 9, 3rd Lv 13) as a **lower-speed Stonetop Arcana** user. Must own only what mount/pack can carry.

### **Cavalier (1e *Unearthed Arcana*)**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** STR, CON \| **Medium (+1):** DEX, CHA \| **Weak (+0):** INT, WIS.  
* **Gear & Weapon Tiers:** All armor (wears heaviest available in battle) and shields; **Basic** *Law & Heraldry* and **Skilled** *Animal Handling (Riding)*.  
  * **Specialised Combat (Weapons of Choice):** **Lance** at **Lv 1**; 1 chosen sword (*Longsword, Broadsword,* or *Scimitar*) at **Lv 3**; 1 chosen horseman's weapon (*Horseman's Mace, Flail,* or *Military Pick*) at **Lv 5**.  
  * **Expert Combat:** All other Cavalier-proficient melee weapons.  
  * **Basic Combat:** Ranged weapons and peasant polearms.  
* **Code of Chivalry & Features:** Bound by the noble *Code of Chivalry* (must engage worthy foes honorably and eschew cowardly ranged or ambush tactics).  
  * *Horsemanship & Mounted Charge (Lv 1):* **x2 mounted lance charge damage**, control a warhorse in melee without hands, and **\+2** to resist being unhorsed.  
  * *Fearless Heart (Lv 1):* **Immune to Fear** (mundane and magical) and **\+2 saves vs. Charm/Illusion**; allies within 10 ft gain \+1 vs. Fear.  
  * *Extra Attacks:* **2 attacks/round at Lv 5** with Weapons of Choice (**Lv 7** with other melee weapons); **3 attacks/round at Lv 13** with Weapons of Choice.

### **Paladin**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** STR, WIS (Faith) \| **Medium (+1):** CON, CHA \| **Weak (+0):** DEX, INT.  
* **Gear & Weapon Tiers:** All armor and shields; **Basic** *Law & Heraldry* and *Theology & Philosophy*.  
  * **Specialised Combat (Weapons of Choice):** **Lance** at **Lv 1**; 1 chosen sword (*Longsword, Broadsword,* or *Scimitar*) at **Lv 3**; 1 chosen horseman's weapon (*Horseman's Mace, Flail,* or *Military Pick*) at **Lv 5**.  
  * **Expert Combat:** All other Cavalier-proficient melee weapons.  
  * **Basic Combat:** Ranged weapons and peasant polearms.  
* **Lawful Alignment, Virtues & Strict Vow:** Strictly **Lawful Good**, bound to uphold the **Virtues** (*Honor, Truth, Mercy, Valor, Humility, Charity*). Must tithe **10%+** of all treasure immediately, retain **\<=10 magic items** (max 1 armor, 1 shield, 4 weapons, 4 misc.), and refuse evil associates. Any willing chaotic act or breach of virtue revokes Paladin abilities until formal **Atonement** (penance from a high-level Lawful Good cleric); a deliberate evil act permanently reduces the character to a standard Fighter.  
* **Features (AD\&D 1e — No Smite):**  
  * *Detect Evil, Disease Immunity & Protection (Lv 1):* Concentrate to *Detect Evil* up to 60 ft; immune to all disease; permanent *Protection from Evil* (\-1 to evil/summoned attack rolls vs. you, \+1 all saves; expands to a 10-ft aura at Lv 7).  
  * *Lay on Hands & Cure Disease (Lv 1):* **1/day** heal 2 Concussion Hits/level (or 1 Wound at Lv 5+); *Cure Disease* **1/week per 5 levels** (1/wk Lv 1–5, 2/wk Lv 6–10, 3/wk Lv 11+).  
  * *Turn Undead, Warhorse & Extra Attack:* *Turn Undead* at **Lv 3** (as Cleric \-2 levels, roll-to-turn); summon bonded **Warhorse** at **Lv 4** (once per 10 years); **2 attacks/round at Lv 5** with Weapons of Choice (**Lv 7** with other melee weapons) and **3 attacks/round at Lv 13** with Weapons of Choice.  
  * *1e Cleric Prayers (Lv 9 — Shadowdark Roll-to-Cast):* Access **1st–4th-level** non-reversed 1e AD\&D Cleric spells (1st Lv 9, 2nd Lv 11, 3rd Lv 13, 4th Lv 15; cannot use clerical scrolls). Cast via **Shadowdark roll-to-cast** (1d20 \+ Faith mod; failure locks that spell until a Long Rest; a **natural 1** displeases your deity and locks the spell until **Atonement/Penance** is performed).

### **Cleric & Druid**

* **Cleric (1d6 Concussion \| Expert Combat & Spellcasting \| Cap 7th \+ 1x 8th):** Light/Medium armor & shields (Heavy for militant orders); **Faith** stat governs reversible prayers via **Book of Prayers** (nat 1 requires Penance/Atonement) and *Turn Undead* (roll-to-turn, locks on failure per encounter); *Greater Divine Intervention* (Lv 15, 1x 8th-level cast).  
* **Druid (1d6 Concussion \| Expert Combat & Spellcasting \| Cap 7th):** Non-metal leather/wooden shields; sickle, staff, spear, sling; *Druidic*; **Basic** *Natural World* (**Expert** *Herbalism*). Channels primal magic via **Stonetop Major and Minor Arcana** (double-sided unearthed rite/relic cards with prerequisites and risks). Lv 3: identify flora/fauna/pure water & pass through overgrowth. Lv 5: \+2 saves vs. fire/lightning/fey. **Lv 7 Wild Shape (1e AD\&D):** Shift into normal bird, reptile, or mammal (**1/day each**, healing 1d6 Concussion Hits, keeping own Wounds).

### **Monk (1e AD\&D — Odd-Level Chassis & 2d6 Talent Table)**

* **Vitality & Saves:** **1d6** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** DEX, WIS \| **Medium (+1):** STR, CON \| **Weak (+0):** INT, CHA.  
* **Gear & Skills:** No armor or shields. Proficient with **Monk Weapons** (*bo/staff, club, dagger, hand axe, javelin, spear, shortsword, crossbow, polearms*). **Expert** Combat, *Acrobatics, Athletics*; **Skilled** *Move Silently, Hide in Shadows, Perception*; **Basic** *Find Traps, Remove Traps, Pick Locks*.  
* **Automatic Level 1 Baseline:**  
  * *Unarmored Defense:* `AC = 10 + DEX + WIS` while unarmored without a shield.  
  * *Open-Hand Combat:* Unarmed strikes (fists, kicks, knees, elbows—no free hand required) use DEX or STR **to-hit** and roll the Monk's unarmed die (no stat mod to damage).  
  * *Open-Hand Stun:* Whenever an unarmed attack beats the target's AC by **5 or more**, the target is **Stunned** (1 round no save, or CON save vs. 1d4 rounds).  
  * *Monk Weapon Damage Bonus:* Add **\+1 damage per 2 Monk levels** (+1/2 level, rounded down) to successful attacks with Monk weapons.  
* **Automatic Odd-Level Progression:**  
  * *Unarmed Die:* **1d4** (Lv 1), **1d6** (Lv 3), **1d8** (Lv 5), **1d10** (Lv 9), **1d12** (Lv 13), **2d6** (Lv 17).  
  * *Open-Hand Attacks/Round:* **1** (Lv 1–6), **2** (Lv 7), **3** (Lv 11), **4** (Lv 15).  
  * *Monk Weapon Attacks/Round:* **1** (Lv 1–8), **2** (Lv 9), **3** (Lv 17; +1 every 8 levels open-ended).  
  * *Unarmored Movement:* \+5 ft at Lv 3, \+10 ft at Lv 7, \+15 ft at Lv 11, \+20 ft at Lv 15.  
* **Even-Level 2d6 Talent Table (Gain Next Unowned Step in Track):**  
  * **2 — Quivering Palm (Limit 1):** **1/week** unarmed strike sets lethal vibrations in a living foe of **HD \<= your level**; trigger within 1 day/level (CON save or death / 1d6 direct Wounds).  
  * **3 — Death Blow (Limit 1):** Against a **Stunned** foe (or on a hit beating AC by 10+), unarmed strikes deal **1 direct Wound** bypassing Concussion Hits.  
  * **4 — Evasion (Limit 2):** (1) **0 damage** on a successful save vs. area effects; (2) **half damage** even on a failed save.  
  * **5 — Iron Mind (Limit 3):** (1) *Mind Mask* (Advantage vs. ESP/mind-reading); (2) *Calm Spirit* (+2 saves vs. Charm/Hypnosis/Suggestion/Beguiling); (3) *Unbreakable Will* (immune to *Geas/Quest*, treated as 18 INT vs. telepathy/psionics).  
  * **6 — Agile Defense (Limit 3):** (1) *Deflect Missiles* (Reaction DEX save to deflect 1 non-magical missile/round); (2) *Slow Fall* (0 fall damage up to 30 ft near a wall); (3) *Feather Descent* (0 fall damage from any height within 8 ft of a wall).  
  * **7 — Attribute / Feat (DEX/WIS, Limit 4):** \+2 to DEX or WIS (or \+1 to both), up to 20, or a Feat.  
  * **8 — Weapon Mastery (5e, Limit 3):** Unlock the **5e Weapon Mastery property** for 1 proficient Monk weapon per roll.  
  * **9 — Body Purity (Limit 2):** (1) *Immaculate Body* (immune to disease, *Haste*, and *Slow*); (2) *Venom Immunity* (immune to all poisons).  
  * **10 — Ascetic Trance (Limit 2):** (1) *Feign Death* (cataleptic trance 2 turns/level); (2) *Self-Healing* (**1/day** out-of-combat heal `1d4 + 1 + Lv/2` Concussion Hits).  
  * **11 — Voice of Nature (Limit 2):** (1) *Speak with Animals* at will; (2) *Speak with Plants* at will.  
  * **12 — Grandmaster's Choice:** Choose any result on this table.

### **Bandit, Bard, Rogue (Thief), Assassin, Sage & Primary Wizards (Recalibrated)**

* **Bandit (1d6 Concussion \| Expert Combat):** Light/Medium armor & shields. \+1 to hit and \+1d4 damage when outnumbering 2-to-1 or in Round 1 ambush (may deal nonlethal knockout); 1/encounter *Dirty Trick* (grit/trip, DEX save); **2 attacks at Lv 7**.  
* **Bard (1d6 Concussion \| Skilled Combat \| Cap 3rd-Lv Spells):** Light armor (no shield); **Charisma Advantage**; **Expert** *Performance & Persuasion*. *Battle Chant / Fascinate* (**1/day** \+ 1/4 levels: allies within 30 ft gain \+1 to hit and Fear saves while chanting). 1st–3rd level **slow-progression Power Point** spells from Lv 2 *(or spell-less* **Warden**: Medium armor/shield, Expert Combat, rumor network).  
* **Rogue / Thief (1d4 Concussion \| Skilled Combat):** Light armor (no shield); **Dexterity Advantage**; **Specialised** in the 8 core thief skills (*Pick Pockets, Open Locks, Find Traps, Remove Traps, Set Traps, Move Silently, Hide in Shadows,* and *Climb Walls*—which may continue advancing beyond 20th level); **Basic** *Runes & Ciphers*; *Thieves' Cant*. **Backstab:** Unaware/behind melee strike (or hidden shot \<=30 ft) grants **\+4 to hit** and **x2 weapon die** (Lv 1), **x3** (Lv 5), **x4** (Lv 9), **x5** (Lv 13). *Decipher Script* (Lv 4); *Read Scrolls* (Lv 10, backfire on fail). *(No Uncanny Dodge/Evasion.)*  
* **Assassin (1d4 Concussion \| Skilled Combat):** Light armor (no shield); **Expert** thief skills \+ *Disguise* & *Poisons*; Advantage on *Disguise, Hide, Move Silently* (no blanket DEX Advantage); 1 Weapon Mastery; Backstab (x2\-\>x5); **Lv 3 Death Study:** 3-round unseen study \+ melee Backstab forces CON save or 1d4 direct Wounds.  
* **Sage (1d4 Concussion \| Basic Combat \| Cap 6th-Lv Spells):** No armor; **Intelligence Advantage**; **Basic** 1 Knowledge Domain, **Expert** 1–2 specialties, **Skilled** 1 cross-domain specialty. \+2 on 10-min+ book inquiry; **1/day** *Held Spell* (Lv 3); \+2 *Monograph* tome (Lv 5); scholarly **Vancian** magic unlocking 1 spell level from research at **Lv 1, 3, 7, 11, 15, and 19** (up to **INT modifier** spells known/researched per spell level; max **1 memorized spell per spell level**; max spell level **`INT − 12`**; research `DC = 5 x spell level`).  
* **Primary Arcane Casters (1d4 Concussion \| Specialised Spellcasting, Basic Combat):** No armor; governed by Section 5 engines (*Magic-User* \[9th Vancian\], *Illusionist, Necromancer, Alchemist, Diviner, Mentalist, Spellfire Caster* \[7th cap\]). **Sorcerer** ([`Classes/Sorcerer.md`](Classes/Sorcerer.md)), **Warlock** ([`Classes/Warlock.md`](Classes/Warlock.md)), and **Evoker & Maleficant** ([`Classes/Book_of_Ruin.md`](Classes/Book_of_Ruin.md)) each have their own standalone class books.

## Part II: 1st Edition *Oriental Adventures* Classes

Eastern / Kara-Tur classes observe **Honor** (dishonorable acts impose \-4 on clan/caste reaction rolls and strip noble patronage).

### **Samurai (1e OA)**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** STR, WIS \| **Medium (+1):** CON, CHA \| **Weak (+0):** DEX, INT.  
* **Fealty & Gear:** Lamellar/splint (*o-yoroi*), shields, all weapons (ancestral *daisho*—katana & wakizashi—plus *daikyu* great bow). Sworn to a *daimyo* under *Bushido* (becoming *ronin* if dishonored). **Specialised** in Combat; **Skilled** in *Riding*, *Law & Heraldry*, and one courtly art (*Languages & Letters* calligraphy/poetry or *Performance*).  
* **Features:**  
  * *Ancestral Daisho (Lv 1):* Weapon Mastery (\+1 damage, \+1 per 5 levels) with your ancestral **Katana** (adding **Daikyu** bow at Lv 4).  
  * *Kiai Shout (Lv 1 — 1/day, \+1/day every 4 levels):* For **1 round**, raise effective Strength to **18** (\+4 to hit/damage; or gain **\+2** to hit/damage if STR is already 18+).  
  * *Wary Spirit (Lv 3):* Surprised only on 1-in-6.  
  * *Extra Attack & Fearless Heart (Lv 5):* **2 attacks/round** (**3 at Lv 13**) and **Immunity to Fear** (mundane and magical).

### **Bushi (Ashigaru / Mercenary Foot-Soldier — 1e OA)**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** STR, CON \| **Medium (+1):** DEX, CHA \| **Weak (+0):** INT, WIS.  
* **Gear & Skills:** Light/Medium munition armor, shields, all weapons. Common-born soldier unbound by noble tithes. **Specialised** in Combat; **Skilled** in *Survival*, *Athletics*, and *Craft (Weaponsmith/Armorer)*.  
* **Features:** *Battlefield Scavenger (Lv 1):* Repair dented gear overnight without a forge and gain **\+1 AC** in nonmagical Light/Medium piecemeal armor. *Desperate Lunge (Lv 1 — 1/day, \+1/day at Lv 5 & 9):* **\+2 to hit and damage** on one strike (plus Fighter Sweep vs. \<= 1 HD foes). **2 attacks/round at Lv 5**, **3 at Lv 13**.

### **Kensai ("Sword Saint" — 1e OA)**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** DEX, WIS \| **Medium (+1):** STR, CON \| **Weak (+0):** INT, CHA.  
* **Ascetic Code:** **No armor, no shields, and no magic weapons**—seeks perfection in **1 chosen mundane weapon type** (using an enchanted weapon forfeits Kensai features and Honor). **Specialised** Combat with chosen weapon (**Basic** with others); **Skilled** in *Insight*.  
* **Features:** *Single-Weapon Perfection (Lv 1):* Unarmored AC \= 10 \+ DEX \+ 1 (+1 AC at Lv 4, 8, 12, 16); gain **\+1 Initiative** and **\+1 damage** (+1 per 4 levels; counts as magical vs. monster immunity from Lv 5). *Ki Maximization (Lv 3 — 1/day, \+1/4 levels):* Declare before rolling damage on a hit to deal **maximum weapon die damage**. **2 attacks/round & Fear Immunity at Lv 5** (**3 attacks at Lv 13**).

### **Sohei (Temple Warrior-Monk — 1e OA)**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** WIS (Faith), CHA \| **Medium (+1):** STR, CON \| **Weak (+0):** DEX, INT.  
* **Monastery Rule & Gear:** Light/Medium lamellar; temple polearms (*naginata, spear, halberd, staff*) and simple weapons. Abstains from meat (fish allowed) and answers monastery defense calls. **Expert** in Combat; **Basic** in *Theology & Philosophy*.  
* **Features:**  
  * *Temple Weapon Focus (Lv 1):* **\+1 to hit and \+1 damage** with one chosen monastery weapon.  
  * *Ki Frenzy (Lv 3 — 1/day, \+1/day at Lv 8 & 13):* For 1 turn (10 rounds), gain **\+1 AC**, **\+10 ft Speed**, **\+1 to hit/damage**, **\+1 all saves**, and deflect 1 missile/round on a **DC 15 DEX save**.  
  * *Final Word & Minor Prayers (Lv 5+):* At **0 Concussion Hits**, remain conscious and keep fighting on Wounds (\+1 to hit/damage) until combat ends or Wounds reach 0\. Channel **1st–3rd-level** Shukenja warding/healing prayers starting at **Level 5** via **Book of Prayers** (1st Lv 5, 2nd Lv 9, 3rd Lv 13); **2 attacks/round at Level 7**.

### **Shukenja (Wandering Mountain Priest — 1e OA)**

* **Vitality & Saves:** **1d6** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** WIS (Faith), CHA \| **Medium (+1):** STR, CON \| **Weak (+0):** DEX, INT.  
* **Ascetic Vows:** Padded/leather robes (no metal armor/shields); staff, spear, sling (max 2 weapons). Bound by **Poverty, Non-Violence & Vegetarianism** (must donate excess wealth to shrines/poor and avoid needless killing of living mortals; full zeal against evil spirits/undead). **Expert** Spellcasting, **Skilled** Combat (1d4 basic unarmed defense).  
* **Features:** Channels 1st–7th level spirit, divination, purification, weather, and healing prayers (*Augury, Advice, Commune with Spirit, Cure, Calm, Abjure*) via **Book of Prayers** (Faith). 4-hr meditation \= full sleep. *Ki Saving Grace:* **1/day** (+1/4 levels) declare before rolling to add **\+3 to any saving throw**.

### **Wu Jen (Sorcerer of the Five Elements — 1e OA)**

* **Vitality & Saves:** **1d4** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** INT, WIS \| **Medium (+1):** CON, CHA \| **Weak (+0):** STR, DEX.  
* **Gear & Tongues:** No armor; staff, dagger, dart (\+1 to hit with 1 chosen weapon). Speaks *Tengu* and *Oni* (\+2 parley with spirit-folk/oni). **Specialised** Spellcasting, **Basic** Combat.  
* **Features (Cap 7th Level):** Vancian prepared magic of the Five Elements (*Earth, Fire, Metal, Water, Wood*) and spirits. **Personal Taboos:** Start with **1 strict eccentric Taboo** at Lv 1 (e.g., *never bathe, never wear red, never eat meat, never sit facing north*), adding **\+1 Taboo at Lv 4, 8, and 12**; breaking any Taboo strips all spellcasting until atonement. *Elemental Ki Surge (1/day, \+1 at Lv 6 & 12):* **\+3 Initiative** for 1 round OR maximize numerical damage/effect of one 1st–3rd-level elemental spell.

### **Yakuza (Syndicate Fixer & Street Enforcer — 1e OA)**

* **Vitality & Saves:** **1d6** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** DEX, CHA \| **Medium (+1):** INT, CON \| **Weak (+0):** STR, WIS.  
* **Kumi Bond & Skills:** Light armor (no shield); wakizashi/shortsword, dagger, club, bow. Tattooed member of a *kumi* crime family (receives small monthly stipend, owes tribute and obedience to the *oyabun*). **Skilled** Combat; **Expert** *Intimidation, Deception, Pick Pockets,* and *Craft (Gaming)*; **Skilled** *Hide in Shadows, Move Silently, Pick Locks*.  
* **Features:** *Underworld Contacts:* **1 reliable city contact per 2 levels** \+ \+2 reaction among commoners/underworld. *Ki Grit (1/day, \+1/4 levels):* **1/round Reaction** when hit to **halve incoming Concussion Hit damage** (rounded up).

### **Ninja (Shinobi Clan Shadow-Agent — 1e OA)**

* **Vitality & Saves:** **1d4** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** DEX, INT \| **Medium (+1):** STR, CON \| **Weak (+0):** WIS, CHA.  
* **Cover Identity & Gear:** Mandatory mundane cover profession/identity; light *shinobi* garb (no shield); *ninjato*/shortsword, *shuko* climbing claws, *shuriken*, blowgun, *metsubushi* blinding powder. **Skilled** Combat; **Expert** *Hide in Shadows, Move Silently, Climb, Disguise, Pick Locks, Find/Remove Traps, Acrobatics*.  
* **Features:** Backstab (\+4 to hit; x2 Lv 1, x3 Lv 5, x4 Lv 9, x5 Lv 13\) \+ contact/sleep poisons. **Shinobi Ki Arts (1/day each):** *Lv 1:* Hold breath 1 round/level. *Lv 3:* 0 fall damage up to 20 ft within 1 ft of a wall. *Lv 5:* Walk calm water 5 ft/level in 1 move. *Lv 9:* Shadow-meld unseen 1 turn in dim light until attacking.

## Part III: 2nd Edition *Al-Qadim* Classes (Expanded from *Arabian Adventures* Kits)

### **Sha'ir (Genie-Pact Warlock Patron / Summoner)**

*Can be played as the **Noble Genie Patron** for the standalone **Warlock** class (see [`Classes/Warlock.md`](Classes/Warlock.md)), combining Gen spell-fetching with Invocations and the Edge of the Empire Debt system, or standalone as below:*

* **Vitality & Saves:** **1d4** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** CHA, CON \| **Medium (+1):** DEX, WIS \| **Weak (+0):** STR, INT.  
* **Gear & Skills:** No armor; mandatory Quarterstaff \+ *jambiya*/dagger, dart, sling. **Specialised** Spellcasting, **Basic** Combat; **Expert** *Cosmology & Planar Lore (Genies)*; **Skilled** *Persuasion*. Cannot craft permanent magic items.  
* **Features (2e Al-Qadim Gen Fetching — Cap 7th Level):**  
  * *Elemental Gen Familiar (Lv 1):* Bonded tiny **Gen** (*djinnling, efreetkin, daolan, maridan*). No spellbook or daily memorization; dispatch your Gen across the planes to fetch a named spell up to your max tier:  
    * *Recognized Arcane Spell:* Returns in 1d4 \+ spell level **rounds** (DC \= 10 \+ spell level).  
    * *Unfamiliar Arcane or Priest Spell:* Searches 1d6 x spell level **turns (10-min)** (DC \= 13 \+ 2 x spell level).  
    * Roll 1d20 \+ Spellcasting \+ CHA mod on return; if successful, cast once within **3 turns (30 min)** before it fades. Natural 1 draws genie displeasure. A slain Gen cannot fetch spells until dawn.  
  * *Genie Parley & Protection (Lv 3 / Lv 5):* \+2 parley with Janni/Genies; \+2 saves vs. your Gen's element (Lv 5).  
  * *Petition Noble Genie (Lv 9 — 1/week):* Summon a Janni, Djinni, Dao, Efreeti, or Marid to bargain for service (bound by *Edge of the Empire* debt/hospitality costs).

### **Barber (Urban Chirurgeon, Gossip-Broker & Razor-Rogue)**

* **Vitality & Saves:** **1d4** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** DEX, CHA \| **Medium (+1):** INT, CON \| **Weak (+0):** STR, WIS.  
* **Gear & Skills:** Cloth/leather (no shield); razor/dagger, *jambiya*, sling, surgical tools. **Skilled** Combat; **Expert** *Physick & Anatomy, Insight, Persuasion*; **Skilled** *Pick Pockets, Deception, Herbalism*.  
* **Features:** *Chirurgeon's Chair (Lv 1):* 1 turn (10 min) binds injuries for 1d4 \+ INT mod Concussion Hits (**1/day per patient**) or \+2 save vs. poison/disease; at **Lv 7**, **1/day** 1-hr surgery restores **1 lost Wound** (DC 15 Physick). *Ear of the Souk (Lv 1):* 1 hr shaving/tea gathers bazaar rumors & prices (DC 12). *Arterial Cut (Lv 3):* Against surprised/flanked/restrained living foes, razor deals **x2 weapon die** (x3 Lv 9\) \+ 1 bleed/round until bound.

### **Holy Slayer (Sectarian Vow-Assassin)**

* **Vitality & Saves:** **1d4** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** DEX, INT \| **Medium (+1):** STR, CON \| **Weak (+0):** WIS, CHA.  
* **Sect Vow:** Light armor (no shield); *jambiya*, scimitar, blowgun, garrote. Sworn to a hidden sect (*Soft Whisper, Wrathful, Everlasting*); **forbidden to kill for private coin** (acts only on Grandmaster's contract or self-defense). **Skilled** Combat; **Expert** *Disguise, Hide in Shadows, Move Silently, Climb*; **Basic** *Theology*.  
* **Features:** *Marked by Fate (Lv 1):* Against a contracted target (or foe studied 3 rounds unseen), gain **\+2 to hit**, \+2 vs. Fear/Charm, and Backstab (x2 Lv 1, x3 Lv 5, x4 Lv 9, x5 Lv 13). *Zealot's Silence (Lv 3):* \+3 saves vs. *ESP*/charm interrogation \+ blade-venom crafting.

### **Mamluk (Tattooed Brotherhood Soldier)**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** STR, CON \| **Medium (+1):** DEX, CHA \| **Weak (+0):** INT, WIS.  
* **Regiment Bond:** All armor, shields, scimitars, lances, bows. Facial/arm brotherhood tattoos (*The Steadfast, The Dutiful*); draws free munition arms and barracks lodging in return for mandatory muster. **Specialised** Combat; **Skilled** *Riding, Law & Heraldry*.  
* **Features:** *Shield-Brother Wall (Lv 1):* Fighting within 5 ft of an armed ally grants **\+1 AC** to you and one adjacent ally and prevents flanking; Weapon Mastery (\+1 damage, \+1/5 levels) in 1 regiment weapon (2 Lv 6, 3 Lv 12). \+2 vs. Fear/rout under regiment banner (Lv 3); **2 attacks/round at Lv 5**, **3 at Lv 13**.

### **Corsair (Warm-Sea Swashbuckler)**

* **Vitality & Saves:** **1d8** Concussion Hits (Lv 1–10) \+ Wounds \| **Strong (+2):** DEX, CHA \| **Medium (+1):** STR, INT \| **Weak (+0):** CON, WIS.  
* **Armor Rule:** Light or no armor (**loses all Corsair features in Medium/Heavy armor**); cutlass/scimitar, *jambiya*, shortbow. **Specialised** Combat; **Expert** *Craft (Sailor/Seamanship)* & *Climb*; **Skilled** *Swimming, Geography & Navigation*.  
* **Features:** *Sea-Legs & Paired Steel (Lv 1):* **\+1 AC** in Light/no armor (+2 Lv 8), ignore pitching-deck/rigging penalties, and gain **\+1 to hit** with paired scimitar \+ *jambiya* (plus a 1d4 off-hand dagger strike on a natural 16+ main hit). Swing on rigging without Opportunity Attacks (Lv 3); **2 attacks/round at Lv 5**.

### **Desert Rider & Faris**

* **Desert Rider (1d8 Concussion \| Strong STR, CON \| Specialised Combat):** Light armor & hide shield; lance, scimitar, composite bow. **Expert** *Riding (Horse/Camel)* & *Survival (Desert)*. Fire bows at full gallop with **no penalty**; **x2 mounted lance charge damage** (Lv 1); swift desert steed (1.5x overland travel, Lv 3); **2 attacks/round at Lv 5**.  
* **Faris — Holy Cavalier of Fate (1d8 Concussion \| Strong WIS/Faith, CHA \| Expert Combat \| Cap 3rd-Lv Prayers):** Bound by the **Law of Salt & Hospitality** (3-day sanctuary even to blood-enemies). \+2 Insight vs. deceit; **1/day** *Lay on Hands* (2 Concussion Hits/level); bonded desert war-mount & **2 attacks/round at Lv 5**; delayed **1st–3rd-level** faith prayers starting at **Level 5** via **Book of Prayers**.

### **Hakima, Kahin, Rawun, Elemental Mage & Ghul Lord**

* **Hakima — Wise Woman (1d6 Concussion \| Expert Spellcasting, Basic Combat \| Cap 7th):** Unarmored tribal seeress; **Expert** *Insight* & *Astrology/Divination*. Immediate passive WIS save against any illusion, magical disguise, or lie; **1/day** *Evil Eye Ward Tea* (\+2 vs. curses/charms); channels divination, water, protection, and healing prayers via **Book of Prayers** (Faith).  
* **Kahin — Idol-Priest (1d6 Concussion \| Expert Spellcasting, Skilled Combat \| Cap 7th):** Cloth/leather desert nature-priest; **Expert** *Survival (Desert)* & *Geology*. Sense water/oases & sandstorms within 5 miles (**1/day**); sun/sand/stone/beast magic via ancient idols as a **lower-speed Stonetop Arcana** user; **Lv 7 Desert Beast Form** (2/day hawk, jackal, or serpent).  
* **Rawun — Poet of Fate (1d6 Concussion \| Skilled Combat \| Cap 3rd-Lv Spells):** **Expert** *Performance (Poetry), History, Law & Heraldry* (trades blanket CHA Advantage for the *Evil Eye*). **1/day** (+1/4 levels) *Verse of Fate*: grant allies within 30 ft \+1 to hit/saves for 1 turn OR curse a foe with \-2 to attacks/checks for 1 turn (CHA save negates). 1st–3rd level spells from Lv 2\.  
* **Zakharan Elemental Mage (1d4 Concussion \| Specialised Spellcasting \| Cap 7th):** Masters **Flame, Sand, Sea, or Wind** (barred from opposing element) via **Shadowdark roll-to-cast** (\+1 to chosen element; mundane element hazard immunity at Lv 5).  
* **Ghul Lord (1d4 Concussion \| Specialised Spellcasting \| Cap 7th):** Taboo necromancer (*Complete Sha'ir's Handbook*) using the **Critical & Backlash** casting engine ([`Classes/Book_of_Ruin.md`](Classes/Book_of_Ruin.md)); commands 1 HD/level desert undead/ghuls with darkvision, paying progressive corruption costs (cadaverous pallor, \-2 reaction with living folk/beasts, \-1 in direct midday sun from Lv 5).  
* *Kit Variants:* **Askar** (city-watch Fighter), **Sa'luk** (freebooter Bandit), **Matrud** (outcast Ranger/Bandit), **Beggar-Thief / Merchant-Rogue** (urban Thieves), **Pragmatist / Ethoist / Moralist** (Cleric orders).

# 7\. Hit Points & Level Advancement

## Split Vitality: Concussion Hits & Wounds

* **Concussion Hits (First 10 Levels Only):** Roll 1 die per level for Levels 1–10 (no fixed averages) and add your Constitution modifier **once** to the total pool:  
  * **1d10:** Barbarian, Duelist  
  * **1d8:** Fighter, Cavalier, Samurai, Bushi, Kensai, Sohei, Mamluk, Corsair, Desert Rider, Faris, Ranger, Paladin  
  * **1d6:** Cleric, Druid, Shukenja, Hakima, Kahin, The Open Hand (Monk), Bandit, Yakuza, Bard, Rawun  
  * **1d4:** Rogue (Thief), Assassin, Ninja, Holy Slayer, Barber, Sage, Magic-User, Wu Jen, Sha'ir, Zakharan Elemental Mage, Ghul Lord, Maleficant, Defiler, Specialist Wizards  
* **Wounds (Uncapped):** Gain **1 Wound per level** across all levels, plus your **highest ability modifier added once** (which may also be Constitution).

## Odd & Even Level Progression

* **Odd Levels (Fixed Progression):** Grant fixed class milestones—Backstab multiplier upgrades (Thief and Assassin), new spell levels, extra attacks (Level 5 for warriors; Level 7 for Bandit; Level 13 third attack for Fighter, Samurai, Bushi, Kensai, Mamluk, and Cavalier/Paladin Weapons of Choice), and core class features.  
* **Even Levels (Class Talent Rolls):** Roll or select from your class's even-level talent table:  
  * **Primary Stat Gain:** \+2 to one primary stat, or \+1 to two primary stats (up to 20 below Lv 20; 30 at Lv 20+).  
  * **Primary / Secondary Stat Gain:** \+1 to two stats (non-primary stats cannot exceed 18).  
  * **Mastery Upgrade:** Weapon Mastery or Spellcasting Mastery advancement.