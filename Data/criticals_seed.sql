CREATE TABLE IF NOT EXISTS critical_tables (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  die TEXT NOT NULL,
  damage_types TEXT NOT NULL,
  attack_types TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS critical_results (
  id TEXT PRIMARY KEY,
  table_id TEXT NOT NULL REFERENCES critical_tables(id),
  roll_min INTEGER NOT NULL,
  roll_max INTEGER NOT NULL,
  severity TEXT NOT NULL,
  title TEXT NOT NULL,
  effect TEXT NOT NULL,
  conditions TEXT NOT NULL DEFAULT '[]',
  recovery TEXT,
  tags TEXT NOT NULL DEFAULT '[]'
);

INSERT INTO critical_tables (id, name, die, damage_types, attack_types) VALUES
  ('weapon_slashing', 'Slashing Criticals', 'd100', '["slashing"]', '["weapon"]'),
  ('weapon_bludgeoning', 'Bludgeoning Criticals', 'd100', '["bludgeoning"]', '["weapon"]')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  die = excluded.die,
  damage_types = excluded.damage_types,
  attack_types = excluded.attack_types;

INSERT INTO critical_results (id, table_id, roll_min, roll_max, severity, title, effect, conditions, recovery, tags) VALUES
  ('slash_001', 'weapon_slashing', 1, 20, 'minor', 'Open Cut', 'The target takes the attack''s critical damage and suffers a bleeding mark until treated.', '["bleeding_mark"]', 'A creature can remove the bleeding mark with a successful Medicine check or magical healing.', '["bleeding","injury"]'),
  ('slash_002', 'weapon_slashing', 21, 50, 'major', 'Hampered Limb', 'The target''s speed is reduced until the end of its next turn.', '["slowed"]', 'The effect ends automatically unless another rule extends it.', '["mobility","limb"]'),
  ('slash_003', 'weapon_slashing', 51, 80, 'severe', 'Deep Wound', 'The target takes an additional damage die and has disadvantage on its next physical check.', '["wounded"]', 'The check penalty ends after it is applied once.', '["damage","injury"]'),
  ('slash_004', 'weapon_slashing', 81, 95, 'maiming', 'Severing Blow', 'The target suffers a lasting injury appropriate to the struck body part.', '["lasting_injury"]', 'Requires downtime recovery or magical restoration, as defined in Death And Dying.', '["maiming","downtime"]'),
  ('slash_005', 'weapon_slashing', 96, 100, 'fatal', 'Mortal Cut', 'The target is reduced to dying or killed outright if the attack qualifies for instant death.', '["dying"]', 'Resolve using Death And Dying.', '["fatal","death"]'),
  ('bludgeon_001', 'weapon_bludgeoning', 1, 25, 'minor', 'Rattled', 'The target takes the attack''s critical damage and cannot take reactions until the start of its next turn.', '["rattled"]', 'The effect ends automatically.', '["reaction"]'),
  ('bludgeon_002', 'weapon_bludgeoning', 26, 60, 'major', 'Knocked Off Balance', 'The target is pushed or knocked prone, chosen by the attacker if the target is no more than one size larger.', '["prone"]', 'Normal movement can stand from prone.', '["forced_movement","prone"]'),
  ('bludgeon_003', 'weapon_bludgeoning', 61, 90, 'severe', 'Stunning Impact', 'The target is stunned until the end of its next turn.', '["stunned"]', 'The effect ends automatically.', '["stun"]'),
  ('bludgeon_004', 'weapon_bludgeoning', 91, 100, 'maiming', 'Crushed Bone', 'The target suffers a lasting injury and has reduced movement or impaired attacks until restored.', '["lasting_injury"]', 'Requires downtime recovery or magical restoration, as defined in Death And Dying.', '["maiming","bone"]')
ON CONFLICT(id) DO UPDATE SET
  table_id = excluded.table_id,
  roll_min = excluded.roll_min,
  roll_max = excluded.roll_max,
  severity = excluded.severity,
  title = excluded.title,
  effect = excluded.effect,
  conditions = excluded.conditions,
  recovery = excluded.recovery,
  tags = excluded.tags;

