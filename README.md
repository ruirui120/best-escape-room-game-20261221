[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/ruirui120/best-escape-room-game-20261221/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/ruirui120/best-escape-room-game-20261221/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

# The Lantern Room — The Keeper’s Last Shift

You’ve just taken the relief watch at Brinewatch Light. A gale has sealed the iron door, a ship is crossing the reef, and the lamp is running low. Keeper Mara Venn left her log open on the desk.

![The lamp room at night, with one of three locks open](screenshots/1-cover.jpg)

## How to play

Open [game/index.html](game/index.html) in desktop Chrome. The game runs directly from disk, offline. Pick a mode and **Begin shift**.

1. Search the room for the keeper’s instructions. Glints mark things to inspect. Diamonds mark the three locks.
2. Open the oil store, tend the lamp, align the lens, and free the chained hatch. Select a tool in your inventory and use it on an object. You can reopen collected clues at any time.
3. When all three indicators on the iron door are green, open it to escape.

**Classic** gives you seven minutes of fuel per refill. **Storm** gives you two and a half minutes and shuffles the clues each shift. Append `?seed=saltern` to the page address to repeat a particular set of clues in either mode.

An empty tank stalls the lamp mechanisms. You can still search the room and open the oil store. Refill the lamp as often as you need.

## Controls

| Action | Mouse | Keyboard |
| --- | --- | --- |
| Explore | Hover and click | Arrows cycle objects, Tab cycles all controls, Enter or Space activates |
| Inventory | Select a clue or tool | I cycles items, Enter selects, then choose a target |
| Keypad | Press the brass keys and the check mark | Digits, Backspace, Enter |
| Lens dial | Drag a ring, click a mark or use the arrows | Up and Down select a ring, Left and Right turn it, Enter tests |
| Hatch | Fit the tools, click symbols and turn the crank | Tab to fit tools, Left and Right select wheels, Up and Down change symbols, Enter tests |
| Back | Click the cross | Esc |
| Hints | Click Hint and choose Reveal | H, then Enter to reveal |
| Pause or restart | Click the pause icon | P, then Tab and Enter |
| Help and sound | Click the question mark or speaker | F1 or ? for help, M for sound |

## Features

- One hand-drawn canvas room with a sweeping Fresnel beam, storm windows, a working clock and a ship offshore.
- Three linked puzzles with clues that change together. Each lock has three optional hints.
- A score out of 1,000. Lose one point per second, one extra per second in darkness and 60 per revealed hint. Your grade and time appear at dawn.
- Local autosaves and a separate best time for each mode. Pause the game to save and quit. Choose **Resume shift** on your next visit in the same browser.
- Original synthesized wind, thunder, creaks, metalwork and chimes. All art and sound are generated locally with Canvas and Web Audio.

## Entry files

[shots.json](shots.json) lists the four reproducible views. The `?shot=` queries open a still frame until the first interaction and leave saved progress untouched.

To assemble the game, screenshots and dossier with Node 22.18 or later, run the following from the repository root.

```sh
mkdir -p /tmp/escape-out
MAKEFUN_OUTPUT_DIR=/tmp/escape-out node main.ts
```

[make.fun escape room bounty](https://make.fun/bounty/best-escape-room-game-20261221-1600) · [MIT license](LICENSE)
