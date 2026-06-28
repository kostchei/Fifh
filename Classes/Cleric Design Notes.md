---
system: FifEd
section: Classes
status: draft
audience: designer
source: Cleric.md
data_source: ../Data/classes.yml
---

# Cleric Design Notes

Use this page for Cleric advancement-table design decisions. Player-facing Cleric rules live in [[Cleric]].

## Derived Progression Rules

The [[Cleric#Level Progression]] table captures the Cleric's hit points, combat bonus, and saving throw bonuses from 1st through 20th level.

| Rule Area | Cleric Rule | Table Treatment |
|---|---|---|
| Hit points, levels 1-10 | `1d8 + C` per level. `C` is Constitution modifier, capped at `+2` per level. | `Hit Points` accumulates dice and capped Constitution. |
| Hit points, levels 11+ | `+2` hit points per level instead of rolling hit dice. | `Hit Points` keeps the 10th-level formula, then adds fixed post-10th-level hit points. |
| Combat bonus | `floor(level * 2 / 3)`, maximum `+13`. | `Combat Bonus` reaches `+13` at 20th level. |
| Save level bonus | Levels 1-4: `+0`; 5-9: `+1`; 10-14: `+2`; 15-19: `+3`; 20+: `+4`. | This is folded into the displayed save totals. |
| Strong saves | Wisdom and Charisma are proficient. | `Strong Saves Wis/Cha` equals proficiency bonus plus save level bonus. |
| Medium saves | Strength and Constitution are half proficient. | `Medium Saves Str/Con` equals half proficiency, rounded down, plus save level bonus. |
| Weak saves | Intelligence and Dexterity are not proficient. | `Weak Saves Int/Dex` equals save level bonus only. |

All saving throw columns are class bonuses before adding the relevant ability modifier.

## Domain Spell Presentation

The 5e domain spell tables list the Cleric level where the standard subclass gains those always-prepared spells. FifEd does not use that timing. A Cleric gains a domain spell only when the `2d6` advancement table produces a Domain Spells result.

For player-facing use, domain spell options are grouped by spell level instead. When a Cleric rolls Domain Spells, they choose one spell from their god or domain list that they can already cast, then always have that spell prepared.

## Advancement Targets

The Cleric `2d6` advancement table uses max counts as proportional targets, then assigns table rows using the expected count of each `2d6` result over 19 level-up rolls.

| Advancement Result | Max | Target Shape |
|---|---:|---|
| Domain Spells | 4 | Common track |
| Domain Feature | 4 | Common track |
| Feat (Wis, Cha) | - | Common Cleric-focused result |
| Channel Divinity | 3 | Frequent track |
| Divine Intervention | 2 | Uncommon track |
| Blessed Strikes | 2 | Uncommon track |
| Sear Undead | 1 | Rare single feature |
| Feat | - | Rare general result |
| Chosen Blessing | - | Natural 12 choice result |

## 2d6 Row Assignment

| Roll | Expected Count In 19 Rolls | Assigned Result |
|---:|---:|---|
| 2 | 0.53 | Feat |
| 3 | 1.06 | Sear Undead |
| 4 | 1.58 | Divine Intervention |
| 5 | 2.11 | Domain Spells |
| 6 | 2.64 | Channel Divinity |
| 7 | 3.17 | Feat (Wis, Cha) |
| 8 | 2.64 | Domain Feature |
| 9 | 2.11 | Blessed Strikes |
| 10 | 1.58 | Domain Spells |
| 11 | 1.06 | Domain Feature |
| 12 | 0.53 | Chosen Blessing |

## Expected Totals

| Advancement Result | Rolls | Expected Count | Max |
|---|---|---:|---:|
| Domain Spells | 5, 10 | 3.69 | 4 |
| Domain Feature | 8, 11 | 3.70 | 4 |
| Feat (Wis, Cha) | 7 | 3.17 | - |
| Feat | 2 | 0.53 | - |
| Channel Divinity | 6 | 2.64 | 3 |
| Blessed Strikes | 9 | 2.11 | 2 |
| Divine Intervention | 4 | 1.58 | 2 |
| Sear Undead | 3 | 1.06 | 1 |
| Chosen Blessing | 12 | 0.53 | - |

## Notes

- Roll `12` stays as a choice result because the rarest high roll should feel special.
- Chosen Blessing can finish an under-filled track.
- Roll `2` is a general ASI or feat result. Ability score increases from this result can raise any ability score to a maximum of 18.
- Roll `7` is the Cleric-focused feat result. It must increase Wisdom or Charisma, and can raise that ability score to a maximum of 20.
- If a rolled track is already complete, the Cleric gains 1 Piety or 1 reputation with their church.
- The table intentionally avoids using exhausted tracks as automatic extra Feats, because that inflated Feat gains above the intended max.

## Links

- [[Cleric]]
- [[Class Progression]]
