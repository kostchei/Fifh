---
system: FifEd
section: Combat
status: draft
data_source: ../Data/criticals.yml
---

# Critical Hits

Critical hits represent unusually decisive attacks. They can create extra damage, tactical openings, lasting injuries, or death spiral pressure depending on the severity of the result.

## When A Critical Hit Occurs

A critical hit occurs when an attack roll meets the system's critical trigger.

Default triggers to confirm:

- Natural 20 on an attack roll.
- Attack roll exceeds the target defense by a threshold.
- Class feature, spell, monster trait, or weapon property upgrades a normal hit.

## Critical Hit Resolution

1. Resolve whether the attack hits.
2. Determine whether the hit is critical.
3. Identify the damage type and weapon or effect category.
4. Roll or select a critical result from the matching table.
5. Apply immediate effects.
6. Record ongoing conditions, injuries, recovery checks, or death effects.

## Severity Bands

| Severity | Use |
|---|---|
| Minor | Short tactical disruption or small damage rider. |
| Major | Strong combat effect or meaningful injury. |
| Severe | Fight-changing injury, heavy condition, or high damage rider. |
| Maiming | Lasting injury, permanent mark, or major recovery requirement. |
| Fatal | Death, incapacitation, or survival only through special rules. |

## Data Model

The canonical version of this table is stored in [criticals.yml](../Data/criticals.yml).

Each critical result should define:

- Stable `id`.
- `table` or damage category.
- Dice `range`.
- `severity`.
- Player-facing `title`.
- Rules-facing `effect`.
- Optional `conditions`.
- Optional `recovery`.
- Optional `tags`.

## Related Rules

- [[Death-and-Dying]]
- [[Initiative]]
- [[Weapon Damage Types]]
- [[Fighter]]
- [[Cleric]]
- [[Thief]]
- [[Magic-User]]

