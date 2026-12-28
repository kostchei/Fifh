---
system: FifEd
section: Classes
status: draft
data_source: ../Data/classes.yml
---

# Thief

Use this page for Thief class features, sneak attacks, skill expertise, and critical-hit interactions.

## Core Abilities

- Dexterity is the Thief's primary combat ability.
- Sneak Attack: once per turn, deal extra damage when you attack with a finesse or ranged weapon and you have Advantage or an ally is adjacent to the target. Sneak Attack damage scales with your proficiency bonus: `1d6` at proficiency +2, `2d6` at +3, `3d6` at +4, `4d6` at +5, `5d6` at +6.
- Thieves' Cant: you know the secret language of the criminal underworld and can pass coded messages undetected.

## Starting Training

- Proficient with simple weapons, hand crossbows, longswords, rapiers, and shortswords.
- Trained in light armour.
- Proficient with thieves' tools.
- **Specialised (`+1` / level, may continue advancing beyond 20th level):** Pick Pockets, Open Locks, Find Traps, Remove Traps, Set Traps, Move Silently, Hide in Shadows, and Climb Walls.
- **Basic (`+1/3` / level):** Runes & Ciphers.
- Choose one from Athletics or Acrobatics.
- Choose one from Perception or Investigation.
- Choose one from Sleight of Hand or Deception.
- Choose any three additional skills.

## Fixed Level Features

| Level | Feature |
|---:|---|
| 1 | Expertise: choose two proficient skills; double your proficiency bonus for them |
| 1 | Weapon Mastery: gain mastery of one weapon you are proficient with |
| 5 | Second-Story Work: gain a Climb Speed equal to your Speed; use Dexterity instead of Strength to determine jump distance |
| 5 | Weapon Mastery: gain mastery of a second weapon |
| 7 | Reliable Talent: treat any proficient skill or tool check roll of 9 or lower as a 10 |
| 11 | Improved Cunning Strike: apply up to two Cunning Strike effects on the same Sneak Attack |
| 14 | Devious Strikes: unlock Daze, Knock Out, and Obscure as Cunning Strike options (see [[Cunning-Strike]]) |

## 2d6 Advancement Ability Table

When a Thief gains a level, roll `2d6` and gain the result from this table.

If a result lists a track, gain the first feature in that track that the Thief does not already have. If the Thief already has every feature in that result, gain Expertise in one additional proficient skill.

| Roll | Result | Limit | Track |
| ---: | --- | ---: | --- |
| 2 | Stroke of Luck | 1 | Stroke of Luck: once per Long Rest, if you fail a d20 test, you can turn the roll into a 20 |
| 3 | Elusive | 1 | Elusive: while not incapacitated, no attack roll against you has Advantage |
| 4 | Slippery Mind | 1 | Slippery Mind: gain proficiency in Wisdom and Charisma saving throws |
| 5 | Uncanny Dodge | 2 | Uncanny Dodge (reaction to halve one attack's damage); then Evasion (no damage on successful Dex save; half on failure) |
| 6 | Thief's Trade | 2 | Fast Hands (Bonus Action: make a Sleight of Hand check, use Thieves' Tools to pick a lock or disarm a trap, or take the Utilize/Magic action); then Use Magic Device (attune to 4 items; 1-in-6 chance to use a charge without spending it; use any Spell Scroll with Intelligence) |
| 7 | Feat (Dex/Int) | 4 | Gain a feat or ASI; a Dexterity or Intelligence increase from this result can raise to 20 |
| 8 | Cunning Action | 1 | Cunning Action: Dash, Disengage, or Hide as a Bonus Action |
| 9 | Feat | 2 | Gain a feat or ASI (any stat) |
| 10 | Steady Aim | 1 | Steady Aim: as a Bonus Action, gain Advantage on your next attack roll this turn; you must not have moved this turn, and your Speed becomes 0 until the end of the turn |
| 11 | Feat + Thief's Reflexes | 1 | Gain a feat; also gain Thief's Reflexes (take two turns in the first round of combat, at your initiative and initiative minus 10) if you don't already have it |
| 12 | Chosen Trick | — | Choose any result from this table |

## Level Progression

`C` is Constitution modifier, capped at `+2` per level.

| Level | Combat Bonus | Hit Points | Proficiency | Strong Saves Dex/Int | Medium Saves Con/Str | Weak Saves Wis/Cha |
|---:|---:|---|---:|---:|---:|---:|
| 1 | +0 | 1d6 + 1C | +2 | +2 | +1 | +0 |
| 2 | +1 | 2d6 + 2C | +2 | +2 | +1 | +0 |
| 3 | +1 | 3d6 + 3C | +2 | +2 | +1 | +0 |
| 4 | +2 | 4d6 + 4C | +2 | +2 | +1 | +0 |
| 5 | +2 | 5d6 + 5C | +3 | +4 | +2 | +1 |
| 6 | +3 | 6d6 + 6C | +3 | +4 | +2 | +1 |
| 7 | +3 | 7d6 + 7C | +3 | +4 | +2 | +1 |
| 8 | +4 | 8d6 + 8C | +3 | +4 | +2 | +1 |
| 9 | +4 | 9d6 + 9C | +4 | +5 | +3 | +1 |
| 10 | +5 | 10d6 + 10C | +4 | +6 | +4 | +2 |
| 11 | +5 | 10d6 + 10C + 2 | +4 | +6 | +4 | +2 |
| 12 | +6 | 10d6 + 10C + 4 | +4 | +6 | +4 | +2 |
| 13 | +6 | 10d6 + 10C + 6 | +5 | +7 | +4 | +2 |
| 14 | +7 | 10d6 + 10C + 8 | +5 | +7 | +4 | +2 |
| 15 | +7 | 10d6 + 10C + 10 | +5 | +8 | +5 | +3 |
| 16 | +8 | 10d6 + 10C + 12 | +5 | +8 | +5 | +3 |
| 17 | +8 | 10d6 + 10C + 14 | +6 | +9 | +6 | +3 |
| 18 | +9 | 10d6 + 10C + 16 | +6 | +9 | +6 | +3 |
| 19 | +9 | 10d6 + 10C + 18 | +6 | +9 | +6 | +3 |
| 20 | +10 | 10d6 + 10C + 20 | +6 | +10 | +7 | +4 |

## Links

- [[Class Progression]]
- [[Critical-Hits]]
- [[Skill-System]]
