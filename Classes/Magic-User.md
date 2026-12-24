---
system: FifEd
section: Classes
status: draft
data_source: ../Data/classes.yml
---

# Magic-User

Use this page for Magic-User class features, arcane spellcasting, spellbook, and Arcane Tradition features.

## Core Abilities

- Intelligence is the Magic-User spellcasting ability.
- Magic-Users can cast Intelligence spells up to 9th level, with a maximum spell level equal to `floor(INT / 2)` (half Intelligence rounded down, up to 9th).
- Spellbook: start with 6 1st-level spells plus your Intelligence modifier in additional spells. Add 2 spells of castable level per level gained, or more through the advancement table.
- Arcane Recovery: once per Short Rest, regain expended spell slots with combined levels equal to half your Magic-User level (round up, minimum 1 level). No slot above 5th level.
- Ritual Casting: cast any ritual spell in your spellbook without a spell slot; add 10 minutes to the casting time.
- Spellcasting in melee: casting a spell provokes attacks of opportunity.

## Starting Training

- Proficient with daggers, darts, slings, quarterstaffs, and light crossbows.
- No armour or shield proficiency.
- Proficient with arcane focus.
- Choose two skills from Arcana, History, Insight, Investigation, Medicine, and Religion.

## 2d6 Advancement Ability Table

When a Magic-User gains a level, roll `2d6` and gain the result from this table.

If a result lists a track, gain the first feature in that track that the Magic-User does not already have. If the Magic-User already has every feature in that result, learn one additional spell of a level you can cast.

| Roll | Result | Limit | Track |
| ---: | --- | ---: | --- |
| 2 | Arcane Mastery | 1 | Arcane Mastery: choose 4 spells of any level; you can cast each once per Long Rest without expending a spell slot |
| 3 | Spell Mastery | 2 | Spell Mastery: choose a 1st-level spell in your spellbook; cast it at will without a slot; then choose a 2nd-level spell to cast at will too |
| 4 | Improved Recovery | 2 | Improved Recovery: Arcane Recovery now also restores one slot of up to 6th level; then Expert Recovery (restore up to two slots of up to 6th level) |
| 5 | Spellbook Expansion | 4 | Learn 2 spells of any level you can cast; add them to your spellbook |
| 6 | Arcane Tradition | 3 | Gain a Tradition feature; then gain a second Tradition feature; then gain a third |
| 7 | Feat (Int) | 4 | Gain a feat or ASI; an Intelligence increase from this result can raise to 20 |
| 8 | Tradition Feature | 4 | Choose a Tradition feature |
| 9 | Portent | 2 | Portent: roll 2d20 at dawn and record the numbers; replace any d20 roll you or a visible creature makes with one Portent die (each die is spent when used); then Improved Portent (3 dice instead of 2) |
| 10 | Spellbook Expansion | 4 | Learn 2 spells of any level you can cast; add them to your spellbook |
| 11 | Tradition Feature | 4 | Choose a Tradition feature |
| 12 | Chosen Invocation | — | Choose any result from this table |

## Arcane Traditions

Choose an Arcane Tradition when you first gain a Tradition Feature. Traditions to be defined on this page once finalised.

## Spell Progression

Intelligence is the Magic-User spellcasting ability. Prepared spells equal Intelligence modifier + Magic-User level.

| Level | Cantrips | Prepared Spells | 1st | 2nd | 3rd | 4th | 5th | 6th | 7th | 8th | 9th |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 3 | I+1 | 2 | — | — | — | — | — | — | — | — |
| 2 | 3 | I+2 | 3 | — | — | — | — | — | — | — | — |
| 3 | 3 | I+3 | 4 | 2 | — | — | — | — | — | — | — |
| 4 | 4 | I+4 | 4 | 3 | — | — | — | — | — | — | — |
| 5 | 4 | I+5 | 4 | 3 | 2 | — | — | — | — | — | — |
| 6 | 4 | I+6 | 4 | 3 | 3 | — | — | — | — | — | — |
| 7 | 4 | I+7 | 4 | 3 | 3 | 1 | — | — | — | — | — |
| 8 | 4 | I+8 | 4 | 3 | 3 | 2 | — | — | — | — | — |
| 9 | 4 | I+9 | 4 | 3 | 3 | 3 | 1 | — | — | — | — |
| 10 | 5 | I+10 | 4 | 3 | 3 | 3 | 2 | — | — | — | — |
| 11 | 5 | I+11 | 4 | 3 | 3 | 3 | 2 | 1 | — | — | — |
| 12 | 5 | I+12 | 4 | 3 | 3 | 3 | 2 | 1 | — | — | — |
| 13 | 5 | I+13 | 4 | 3 | 3 | 3 | 2 | 1 | 1 | — | — |
| 14 | 5 | I+14 | 4 | 3 | 3 | 3 | 2 | 1 | 1 | — | — |
| 15 | 5 | I+15 | 4 | 3 | 3 | 3 | 2 | 1 | 1 | 1 | — |
| 16 | 5 | I+16 | 4 | 3 | 3 | 3 | 2 | 1 | 1 | 1 | — |
| 17 | 5 | I+17 | 4 | 3 | 3 | 3 | 2 | 1 | 1 | 1 | 1 |
| 18 | 5 | I+18 | 4 | 3 | 3 | 3 | 3 | 1 | 1 | 1 | 1 |
| 19 | 5 | I+19 | 4 | 3 | 3 | 3 | 3 | 2 | 1 | 1 | 1 |
| 20 | 5 | I+20 | 4 | 3 | 3 | 3 | 3 | 2 | 2 | 1 | 1 |

`I` is Intelligence modifier. Prepared spells are drawn from the spellbook; only prepared spells can be cast each day.

## Level Progression

`C` is Constitution modifier, capped at `+1` per level.

| Level | Combat Bonus | Hit Points | Proficiency | Strong Saves Int/Wis | Medium Saves Con/Cha | Weak Saves Str/Dex |
|---:|---:|---|---:|---:|---:|---:|
| 1 | +0 | 1d4 + 1C | +2 | +2 | +1 | +0 |
| 2 | +0 | 2d4 + 2C | +2 | +2 | +1 | +0 |
| 3 | +1 | 3d4 + 3C | +2 | +2 | +1 | +0 |
| 4 | +1 | 4d4 + 4C | +2 | +2 | +1 | +0 |
| 5 | +1 | 5d4 + 5C | +3 | +4 | +2 | +1 |
| 6 | +2 | 6d4 + 6C | +3 | +4 | +2 | +1 |
| 7 | +2 | 7d4 + 7C | +3 | +4 | +2 | +1 |
| 8 | +2 | 8d4 + 8C | +3 | +4 | +2 | +1 |
| 9 | +3 | 9d4 + 9C | +4 | +5 | +3 | +1 |
| 10 | +3 | 10d4 + 10C | +4 | +6 | +4 | +2 |
| 11 | +3 | 10d4 + 10C + 1 | +4 | +6 | +4 | +2 |
| 12 | +4 | 10d4 + 10C + 2 | +4 | +6 | +4 | +2 |
| 13 | +4 | 10d4 + 10C + 3 | +5 | +7 | +4 | +2 |
| 14 | +4 | 10d4 + 10C + 4 | +5 | +7 | +4 | +2 |
| 15 | +5 | 10d4 + 10C + 5 | +5 | +8 | +5 | +3 |
| 16 | +5 | 10d4 + 10C + 6 | +5 | +8 | +5 | +3 |
| 17 | +5 | 10d4 + 10C + 7 | +6 | +9 | +6 | +3 |
| 18 | +6 | 10d4 + 10C + 8 | +6 | +9 | +6 | +3 |
| 19 | +6 | 10d4 + 10C + 9 | +6 | +9 | +6 | +3 |
| 20 | +6 | 10d4 + 10C + 10 | +6 | +10 | +7 | +4 |

## Links

- [[Class Progression]]
- [[Illusionist]]
- [[Critical-Hits]]
