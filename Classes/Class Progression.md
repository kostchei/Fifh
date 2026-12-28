---
system: FifEd
section: Classes
status: draft
data_source: ../Data/classes.yml
---

# Class Progression

Use this page for shared class math: hit point progression, combat bonus, saving throw progression, and class ability gain.

## Class Abilities

Each class has a set of base abilities. A character starts with the base abilities listed for their class.

When a character gains a level, roll `2d6` on that class's ability table and gain the indicated ability.

Class-specific ability tables, duplicate-result handling, and replacement rules still need to be defined on each class page.

## Level Advancement

FifEd currently uses the D&D 2024 XP thresholds as its reference level advancement table.

When a character's total XP equals or exceeds the threshold for a level, the character reaches that level. XP thresholds are based on total character level.

| Level | Total XP Required | XP To Next Level | D&D 2024 Proficiency Bonus |
|---:|---:|---:|---:|
| 1 | 0 | 300 | +2 |
| 2 | 300 | 600 | +2 |
| 3 | 900 | 1,800 | +2 |
| 4 | 2,700 | 3,800 | +2 |
| 5 | 6,500 | 7,500 | +3 |
| 6 | 14,000 | 9,000 | +3 |
| 7 | 23,000 | 11,000 | +3 |
| 8 | 34,000 | 14,000 | +3 |
| 9 | 48,000 | 16,000 | +4 |
| 10 | 64,000 | 21,000 | +4 |
| 11 | 85,000 | 15,000 | +4 |
| 12 | 100,000 | 20,000 | +4 |
| 13 | 120,000 | 20,000 | +5 |
| 14 | 140,000 | 25,000 | +5 |
| 15 | 165,000 | 30,000 | +5 |
| 16 | 195,000 | 30,000 | +5 |
| 17 | 225,000 | 40,000 | +6 |
| 18 | 265,000 | 40,000 | +6 |
| 19 | 305,000 | 50,000 | +6 |
| 20 | 355,000 | - | +6 |

Reference: [D&D 2024 Level Advancement](https://roll20.net/compendium/dnd5e/Rules%3ALevel%20Advancement).

## Combat Bonus

Combat bonus is an integer value. Fractions describe long-term advancement rates only; do not put fractional combat bonuses on the character sheet.

| Class | Progression | Maximum |
|---|---:|---:|
| Fighter | +1 per level | +20 |
| Cleric | +2 per 3 levels | +13 |
| Thief | +1 per 2 levels | +10 |
| Magic-User | +1 per 3 levels | +7 |

The Cleric gains +1 combat bonus on two levels out of every three. The Thief gains +1 every 2 levels. The Magic-User gains +1 every 3 levels.

## Hit Points

### Fighter

From 1st through 10th level, a Fighter gains `1d10` hit points per level, plus Constitution modifier per level. The Constitution modifier contribution is not capped.

After 10th level, a Fighter gains `+3` hit points per level instead of rolling hit dice.

### Cleric

From 1st through 10th level, a Cleric gains `1d8` hit points per level, plus Constitution modifier per level. The Constitution modifier contribution is capped at `+2` per level.

After 10th level, a Cleric gains `+2` hit points per level instead of rolling hit dice.

### Magic-User

From 1st through 10th level, a Magic-User gains `1d4` hit points per level, plus Constitution modifier per level. The Constitution modifier contribution is capped at `+2` per level.

After 10th level, a Magic-User gains `+1` hit point per level instead of rolling hit dice.

## Saving Throws

Each class rates its saving throws by ability as **Strong**, **Medium**, or **Weak** (two abilities each).

**Saving Throw Formula:** `Proficiency Contribution + Level Bonus + Ability Modifier`
- **Proficiency Contribution** (using the D&D 2024 proficiency bonus: `+2` at Lv 1–4, `+3` at Lv 5–8, `+4` at Lv 9–12, `+5` at Lv 13–16, `+6` at Lv 17–20):
  - **Strong** saves add **full proficiency** (`+2` → `+6`).
  - **Medium** saves add **half proficiency, rounded down** (`+1` → `+3`).
  - **Weak** saves add **no proficiency** (`+0`).
- **Level Bonus:** All characters add `+1` every 5 levels (`+0` at Lv 1–4, `+1` at Lv 5–9, `+2` at Lv 10–14, `+3` at Lv 15–19, `+4` at Lv 20+).
- **Ability Modifier:** Add the relevant ability score modifier to the total.

| Save Group | Proficiency Contribution | Level Bonus (Lv 1→20) | Total Class Bonus (Lv 1→20) |
|---|---|---:|---:|
| Strong (2 stats) | Full proficiency (`+2` → `+6`) | `+0` → `+4` | `+2` → `+10` (+ stat mod) |
| Medium (2 stats) | Half proficiency, rounded down (`+1` → `+3`) | `+0` → `+4` | `+1` → `+7` (+ stat mod) |
| Weak (2 stats) | None (`+0`) | `+0` → `+4` | `+0` → `+4` (+ stat mod) |

### Saving Throw Progression (Levels 1–20)

*(Only levels where at least one bonus changes are shown. Add the relevant ability modifier to all totals.)*

| Level | Strong | Medium | Weak |
|---|---:|---:|---:|
| 1–4 | +2 | +1 | +0 |
| 5–8 | +4 | +2 | +1 |
| 9 | +5 | +3 | +1 |
| 10–12 | +6 | +4 | +2 |
| 13–14 | +7 | +4 | +2 |
| 15–16 | +8 | +5 | +3 |
| 17–19 | +9 | +6 | +3 |
| 20 | +10 | +7 | +4 |

### Fighter Saving Throws

| Save Affinity | Abilities |
|---|---|
| Strong | Strength, Constitution |
| Medium | Dexterity, Charisma |
| Weak | Intelligence, Wisdom |

### Thief Saving Throws

The Thief uses the Rogue saving throw profile.

| Save Affinity | Abilities |
|---|---|
| Strong | Dexterity, Intelligence |
| Medium | Constitution, Strength |
| Weak | Wisdom, Charisma |

### Cleric Saving Throws

| Save Affinity | Abilities |
|---|---|
| Strong | Wisdom, Charisma |
| Medium | Strength, Constitution |
| Weak | Intelligence, Dexterity |

### Magic-User Saving Throws

| Save Affinity | Abilities |
|---|---|
| Strong | Intelligence, Wisdom |
| Medium | Constitution, Charisma |
| Weak | Strength, Dexterity |

## 2d6 Ability Roll Explainer

This table shows the odds for a `2d6` level-up ability roll. The expected count assumes 19 rolls, such as one roll for each level gained from 2nd through 20th level.

| Sum | Combos | Ways | Probability | Percentage | Expected Count In 19 Rolls |
|---:|---|---:|---:|---:|---:|
| 2 | 1+1 | 1 | 1/36 | 2.78% | 0.53 |
| 3 | 1+2, 2+1 | 2 | 2/36 | 5.56% | 1.06 |
| 4 | 1+3, 3+1, 2+2 | 3 | 3/36 | 8.33% | 1.58 |
| 5 | 1+4, 4+1, 2+3, 3+2 | 4 | 4/36 | 11.11% | 2.11 |
| 6 | 1+5, 5+1, 2+4, 4+2, 3+3 | 5 | 5/36 | 13.89% | 2.64 |
| 7 | 1+6, 6+1, 2+5, 5+2, 3+4, 4+3 | 6 | 6/36 | 16.67% | 3.17 |
| 8 | 2+6, 6+2, 3+5, 5+3, 4+4 | 5 | 5/36 | 13.89% | 2.64 |
| 9 | 3+6, 6+3, 4+5, 5+4 | 4 | 4/36 | 11.11% | 2.11 |
| 10 | 4+6, 6+4, 5+5 | 3 | 3/36 | 8.33% | 1.58 |
| 11 | 5+6, 6+5 | 2 | 2/36 | 5.56% | 1.06 |
| 12 | 6+6 | 1 | 1/36 | 2.78% | 0.53 |

## Links

- [[Fighter]]
- [[Cleric]]
- [[Thief]]
- [[Magic-User]]
