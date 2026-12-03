# SPEC — Module 01: Action

Parent: [../../../SPEC.md](../../../SPEC.md) · Authoring rules: [../../SPEC.md](../../SPEC.md)

## Objectives
- Recognize action games as genres of **execution under time pressure**: timing, aim, spacing.
- Name the "game feel" levers: input latency, animation priority, coyote time, input buffering,
  hit-stop, screen shake, i-frames, recoil, aim assist.
- Distinguish the sub-genres and their core loops.

## Lessons
| File | Must cover | Core loop |
| --- | --- | --- |
| `01-platformers.md` | Jump as the core verb; jump arcs, variable jump height, coyote time, input buffering; 2D vs 3D; precision platformers, collect-a-thons, runners; level design that teaches through play (introduce → develop → twist); history (Donkey Kong 1981 → Super Mario Bros. 1985 → Super Mario 64 1996 → indie precision platformers like Celeste 2018) | read → jump → land/fail → instant retry → master |
| `02-shooters.md` | Aim as the core verb; FPS vs TPS vs shmups (vertical/horizontal, bullet hell); time-to-kill, recoil, hitscan vs projectile, cover systems; campaign vs arena vs tactical; history (Space Invaders 1978, Wolfenstein 3D 1992, Doom 1993, Quake 1996, Half-Life 1998, Halo 2001, Gears of War 2006) | spot → aim → fire → feedback → reposition |
| `03-fighting-brawlers.md` | 1v1 fighters: frame data, startup/active/recovery, combos, spacing (footsies), strike/throw/block triangle, rollback netcode; platform fighters; beat 'em ups (Double Dragon, Streets of Rage); character action (Devil May Cry, Bayonetta) as a bridge | read opponent → space → commit → punish/punished → adapt |
| `04-action-adventure.md` | Combat + exploration + puzzles + story; Zelda lineage; hack-and-slash; stealth (Metal Gear, Thief, Hitman: detection meters, AI alert states); cinematic action-adventure; open-world action-adventure | explore → encounter → fight/sneak/solve → reward/key item → new area |

## Play Lab — feel the controls
Play 2 free action games (or any you own) for 10 minutes each; record input latency feel, jump
arc, forgiveness (coyote time, buffering), feedback (hit-stop, shake, sound). Paper exercise: redesign
one jump or attack to feel "heavier" or "snappier" by changing three named parameters.
