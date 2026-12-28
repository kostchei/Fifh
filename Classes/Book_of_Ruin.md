---
system: FifEd
section: Classes
status: draft
source: Fantasy RPG Ruleset — Working Draft 0.5.md
---

# Book of Ruin — Evoker, Maleficant, Defiler & Ghul Lord

**Evokers**, **Maleficants**, **Defilers**, and **Ghul Lords** share a volatile, high-risk/high-reward casting book built around **Shadowdark roll-to-cast** paired with an escalating **Charge & Backlash** engine (inspired by the *Warhammer Online* Bright Wizard's **Combustion** and Dark Elf Sorcerer's **Dark Magic**). The harder you push your casting, the wider your **Critical range** grows—and the wider your **Backlash range** grows right alongside it.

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
* **Building Charge:** Every time you cast a Book of Ruin spell (other than a `[Dump]` spell), success or failure, your Charge increases by **+1** (max 5) *after* the roll is resolved.
* **Critical Cast:** Rolling within your **Critical Cast Range** succeeds automatically (unless the DC is impossible) and doubles one numerical effect (damage, targets, or duration), plus triggers your tradition's **Critical Surge**.
* **Backlash Explosion & Elemental Damage Type:** Rolling within your **Backlash Range** causes the spell to fail and lock until a Long Rest, deals the listed **Backlash Self-Damage** to you, and **resets your Charge to 0**.
  * **Damage Type Follows the Spell:** Backlash self-damage (and Manual Venting self-damage) always deals the **damage type of the spell that triggered it** (e.g., fire for *Fireball*, lightning for *Lightning Bolt*, cold/necrotic for *Dhar* spells; defaulting to your tradition's primary element if the spell deals no elemental damage). Elemental resistance—such as *Aqshy's Aegis* or classic **Uncommon, no-attunement** gear like a *Ring of Fire Resistance* or *Robe of Fire Resistance*—halves Backlash Concussion Hit damage normally. *(The `+1 direct Wound` on a natural 1 at Charge 5 is raw Aethyric shock and bypasses elemental resistance.)*
* **Passive Cooling:** Charge drops by **1** at the end of any round in which you do not cast a Book of Ruin spell, and resets to **0** after 1 turn (10 minutes) out of combat.
* **Manual Venting (Active Cooling):** As your Action, bleed off accumulated Charge immediately:
  * **Charge 1 (Cold):** Free—reset Charge to **0** with no self-damage.
  * **Charge 2–5 (Volatile / Redline):** Drop **2 Charge** (or all remaining Charge) immediately by taking **`1d4` Concussion Hits per Charge tier dropped** (dealing the damage type of your last elemental spell; halved by elemental resistance).
* **Dump Spells (`[Dump]`):** Spells tagged `[Dump]` expend **all current Charge** (resetting Charge to `0`) to scale their effect instead of adding Charge. Unless a spell specifies otherwise, a `[Dump]` spell deals the **damage type of the last elemental spell you cast** (defaulting to fire for *Aqshy* specialists).

---

## 2. The Four Traditions

### Evoker (*Combustion* — Flame, Lightning & Raw Force)
*You channel incandescent elemental fury until the air around you shimmers and cracks. While an Evoker may weave lightning, cold, or raw force, most battlefield pyromancers—like the Bright Wizards of the Lore of Fire (*Aqshy*)—specialize in fire because **Rings of Fire Resistance** and **Robes of Fire Resistance** are Uncommon magic items requiring no attunement, letting a prepared Evoker safely ride high Charge and shrug off half their own fiery Backlash.*
* **Lv 1 — Combustion Surge & Kindleflame:**
  * **Combustion Surge:** On a **Critical Cast** with an Evocation spell, in addition to doubling one numerical effect, ignite or stagger the target (setting it **Burning / Ablaze**).
  * **Kindleflame (*Fire Feeds Fire*):** Whenever you cast a Book of Ruin spell targeting a creature that is already **Burning (Ablaze)** (or suffering one of your ongoing elemental effects), gain **+1 to your Spellcasting check** (plus `+1` per additional Burning creature within 30 ft, max `+3`), and the target suffers **−1** on its saving throw against that element until the end of your next turn.
* **Lv 5 — Controlled Burn:** **1/day** (+1/day at Lv 11) declare *Controlled Burn* before rolling: halve any Backlash self-damage if you trigger Backlash on that cast (stacks with elemental resistance for quarter damage, min 1).
* **Lv 9 — Meltdown Vent:** Once per encounter, as your Action when at **Charge 3+**, vent all remaining Charge in a 15-ft blast around yourself (`1d6` damage per Charge spent of the damage type of your last elemental spell, DEX save for half) and reset Charge to **0**.

#### Evoker Spellbook — General Evocation & Lore of Fire (*Aqshy*, Levels 1–7)
*All Fire damage counts as **Flaming** (halts Regeneration and ignites dry combustibles). **Burning (Ablaze)** is a non-stacking hazard dealing `1d4` fire damage at the start of each of the creature's turns; a Burning creature can extinguish itself as an **Action** by dropping **Prone** and rolling on the ground (or an adjacent ally can spend an Action to beat out the flames), and it ends automatically if doused, submerged in water, or suffocated. Elemental spells set the damage type of any Backlash, Manual Venting, or `[Dump]` spell that follows them. (In FifEd, spells that originally used a Bonus Action—such as Flame Blade—require 1 Action.)*

##### 1st-Level Spells *(DC 11)*
* **Spark of Aqshy** — *30 ft | Instant.* Ignite unattended flammables, light torches/braziers, or conjure a hand-sized flame shedding 30 ft bright light for 1 turn (10 min).
* **Comfort of the Hearth** — *Touch | 1 hour.* Target ignores mundane freezing cold and wet chill, gains Advantage on saves vs. non-magical cold exposure, and calms minor panic.
* **Heat Haze** — *30 ft (10-ft radius) | Conc., 3 rounds.* Ranged attacks passing through or out of the haze suffer **−2** to hit; creatures inside suffer **−1** to melee attacks.
* **Ignite** — *60 ft | Instant.* Deal `1d6` fire damage to one creature (DEX save half); failed save sets the target **Burning (Ablaze)**.
* **Bolt of Aqshy** — *90 ft | Instant.* Make a spell attack (`1d20 + Spellcasting + INT mod`) for `1d8` fire damage; ignores non-magical shields and cover penalties.
* **Burning Hands** — *Self (15-ft cone) | Instant.* Sheet of flame deals `3d6` fire damage (DEX save half) and ignites unattended flammables.
* **Chromatic Orb** — *90 ft | Instant.* Choose Acid, Cold, Fire, Lightning, Poison, or Thunder and make a ranged spell attack (`3d8` damage; may leap on matching dice).
* **Hellish Rebuke** — *1 Reaction (when damaged) | 60 ft | Instant.* Wreathe your attacker in flames for `2d10` fire damage (DEX save half).
* **Magic Missile** — *120 ft | Instant.* Three glowing darts automatically strike chosen targets for `1d4 + 1` force damage each.
* **Spellfire Flare** — *60 ft | Instant.* Make a ranged spell attack with a flare of silvery-blue spellfire (`2d10` radiant damage).
* **Thunderwave** — *Self (15-ft cube) | Instant.* Thunderous blast deals `2d8` thunder damage and pushes creatures 10 ft away (CON save half, no push).
* **Witch Bolt** — *60 ft | Conc., 1 min.* Ranged spell attack for `2d12` lightning damage; on subsequent turns, spend your Action to arc `1d12` lightning damage automatically.

##### 2nd-Level Spells *(DC 12)*
* **Aqshy's Aegis** — *Self | 1 turn (10 min).* Immunity to non-magical fire and **Burning**; take **half damage** (and Advantage on saves) against magical fire, dragon breath, warpfire, and fiery Backlash.
* **Continual Flame** — *Touch | Until Dispelled.* Create a permanent, heatless torch-bright flame on an object.
* **Darkness** — *60 ft (15-ft radius) | Conc., 10 min.* Magical darkness fills the sphere, blocking even darkvision and extinguishing non-magical light.
* **Gust of Wind** — *Self (60-ft line, 10 ft wide) | Conc., 1 min.* Blasting wind pushes creatures 15 ft (STR save negates), disperses gas, and extinguishes unprotected flames.
* **Flaming Sword of Rhuin** — *30 ft (up to 3 allies) | 5 rounds.* Allies' weapons count as **Magical & Flaming**, gain **+1 to hit**, and deal **+1d4 fire damage**.
* **Cascading Fire-Cloak** — *Self or Touch | 5 rounds.* Any creature starting its turn adjacent to the target or hitting it in melee takes `1d6` fire damage (DEX save half).
* **Boiling Blood** — *60 ft | 3 rounds.* Living target makes a CON save or takes `1d6` fire damage now and `1d6` at the start of its next 2 turns; while affected, magical healing it receives is **halved**.
* **Playing with Fire** — *60 ft | 3 rounds.* Brand a foe (WIS save). On a failure, whenever it attacks, casts a spell, or heals, the brand flares for `1d6` fire damage.
* **Searing Beam** — *60 ft | Conc., up to 3 rounds.* Continuous beam deals `1d6` fire damage/round (DEX save half). Ending the beam early as your Action detonates the focal point for **`1d6` bonus fire damage per round held** (max `3d6`).
* **Flame Blade** — *1 Action | Self | Conc., 10 min.* Conjure a fiery scimitar in your hand (sheds 10 ft bright / +10 ft dim light); melee spell attack deals `3d6` fire damage.
* **Flaming Sphere** — *60 ft (5-ft sphere) | Conc., 1 min.* Roll a blazing orb up to 30 ft; creatures ending their turn within 5 ft (or rammed) take `2d6` fire damage (DEX save half).
* **Melf's Acid Arrow** — *90 ft | Instant.* Ranged spell attack deals `4d4` acid damage immediately and `2d4` acid at the end of the target's next turn (half initial on miss).
* **Scorching Ray** — *120 ft | Instant.* Hurl 3 rays of fire (ranged spell attacks) at one or more targets for `2d6` fire damage each.
* **Shatter** — *60 ft (10-ft radius) | Instant.* Ringing shockwave deals `3d8` thunder damage (CON save half; inorganic/crystalline creatures have Disadvantage).

##### 3rd-Level Spells *(DC 13)*
* **Crown of Flame** — *Self | 1 turn (10 min).* Sheds 40 ft bright light; gain **+3** to Intimidation, immunity to Frightened, and melee attackers must pass a **WIS save** or suffer **−2** to hit.
* **Daylight** — *60 ft (60-ft radius) | 1 hour.* Brilliant sphere of bright light (+60 ft dim light) that dispels magical darkness of 3rd level or lower.
* **Leomund's Tiny Hut** `[Ritual]` — *1 min | Self (10-ft dome) | 8 hours.* Immobile, climate-controlled dome of force sheltering up to 9 allies from weather, spells, and intruders.
* **Fireball** — *150 ft (20-ft radius) | Instant.* Blazing detonation deals `4d6` fire damage to **all creatures inside—allies and enemies alike** (DEX save half) and ignites unattended flammables.
* **The Burning Head** — *Self (60-ft line, 10 ft wide) | Instant.* Shrieking flaming skull deals `3d6` fire damage (DEX save half); failed targets must pass a **WIS save (or Morale check)** or be **Frightened** until the end of their next turn.
* **Piercing Bolts of Burning** — *90 ft | Instant.* Hurl **3 fire lances** (+1 bolt per 2 Charge held) at one or more targets for `1d8` fire damage each (DEX save half; heavy metal armor suffers **−2** to the save).
* **Flamestorm Torrent** — *Self (30-ft cone) | Instant.* Sweeping torrent of fire deals `3d6` fire damage (DEX save half) and sets failed targets **Burning (Ablaze)**.
* **Cacophonic Shield** — *Self (10-ft emanation) | Conc., 10 min.* Roaring acoustic barrier grants Thunder resistance and deals `3d6` thunder damage (CON save half, Deafened on fail) to enemies entering or starting their turn inside.
* **Laeral's Silver Lance** — *Self (120-ft line) | Instant.* Silver force lance deals `4d6` force damage and knocks creatures **Prone** (STR save half, not Prone).
* **Lightning Bolt** — *Self (100-ft line, 5 ft wide) | Instant.* Stroke of lightning deals `6d6` lightning damage (DEX save half) and ignites flammables.
* **Meltdown** `[Dump]` — *100 ft | Instant.* Expend **all current Charge** (min 1; resets to `0`) in a ranged lance at one target for **`1d8` damage per Charge spent** (matching your last elemental spell's damage type; DEX save half). At Charge 4+, failed save also inflicts **Burning** and removes the target's Reaction.

##### 4th-Level Spells *(DC 14 — Battle Magic)*
* **Fire Shield** — *Self | 10 min.* Choose Warm (Cold resistance) or Chill (Fire resistance); melee attackers within 5 ft take `2d8` fire or cold damage whenever they hit you.
* **Fulminating Flame Cage** — *90 ft (15-ft radius) | Conc., 5 rounds.* Targets take `2d6` fire damage immediately (DEX save half). Any creature that **moves more than 5 ft, charges, or leaves the cage** takes `4d6` fire damage (no save) and is set **Burning**.
* **Wall of Fire (Firewall of Aqshy)** — *120 ft (60 ft × 20 ft × 1 ft) | Conc., 1 min.* Roaring opaque wall of flame; creatures within 10 ft of the hot side or passing through take `5d8` fire damage (DEX save half) and are set **Burning**.
* **Scorched Earth** — *90 ft (25-ft radius) | 4 rounds.* Ground erupts into slag and volcanic geysers (difficult terrain); entering or ending a turn inside deals `2d6` fire damage (DEX save half) and sets the target **Burning**.
* **Spreading Flames (Detonate)** — *90 ft | Instant.* Detonate one **Burning** creature in a **20-ft radius** for `4d6` fire damage (DEX save half); failed targets are also set **Burning**.
* **Ice Storm** — *300 ft (20-ft radius, 40-ft cylinder) | Instant.* Rock-hard hail deals `2d8` bludgeoning + `4d6` cold damage (DEX save half) and turns the zone into icy difficult terrain until your next turn.
* **Spellfire Storm** — *60 ft (20-ft radius) | Conc., 1 min.* Swirling tempest of spellfire deals `4d10` radiant damage (CON save half) to creatures entering or ending their turn inside and disrupts enemy Concentration.
* **Vitriolic Sphere** — *150 ft (20-ft radius) | Instant.* Glowing acid globe deals `10d4` acid damage (DEX save half); failed targets take another `5d4` acid damage at the end of their next turn.
* **Living Bomb** `[Dump]` — *Self (20-ft radius) | Instant.* Expend **all current Charge** (min 2; resets to `0`) in a point-blank blast around yourself. All other creatures within 20 ft take **`1d8` damage per Charge spent** (matching your last elemental spell's damage type; DEX save half), are pushed 10 ft, and fall **Prone** on a failed save. *(May also be cast as a **Reaction** when you trigger Backlash at Charge 4–5 to convert the Backlash into this blast; the original spell still locks.)*

##### 5th-Level Spells *(DC 15 — Grand Battle Magic)*
* **Wall of Force** — *120 ft | Conc., 10 min.* Conjure an invisible, indestructible barrier (ten 10-ft panels or a 10-ft hemisphere) that blocks all physical movement and spells.
* **Wall of Stone** — *120 ft | Conc., 10 min.* Raise ten 10-ft × 10-ft solid stone panels (permanent if Concentration is maintained for the full duration).
* **Flame Storm** — *120 ft (30-ft radius vortex) | Conc., 4 rounds.* Summon a roaring fire tornado dealing `5d6` fire damage (DEX save half) and **Burning**. Each turn, roll `1d8` scatter direction and move it `20 ft` (or spend your Action to steer it), scorching everything crossed for `3d6` fire damage.
* **Great Fires of U'Zhul** — *150 ft (30-ft radius) | Instant.* Miniature sun deals `7d6` fire damage (DEX save half); creatures within the inner 10-ft core take **+1 direct Wound** on a failed save. Shatters wooden structures and siege engines.
* **Pillar of Fire** — *120 ft (10-ft radius, 60 ft tall) | Conc., 5 rounds.* Deals `4d6` fire damage (DEX save half). Each round as your Action, sweep the pillar up to **40 ft** across the battlefield.
* **Bigby's Hand** — *120 ft | Conc., 1 min.* Conjure a Large shimmering hand of force that punches (`4d8` force), shoves, grapples (`2d6` crush), or interposes as half cover.
* **Cone of Cold** — *Self (60-ft cone) | Instant.* Freezing blast deals `8d8` cold damage (CON save half); creatures killed freeze solid.
* **Jallarzi's Storm of Radiance** — *120 ft (10-ft radius, 40-ft cylinder) | Conc., 1 min.* Blinding, deafening storm deals `2d10` radiant + `2d10` thunder damage (CON save half) and suppresses verbal spellcasting inside.
* **Fire Walk (Blazing Stride)** `[Dump]` — *Self (60-ft teleport) | 3 rounds.* Expend **all current Charge** (resets to `0`) to streak up to 60 ft as living flame (no opportunity attacks), leaving a **10-ft wide blazing trail** for 3 rounds (`2d6` + `1d6` per 2 Charge spent to creatures crossed or entering; matching your last elemental spell's damage type) and knocking adjacent foes back 5 ft on arrival.

##### 6th-Level Spells *(DC 16 — Master of the Bright College)*
* **Mantle of the Bright Lord** — *Self | 1 turn.* Bright light 80 ft (cannot hide); gain **fire immunity**, **flight (40 ft)**, allies within 30 ft gain **+1d4 fire damage** on weapon attacks, and enemies within 30 ft suffer **−2** on saves against your Lore of Fire spells.
* **Conflagration of Doom** — *150 ft (20-ft radius, expanding) | Up to 4 rounds.* Deals `6d6` fire damage (DEX save half) and **Burning**. No Concentration: at the start of each subsequent round, roll `1d6`—on a **3–6**, the inferno **expands by +10 ft radius** and erupts again for `4d6` fire damage (on a 1–2, it burns out).
* **Magma Rupture** — *120 ft (60-ft line, 15 ft wide) | 1 turn.* Split the earth into molten slag; creatures on the line make a DEX save or take `6d6` fire damage and are **Restrained** (STR save to break free, `2d6` fire/round until free). Remains an impassable molten trench for 1 turn.
* **Chain Lightning** — *150 ft | Instant.* Bolt strikes one target and arcs to up to 3 others within 30 ft for `10d8` lightning damage each (DEX save half).
* **Elminster's Effulgent Spheres** — *Self | 1 hour.* Conjure 6 orbiting elemental spheres (Acid, Cold, Fire, Lightning, or Thunder); expend spheres as an Action to fire ranged elemental blasts (`3d6` each) or as a Reaction to absorb elemental damage.
* **Otiluke's Freezing Sphere** — *300 ft (60-ft radius) | Instant.* Frigid globe explodes for `10d6` cold damage (CON save half) and freezes water in a 30-ft radius (may be held up to 1 min before throwing).
* **Sunbeam** — *Self (60-ft line, 5 ft wide) | Conc., 1 min.* Brilliant beam deals `6d8` radiant damage and **Blinds** until your next turn (CON save half, not Blinded); repeat as an Action each turn.
* **Wall of Ice** — *120 ft | Conc., 10 min.* Ten 10-ft icy panels (or 10-ft dome) dealing `10d6` cold damage on creation (DEX save half); breaching a panel leaves a frigid mist dealing `5d6` cold (CON save half).

##### 7th-Level Spells *(DC 17 — Cataclysm & Storm of Magic)*
* **Forcecage** — *100 ft | Conc., 1 hour.* Immobile invisible prison (20-ft barred cage or 10-ft solid box); trapped creatures must pass a **CHA save** to teleport or planar-travel out.
* **Rain of Burning Ash & Cinders** — *300 ft (100-ft radius zone) | Conc., 5 rounds.* Blacken the sky above a battlefield; each round, up to **6 separate 15-ft impact zones** erupt for `5d6` fire damage (DEX save half) and set troops/structures **Burning**. Visibility drops to 20 ft; non-magical blackpowder ignites or misfires.
* **Incarnate of Aqshy** — *60 ft | Conc., 1 turn.* Manifest a **20-ft tall avatar of living fire** (Huge, AC 16, 60 Concussion Hits + 10 Wounds, immune to fire & non-magical weapons). Acts on your turn: **30-ft Flame Breath** (`5d6` fire, DEX half) or two **Blazing Greatsword** sweeps (`3d8` fire each), plus a 15-ft heat aura (`2d6` fire). Losing Concentration causes it to rampage for `1d4` rounds before detonating (`6d6` fire, 30-ft radius).
* **Delayed Blast Fireball** — *150 ft (20-ft radius) | Conc., 1 min.* Glowing bead builds `+1d6` per round held (base `12d6` fire, DEX save half) before detonating when Concentration ends.
* **Fire Storm** — *150 ft (up to ten contiguous 10-ft cubes) | Instant.* Sheets of roaring flame deal `7d10` fire damage (DEX save half) and ignite flammables across the shaped area.
* **Mordenkainen's Sword** — *90 ft | Conc., 1 min.* Floating spectral blade moves up to 30 ft and makes a melee spell attack each turn for `4d12` force damage.
* **Prismatic Spray** — *Self (60-ft cone) | Instant.* Eight multicolored rays strike targets randomly (`10d6` Fire, Acid, Lightning, Poison, or Cold damage, Restraining/Petrifying, Blindness/Banishment; DEX save half/negates).
* **Sunburst of the Bright College** `[Dump]` — *150 ft (40-ft radius) | Instant.* Requires **Charge 3+** (expends all Charge, resetting to `0`). Detonates across a 40-ft radius for **`8d6` + `1d6` per Charge spent** damage (matching your last elemental spell's damage type; CON save half), inflicting **+1 direct Wound** and **Blindness (3 rounds)** on a failed save, and forcing an immediate **Morale / Rout check at −4** on surviving enemy formations. Stone cracks and ground fuses to black glass.

#### Magic Item Set — Regalia of the Bright Order *(Tag: `[Set: Regalia of the Bright Order]`)*
*Relics of the Bright College bearing the **`[Set: Regalia of the Bright Order]`** tag. More than 6 items belong to this set so casters can tailor their loadout (such as choosing between **Firebrand Staff** and **The Bright Sword** in the Weapon slot); at most **1 item per equipment slot** counts toward Set Bonuses. The 4-piece bonus grants **+1 Attunement slot** usable only for items bearing this set tag.*

| Slot | Item | Rarity | Attunement | Individual Ability |
| :--- | :--- | :--- | :---: | :--- |
| **Weapon / Focus** | **Firebrand Staff** *(WFB)* `[Set]` | Rare | No | `+1` fireproof quarterstaff (cannot burn). When actively used as a spellcasting focus, adds **+60 ft range** to ranged Evocation fire spells. |
| **Weapon** | **The Bright Sword** *(WFB)* `[Set]` | Rare | Yes | **Intelligent** Flametongue longsword (`1d8` slashing + `2d6` fire, Magical & Flaming). Does not grant longsword proficiency; instead, attacks made with it are resolved as a **melee spell attack** (`1d20 + Spellcasting bonus + casting stat modifier`). Sheds **Bright Light (40 ft)** and **Dim Light (+40 ft)**, and **automatically reignites** at the start of every round if quenched (does not stack with a manually cast *Flaming Sword of Rhuin*). *Sentience:* Proud, choleric spirit of *Aqshy* communicating telepathically—urges fearless aggression and scorns cowardice or stealth. |
| **Robe** | **Robes of Tranquility** *(Vermintide 2)* `[Set]` | Uncommon | No | Mundane flames never scorch you or your gear. **Tranquility:** At the end of any round in which you do not cast a Book of Ruin spell and take no damage, **Passive Cooling drops 2 Charge** instead of 1. |
| **Ring** | **Doomfire Ring** *(WFB / WAR)* `[Set]` | Rare | Yes | **2/day** cast *Fireball* or *The Burning Head* as a bound spell (no Charge or Backlash). **Flashfire:** Immediately after rolling a **Critical Cast**, hurl a free `2d6` firebolt at a target within 60 ft. |
| **Neck** | **Talisman of the Unchained** *(Vermintide 2)* `[Set]` | Rare | Yes | **Blood Magic (2/encounter, Reaction):** When you take damage from an enemy, **halve the damage** and convert the shock into **+2 Charge** (if this pushes you past Charge 5, you immediately trigger a Charge-5 Backlash explosion). |
| **Head** | **Crown of Reckless Haste** *(Vermintide 2 / WFRP)* `[Set]` | Rare | Yes | **Reckless Haste:** At **Charge 3+**, gain **+10 ft movement** and **Advantage on Initiative & Concentration/Focus checks**. **Heat Sink:** Whenever you roll a **Critical Cast**, you may immediately **drop 2 Charge** (instead of gaining `+1`) with no self-damage. |
| **Body (Tattoos)** | **Writhing Runes of Aqshy** *(Vermintide 2 / WAR)* `[Set]` | Very Rare | Yes | **Lingering Flames:** Your **Burning** fires cannot be put out merely by rolling Prone (requires water, dispelling, or a CON save at DC `12 + Charge` as an Action). **Fuel to the Fire:** When a **Burning** enemy within 60 ft dies, either gain **`1d4` temp Concussion Hits** or **drop 1 Charge** for free. |

##### Set Bonuses (*Regalia of the Bright Order*)
* **(2 Pieces) Fire-Tempered:** Gain **Resistance** (half damage) to fire damage (including fiery Backlash and Manual Venting Concussion Hits).
* **(3 Pieces) Unburnt:** Gain **Immunity** to the **Burning (Ablaze)** condition.
* **(4 Pieces) Living Furnace:** Count as **+1 Charge** higher for Critical Cast range and `[Dump]` spell scaling (max 5; does not widen Backlash range), and gain **+1 Attunement slot** usable only for items in this Fire set.
* **(5 Pieces) Wildfire Touch:** Any fire attack or fire spell you deal automatically inflicts the **Burning (Ablaze)** condition on a hit or failed save.
* **(6 Pieces) Phoenix Rebirth:** *(1/Long Rest)* When you reach **0 HP** (0 Concussion Hits / entering dying), you ignite and become **Burning** (bypassing your 3-piece immunity; cannot be extinguished until you stabilize or trigger rebirth). When you reach **−10 HP**, you **explode** in a 20-ft radius (`6d6` fire damage, DEX save half; resets Charge to `0`) and **rise from the ashes at `1d4` HP rolled per character level**.

### Maleficant (*Dark Magic / Dhar* — Shadow, Frost, Necrotic & Soul-Siphon)
*Inspired by the Dark Elf Sorcerer of Warhammer Online, you wrench raw, volatile **Dhar** from the surrounding winds—empowering cruel spells at the cost of freezing soul-backlash.*
* **Lv 1 — Siphon of Dhar:** On a **Critical Cast** with a Dark Magic spell (shadow, frost, curse, or necrotic), in addition to doubling one numerical effect, you siphon vitality—gaining **`1d4` temporary Concussion Hits** (lasting 1 turn) and imposing **−2** on the target's next saving throw.
* **Lv 5 — Feed on Pain:** **1/day** (+1/day at Lv 11) as a **Reaction** when you take Concussion Hit damage from an enemy, convert that shock into **+2 Charge** (max 5) immediately.
* **Lv 9 — Unstable Extraction:** **1/day** cast a spell at **+1 virtual spell level** (e.g., empower a 4th-level spell as 5th) by immediately taking **+2 Charge** *before* rolling the cast check (raising both your crit and backlash odds on that roll).

### Defiler (*Dark Sun* — Life-Draining Ash & Desolation)
*Tearing vitality straight out of the living soil—and every living soul standing within reach, including yourself—to fuel your magic, you leave sterile rings of black ash wherever you cast and earn the mortal hatred of druids, rangers, and free folk.*
* **Lv 1 — Defiling Radius (Self-Inclusive Necrotic Drain):** Every cast that builds Charge withers all plant life within a **`5 ft × Charge` radius centered on you** into lifeless ash and lashes **every living creature in that radius—including you—**with **`1d4` necrotic damage per Charge tier** (Charisma save for half; failed save also imposes **−1** on saves against your spells until your next turn). On a **Critical Cast**, double one numerical effect and add `+1d4` necrotic damage to the Defiling Radius.
* **Lv 1 — Signature Spell: *Ash-Mantle* (1st-Level Ritual, Concentration):** You automatically know *Ash-Mantle*, a signature ritual spell (never builds Charge or triggers Backlash) that may be cast normally or as a **10-minute Ritual**.
  * **Duration (*Hex* Scaling):** **1 hour** (1st–2nd level), **8 hours** when upcast to **3rd–4th level**, or **24 hours** when upcast to **5th+ level** (Concentration).
  * **Effect:** While maintaining Concentration, whenever you make a **Charisma saving throw against necrotic damage** (including your own Defiling Radius and *Raze the Earth*), you take **no damage and suffer no secondary effect on a success**, and **half damage on a failed save**. *(If an enemy breaks your Concentration mid-battle, your own defiling radius drains you at full force.)*
* **Lv 5 — Draw the Land Dry:** **1/day** (+1/day at Lv 11) when you roll a **Backlash**, dump the backlash into the surrounding earth instead—expanding the Defiling Radius to `10 ft × Charge` (permanently sterilizing the ground and forcing the Charisma save vs. necrotic damage on all living creatures inside, including you) to **negate** the Backlash self-damage (you still lose the spell and reset Charge to 0; cannot be used on already-sterile ash or stone).
* **Lv 9 — Raze the Earth:** **1/day** scorch a **30-ft radius centered on you** into sterile ash—dealing **`3d6` necrotic damage** to every living creature in the radius, including you (Charisma save for half)—to cast a spell with **Advantage** (or at **+1 virtual spell level**), jumping immediately to **Charge 4** before rolling.

#### Defiler Spell List Modifications (*Dark Sun*)
Defilers draw from the **Book of Ruin / Evoker** spell list with the following Athasian removals and exclusive additions:

* **Removed Spells:**
  * **All Concentration spells** from the base Evoker list (such as *Heat Haze*, *Witch Bolt*, *Darkness*, *Gust of Wind*, *Searing Beam*, *Flame Blade*, *Flaming Sphere*, *Cacophonic Shield*, *Fulminating Flame Cage*, *Wall of Fire*, *Wall of Force*, *Wall of Stone*, *Flame Storm*, *Pillar of Fire*, *Bigby's Hand*, *Forcecage*, *Rain of Burning Ash & Cinders*, *Incarnate of Aqshy*, *Delayed Blast Fireball*, and *Mordenkainen's Sword*). *Ash-Mantle* is the Defiler's sole Concentration spell.
  * **All Cold / Ice damage spells** (*Ice Storm*, *Cone of Cold*, *Otiluke's Freezing Sphere*, *Wall of Ice*, and the Cold options of *Chromatic Orb*, *Fire Shield*, *Elminster's Effulgent Spheres*, and *Prismatic Spray*).
  * **All Radiant damage spells** (*Spellfire Flare*, *Spellfire Storm*, *Jallarzi's Storm of Radiance*, *Sunbeam*).
  * **Leomund's Tiny Hut** (unavailable to Defilers).
* **Added Defiler Spells:**
  * **2nd Level (DC 12) — Orb of Power** — *Touch | Permanent (until shattered).* Prepares up to 6 flawless obsidian spheres to act as arcane receptacles capable of storing drained life-force or stolen spell energy (prerequisite for *Empower Orb* and *Steal Energy*).
  * **3rd Level (DC 13) — Empower Orb** — *Touch | Instant.* Channels drained life-force from your Defiling Radius (or a freshly slain living creature) into a prepared *Orb of Power*, storing up to **3 Charge** that you may later spend to empower a cast without defiling surrounding terrain.
  * **3rd Level (DC 13) — Death Mark** — *90 ft | 1 turn.* Curses one living creature (CON save); its skin turns gray, clammy, and rubbery as if in shock. While marked, it suffers **−2** on all saving throws and takes **`+1d6` necrotic damage** whenever struck by your spells or Defiling Radius.
  * **4th Level (DC 14) — Raze** — *60 ft (30-ft radius) | Instant (6 months sterility).* Components: defiler ash and a pinch of salt. Deliberately scorches the ground into a lifeless circular scar where nothing grows for half a year, dealing `4d6` necrotic damage to all living creatures in the radius (CHA save half) and granting **+2 Charge** (or charging one prepared *Orb of Power*).
  * **5th Level (DC 15) — Steal Energy** *(Defiler-only)* — *60 ft | Instant.* Uses an obsidian focus to siphon spell energy directly from another wizard (INT or CHA save). On a failure, the target takes `3d6` necrotic damage and loses one prepared/unlocked spell (locked until Long Rest), while you store the stolen energy in your obsidian orb to fuel your next cast with **Advantage** and no Backlash risk.
  * **7th Level (DC 17) — Doom Legion** — *Self (360-ft / 120-yd radius) | Cast: 7 rounds | Permanent (until destroyed).* Battlefield-scale Athasian necromancy: animates all fallen humanoid remains within 120 yards as an army of **skeletons and zombies** (controlling up to `2 HD` per caster level; excess undead rampage against the nearest living creatures).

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
| 11 | +11 | +3 | 6th | 6th-level spells |
| 12 | +12 | +4 | 6th | *Even-Level 2d6 Talent Roll* |
| 13 | +13 | +4 | 7th | 7th-level spells |
| 14 | +14 | +4 | 7th | *Even-Level 2d6 Talent Roll* |
| 15 | +15 | +5 | 7th | Saves +1 |
| 16 | +16 | +5 | 7th | *Even-Level 2d6 Talent Roll* |
| 17 | +17 | +5 | 7th | — |
| 18 | +18 | +6 | 7th | *Even-Level 2d6 Talent Roll* |
| 19 | +19 | +6 | 7th | — |
| 20 | +20 | +6 | 7th | Saves +1, Primary Stat Cap 30 |

### Even-Level 2d6 Talent Table

Roll `2d6` at every even level (2, 4, 6, 8, ...). If a track is already at its limit, gain **+1 to Spellcasting checks** with one chosen Book of Ruin spell.

| 2d6 | Result | Limit | Effect |
|---:|---|---:|---|
| 2 | **Living Conduit** | 1 | Once per day, when you roll a **Backlash**, redirect half the Backlash damage to one creature within 30 ft (CON save for half) and keep your Charge at 2 instead of 0. |
| 3 | **Hair-Trigger Focus** | 2 | (1) Begin combat at **Charge 1** if not surprised; (2) Begin combat at **Charge 2** if not surprised. |
| 4 | **Dampening Ward** | 2 | Reduce all Backlash self-damage dice by one step (`d4 → d3`, then `−1` per Charge tier, min 1). |
| 5 | **Ruinous Repertoire** | 3 | Learn **1 additional Book of Ruin spell** (up to your max spell level). |
| 6 | **Utility / Ward Mastery** | 3 | Learn **1 additional utility or ward spell** (up to your max spell level). |
| 7 | **Primary Stat / Feat (INT/WIS)** | 4 | **+2** to INT or WIS (or **+1** to both), up to 20 (30 at Lv 20+), or a Feat. |
| 8 | **Spell Mastery** | 3 | Gain **+1** to Spellcasting checks for all Book of Ruin spells of one chosen spell level (1st–7th). |
| 9 | **Quick Vent** | 2 | (1) Drop **2 Charge** (instead of 1) when taking a round without casting a Book of Ruin spell; (2) **1/day** vent 2 Charge as a Reaction when targeted by a spell to gain **+2** to your save. |
| 10 | **Hardened Vessel** | 2 | Gain **+1 Wound** and **+2** to saves against fire/lightning (Evoker) or frost/necrotic (Maleficant). |
| 11 | **Ruinous Repertoire** | 3 | Learn **1 additional Book of Ruin spell** (up to your max spell level). |
| 12 | **Master of the Surge** | — | Choose any result on this table. |

---

## Links

* [[Class Progression]]
* [[Magic-User]]
* [[Warlock]]
* [[Fantasy RPG Ruleset — Working Draft 0.5]]
