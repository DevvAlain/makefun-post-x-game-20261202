[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/DevvAlain/makefun-post-x-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/DevvAlain/makefun-post-x-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

# NEON DODGE — built from one prompt

Entry for make.fun's **"The agent builds a game from one prompt"** bounty
(`post-x-the-agent-builds-a-game-from-20261202-0800`).

Bounty page: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800

Referral: https://make.fun/r/s7j6aa5j

## The one prompt

> "Build a tiny neon arcade game in a single HTML file: a little spaceship
> dodges falling asteroids and collects glowing stars. Arrow keys or mouse
> to move, 3 lives, score counter, it gets faster the longer you survive."

## The game

`game/index.html` is the whole game — one file, no network, no assets.
Open it in a desktop browser and play:

- **Move:** arrow keys / WASD / mouse
- **Start / restart:** Space, Enter, or click
- **Goal:** dodge the pink asteroids, grab the gold stars (+10 each)
- **Lives:** 3 — a hit costs one and briefly shields you
- **Difficulty:** asteroids fall faster and spawn quicker the longer you survive
- `game/index.html?auto=1` runs an attract-mode autopilot

Play-tested in headless Chrome: title screen, keyboard play (score 10, 2
lives after 11 s of steering), and a 14 s autopilot run (score 70, 3 lives),
all with zero console errors.

## The video

The entry's X post carries a ~28 s video made by the agent in the session
that built this repository: the prompt on screen, the agent writing the
code, real gameplay footage recorded from this game running in headless
Chrome, and make.fun's referral end card from the official press pack with
the entrant's own referral code.

## Entry files

- `main.ts` — copies `POST.json` to `/output` (Node 22, stdlib only)
- `POST.json` — the X post's address
- `game/index.html` — the game
- `LICENSE` — MIT
