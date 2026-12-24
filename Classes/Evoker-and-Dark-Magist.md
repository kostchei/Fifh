---
system: FifEd
section: Classes
status: draft
source: Fantasy RPG Ruleset — Working Draft 0.5.md
---

# Book of Ruin — Evoker, Dark Magist, Defiler & Ghul Lord

**Evokers**, **Dark Magists**, **Defilers**, and **Ghul Lords** share a volatile, high-risk/high-reward casting book built around **Shadowdark roll-to-cast** paired with an escalating **Charge & Backlash** engine (inspired by the *Warhammer Online* Bright Wizard's **Combustion** and Dark Elf Sorcerer's **Dark Magic**). The harder you push your casting, the wider your **Critical range** grows—and the wider your **Backlash range** grows right alongside it.

---

## Shared Class Chassis (Working Draft 0.5 Scale)

* **Vitality:** **1d4** Concussion Hits (Lv 1–10) + CON modifier once + **Wounds** (1/level + highest ability modifier once).
* **Saving Throws:** **Strong (+2):** Intelligence, Wisdom | **Medium (+1):** Constitution, Charisma | **Weak (+0):** Strength, Dexterity. *(All tracks improve by +1 at levels 5, 10, 15, 20+.)*
* **Proficiency Tracks:** **Specialised** in Spellcasting; **Basic** in Combat.
* **Armor & Weapons:** No armor or shields while casting arcane spells (Global Armor Prohibition). Proficient with quarterstaff, dagger, dart, and sling.
* **Skills:** **Basic** in *Arcana & Thaumaturgy*; **Skilled** in **1** choice (*Alchemy, Cosmology & Planar Lore, Intimidation,* or *Runes & Ciphers*).
* **Primary Stats:** Intelligence and Wisdom (may rise to 20 below Lv 20, and 30 at Lv 20+).
* **Spell Level Ceiling:** **7th-Level Cap** (1st Lv 1, 2nd Lv 3, 3rd Lv 5, 4th Lv 7, 5th Lv 9, 6th Lv 11, 7th Lv 13).

---

## 1. The Charge & Backlash Engine

Both classes use **Shadowdark roll-to-cast** (`1d20 + Spellcasting bonus + INT modifier` vs. `DC 10 + spell level`), modified by a **Charge Meter** running from **0 to 5**:

| Charge Tier | Critical Cast Range | Backlash Range | Backlash Self-Damage |
| :---: | :---: | :---: | :--- |
| **0** (Cold) | 20 | 1 | Standard Arcane Mishap (no explosion) |
| **1** | 19–20 | 1–2 | `1d4` Concussion Hits |
| **2** | 18–20 | 1–3 | `2d4` Concussion Hits |
| **3** | 17–20 | 1–4 | `3d4` Concussion Hits |
| **4** | 16–20 | 1–5 | `4d4` Concussion Hits |
| **5** (Peak) | 15–20 | 1–6 | `5d4` Concussion Hits (+1 direct Wound on a natural 1) |

### How Charge Flows
* **Building Charge:** Every time you cast a **volatile offensive or blasting spell** (success or failure), your Charge increases by **+1** (max 5) *after* the roll is resolved.
* **Safe Spells:** Pure utility, light, or defensive spells (marked *Safe*) do not add Charge and do not trigger a Backlash explosion (a natural 1 still fails and locks the spell normally).
* **Critical Cast:** Rolling within your **Critical Cast Range** succeeds automatically (unless the DC is impossible) and doubles one numerical effect (damage, targets, or duration), plus triggers your tradition's **Critical Surge**.
* **Backlash Explosion:** Rolling within your **Backlash Range** causes the spell to fail and lock until a Long Rest, deals the listed **Backlash Self-Damage** to you, and **resets your Charge to 0**.
* **Cooling / Venting:** Charge drops by **1** at the end of any round in which you do not cast a volatile spell, and resets to **0** after 1 turn (10 minutes) out of combat.

---

## 2. The Four Traditions

### Evoker (*Combustion* — Flame, Lightning & Raw Force)
*You channel incandescent elemental fury until the air around you shimmers and cracks.*
* **Lv 1 — Combustion Surge:** On a **Critical Cast** with an Evocation spell, in addition to doubling one numerical effect, ignite or stagger the target (dealing `+1d4` burn/shock damage at the start of its next turn).
* **Lv 5 — Controlled Burn:** **1/day** (+1/day at Lv 11) declare *Controlled Burn* before rolling: halve any Backlash self-damage if you trigger Backlash on that cast.
* **Lv 9 — Meltdown Vent:** Once per encounter, as your Action when at **Charge 3+**, vent all remaining Charge in a 15-ft blast around yourself (`1d6` fire/force damage per Charge spent, DEX save for half) and reset Charge to **0**.

### Dark Magist (*Dark Magic / Dhar* — Shadow, Frost, Necrotic & Soul-Siphon)
*Inspired by the Dark Elf Sorcerer of Warhammer Online, you wrench raw, volatile **Dhar** from the surrounding winds—empowering cruel spells at the cost of freezing soul-backlash.*
* **Lv 1 — Siphon of Dhar:** On a **Critical Cast** with a Dark Magic spell (shadow, frost, curse, or necrotic), in addition to doubling one numerical effect, you siphon vitality—gaining **`1d4` temporary Concussion Hits** (lasting 1 turn) and imposing **−2** on the target's next saving throw.
* **Lv 5 — Feed on Pain:** **1/day** (+1/day at Lv 11) as a **Reaction** when you take Concussion Hit damage from an enemy, convert that shock into **+2 Charge** (max 5) immediately.
* **Lv 9 — Unstable Extraction:** **1/day** cast a spell at **+1 virtual spell level** (e.g., empower a 4th-level spell as 5th) by immediately taking **+2 Charge** *before* rolling the cast check (raising both your crit and backlash odds on that roll).

### Defiler (*Dark Sun* — Life-Draining Ash & Desolation)
*Tearing vitality straight out of the living soil—and every living soul standing within reach, including yourself—to fuel your magic, you leave sterile rings of black ash wherever you cast and earn the mortal hatred of druids, rangers, and free folk.*
* **Lv 1 — Defiling Radius (Self-Inclusive Necrotic Drain):** Every volatile cast that builds Charge withers all plant life within a **`5 ft × Charge` radius centered on you** into lifeless ash and lashes **every living creature in that radius—including you—**with **`1d4` necrotic damage per Charge tier** (Charisma save for half; failed save also imposes **−1** on saves against your spells until your next turn). On a **Critical Cast**, double one numerical effect and add `+1d4` necrotic damage to the Defiling Radius.
* **Lv 1 — Signature Spell: *Ash-Mantle* (1st-Level Ritual, Concentration — Safe):** You automatically know *Ash-Mantle*, a *Safe* spell (never builds Charge or triggers Backlash) that may be cast normally or as a **10-minute Ritual**.
  * **Duration (*Hex* Scaling):** **1 hour** (1st–2nd level), **8 hours** when upcast to **3rd–4th level**, or **24 hours** when upcast to **5th+ level** (Concentration).
  * **Effect:** While maintaining Concentration, whenever you make a **Charisma saving throw against necrotic damage** (including your own Defiling Radius and *Raze the Earth*), you take **no damage and suffer no secondary effect on a success**, and **half damage on a failed save**. *(If an enemy breaks your Concentration mid-battle, your own defiling radius drains you at full force.)*
* **Lv 5 — Draw the Land Dry:** **1/day** (+1/day at Lv 11) when you roll a **Backlash**, dump the backlash into the surrounding earth instead—expanding the Defiling Radius to `10 ft × Charge` (permanently sterilizing the ground and forcing the Charisma save vs. necrotic damage on all living creatures inside, including you) to **negate** the Backlash self-damage (you still lose the spell and reset Charge to 0; cannot be used on already-sterile ash or stone).
* **Lv 9 — Raze the Earth:** **1/day** scorch a **30-ft radius centered on you** into sterile ash—dealing **`3d6` necrotic damage** to every living creature in the radius, including you (Charisma save for half)—to cast a spell with **Advantage** (or at **+1 virtual spell level**), jumping immediately to **Charge 4** before rolling.

### Ghul Lord (*Al-Qadim* — Taboo Desert Necromancer)
*A forbidden necromancer of the *Complete Sha'ir's Handbook* tradition who channels volatile grave-magic through the Dark Magic / Backlash engine, paying progressive corruption costs for dominion over the desert dead.*
* **Lv 1 — Dominion of the Sands & Grave Surge:** Gain Darkvision (60 ft) and command up to **1 HD/level** of desert undead or ghuls. On a **Critical Cast**, double one numerical effect and bolster one undead servant within 30 ft (`+1d4` Concussion Hits and `+1` to its next attack).
* **Lv 5 — Progressive Corruption & Grave-Shield:** Your pallor becomes unmistakably cadaverous (**−2** reaction with living folk and beasts, **−1** to rolls in direct midday sun). In exchange, **1/day** (+1/day at Lv 11) as a **Reaction** when you trigger a **Backlash**, shunt the Backlash damage into one commanded undead within 30 ft instead of yourself.
* **Lv 9 — Call the Great Ghul:** **1/week** raise or bind a major desert undead (up to your level in HD) by immediately taking **+3 Charge** and enduring a midnight grave-rite.

---

## 3. Odd-Level Fixed Progression & Even-Level 2d6 Talent Table

### Odd-Level Fixed Milestones (Levels 1–20)

| Level | Spellcasting (Specialised) | Combat (Basic) | Max Spell Level | Fixed Class Feature |
|---:|---:|---:|---:|---|
| 1 | +1 | +0 | 1st | Charge & Backlash Engine (0–5), Lv 1 Tradition Surge |
| 2 | +2 | +0 | 1st | *Even-Level 2d6 Talent Roll* |
| 3 | +3 | +1 | 2nd | 2nd-level spells |
| 4 | +4 | +1 | 2nd | *Even-Level 2d6 Talent Roll* |
| 5 | +5 | +1 | 3rd | 3rd-level spells, Lv 5 Tradition Feature, Saves +1 |
| 6 | +6 | +2 | 3rd | *Even-Level 2d6 Talent Roll* |
| 7 | +7 | +2 | 4th | 4th-level spells |
| 8 | +8 | +2 | 4th | *Even-Level 2d6 Talent Roll* |
| 9 | +9 | +3 | 5th | 5th-level spells, Lv 9 Tradition Feature |
| 10 | +10 | +3 | 5th | *Even-Level 2d6 Talent Roll*, Saves +1 |
| 11 | +10 | +3 | 6th | 6th-level spells |
| 12 | +11 | +4 | 6th | *Even-Level 2d6 Talent Roll* |
| 13 | +12 | +4 | 7th | 7th-level spells |
| 14 | +12 | +4 | 7th | *Even-Level 2d6 Talent Roll* |
| 15 | +13 | +5 | 7th | Saves +1 |
| 16 | +14 | +5 | 7th | *Even-Level 2d6 Talent Roll* |
| 17 | +14 | +5 | 7th | — |
| 18 | +15 | +6 | 7th | *Even-Level 2d6 Talent Roll* |
| 19 | +16 | +6 | 7th | — |
| 20 | +16 | +6 | 7th | Saves +1, Primary Stat Cap 30 |

### Even-Level 2d6 Talent Table

Roll `2d6` at every even level (2, 4, 6, 8, ...). If a track is already at its limit, gain **+1 to Spellcasting checks** with one chosen volatile spell.

| 2d6 | Result | Limit | Effect |
|---:|---|---:|---|
| 2 | **Living Conduit** | 1 | Once per day, when you roll a **Backlash**, redirect half the Backlash damage to one creature within 30 ft (CON save for half) and keep your Charge at 2 instead of 0. |
| 3 | **Hair-Trigger Focus** | 2 | (1) Begin combat at **Charge 1** if not surprised; (2) Begin combat at **Charge 2** if not surprised. |
| 4 | **Dampening Ward** | 2 | Reduce all Backlash self-damage dice by one step (`d4 → d3`, then `−1` per Charge tier, min 1). |
| 5 | **Volatile Repertoire** | 3 | Learn **1 additional volatile spell** (up to your max spell level). |
| 6 | **Safe Cantrip / Utility** | 3 | Learn **1 additional Safe utility/ward spell** that never builds Charge or triggers Backlash. |
| 7 | **Primary Stat / Feat (INT/WIS)** | 4 | **+2** to INT or WIS (or **+1** to both), up to 20 (30 at Lv 20+), or a Feat. |
| 8 | **Spell Mastery** | 3 | Gain **+1** to Spellcasting checks for all volatile spells of one chosen spell level (1st–7th). |
| 9 | **Quick Vent** | 2 | (1) Drop **2 Charge** (instead of 1) when taking a non-volatile round; (2) **1/day** vent 2 Charge as a Reaction when targeted by a spell to gain **+2** to your save. |
| 10 | **Hardened Vessel** | 2 | Gain **+1 Wound** and **+2** to saves against fire/lightning (Evoker) or frost/necrotic (Dark Magist). |
| 11 | **Volatile Repertoire** | 3 | Learn **1 additional volatile spell** (up to your max spell level). |
| 12 | **Master of the Surge** | — | Choose any result on this table. |

---

## Links

* [[Class Progression]]
* [[Magic-User]]
* [[Warlock]]
* [[Fantasy RPG Ruleset — Working Draft 0.5]]
