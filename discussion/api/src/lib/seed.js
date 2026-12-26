const INITIAL_POST = {
  id: 'core-design-pillars',
  title: 'Three General Categories of Things I Want to Create',
  summary:
    'Kicking off the design discussion around three core pillars: Speed of Play, Tension at All Levels, and Playability of All Character Types.',
  tags: ['design-pillars', 'combat', 'balance'],
  pinned: true,
  author: 'Host',
  body: `Before locking in detailed rules, I want to align on **three general categories** of problems I'm trying to solve with this system. Drop your thoughts, counterexamples, or ideas in the thread below.

---

## 1. Speed of Play

- **Initiative:** Individual initiative is slow. Rolling once is a bit predictable. Declare actions and roll initiative per side? The double turn and interrupting someone else are things worth solving for.
- **Action Economy:** Bonus actions are a mistake. Say *"when you do X you also get Y"* — or just make it unlimited and account for that.
- **Too Many Options:** I think giving folks more than 6 things they can do is a bad idea. Give them fewer real options and let them use those tools more broadly.

---

## 2. Tension at All Levels

- **The Scaling Treadmill:** Scaling is boring. See *World of Warcraft* — at level 1 you fight wolves and bandits, at level 20 you fight wolves and orcs, and at level 50 you fight more orcs and wolves, just more fiery.
- **Bounded HP + Active Defences:** I think the solution is limited hit points and narrow but effective defences. For example: *what if you have 4 attacks and you could choose to allocate 0–4 of them to parrying?*

---

## 3. Playability of All Character Types

- **Magic Needs Real Risk:** Don't let magic solve everything — or at least make it risky with some bad outcomes.
  - In *Lord of the Rings* (Third Age), this comes from the minions of Sauron hunting you down.
  - In *Dark Heresy*, this comes from the risk of demonic possession and the chance of being seen as a heretic by puritan forces.
  - Both of those are a bit oppressive — so where is the sweet spot?
- **Let Fighter + Thief Shine Next to Cleric + Wizard:** Power scaling of fighter and rogue types is pretty heavily nerfed by 5e. Compare 1st Edition at 20th level:

| Archetype (1e, Lv 20) | Armor Class (5e equiv.) | To-Hit Bonus | Hit Points |
| --- | --- | --- | --- |
| **Fighter** | **34** (+10 armor & shield, +10 magic, +4 Dex) | **+26** (+20 + 3 + 3) | **162 HP** |
| **Wizard** | **23** (+9 magic, +4 Dex) | **+10** (+6 + 1 + 3) | **75 HP** |

---

### Questions for the Thread
1. For **side initiative + declared actions**, what feels best at the table without bogging down into a debate before every round?
2. How does **allocating attacks to parry** feel across classes (e.g., Fighter vs. Thief vs. Wizard)?
3. What kind of **magical risk / backlash** feels tense and flavorful without making spellcasters miserable to play?`
};

module.exports = { INITIAL_POST };
