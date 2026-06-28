---
system: FifEd
section: Classes
status: draft
audience: designer
source: Fighter.md
data_source: ../Data/classes.yml
---

# Fighter Design Notes

Use this page for Fighter design decisions. Player-facing Fighter rules live in [[Fighter]].

## Derived Progression Rules

The [[Fighter#Level Progression]] table captures the Fighter's combat bonus, attacks per round, hit points, and saving throw bonuses from 1st through 20th level.

| Rule Area | Fighter Rule | Table Treatment |
|---|---|---|
| Hit points, levels 1-10 | `1d10 + C` per level. `C` is Constitution modifier and is not capped. | `Hit Points` accumulates dice and Constitution. |
| Hit points, levels 11+ | `+3` hit points per level instead of rolling hit dice. | `Hit Points` keeps the 10th-level formula, then adds fixed post-10th-level hit points. |
| Combat bonus | `+1` per level, maximum `+20`. | `Combat Bonus` equals Fighter level through 20th level. |
| Attacks per round | Core Fighter base feature. Uses 1 attack at levels 1-4, 2 at 5-10, 3 at 11-19, and 4 at 20. | `Attacks` displays the current attacks per round. |
| Save level bonus | Levels 1-4: `+0`; 5-9: `+1`; 10-14: `+2`; 15-19: `+3`; 20+: `+4`. | This is folded into the displayed save totals. |
| Strong saves | Strength and Constitution are proficient. | `Strong Saves Str/Con` equals proficiency bonus plus save level bonus. |
| Medium saves | Dexterity and Charisma are half proficient. | `Medium Saves Dex/Cha` equals half proficiency, rounded down, plus save level bonus. |
| Weak saves | Intelligence and Wisdom are not proficient. | `Weak Saves Int/Wis` equals save level bonus only. |

All saving throw columns are class bonuses before adding the relevant ability modifier.

## Feat Advancement Rules

Fighter feat results should be split into two types.

| Feat Result | Ability Score Rule |
|---|---|
| Feat (Str, Dex, Con) | Must increase Strength, Dexterity, or Constitution; that ability can increase to 20. |
| Feat | Can increase any ability score, but cannot raise a score above 18. |

## Open Fighter Decisions

These need rules before the Fighter can match the Cleric page completely.

| Area | Needed Decision |
|---|---|
| Fighting styles | Which fighting styles exist in FifEd and whether any are restricted. |
| Weapon mastery | Which weapon mastery properties exist and how two starting masteries are recorded. |
| 2d6 advancement table | Fighter advancement results, maximum counts, duplicate handling, and any filler result. |
| Champion features | Second Wind, Indomitable, expanded critical range, improved critical severity, and weapon-specific critical options are advancement-table candidates, not base features. |

## Links

- [[Fighter]]
- [[Class Progression]]
