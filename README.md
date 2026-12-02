# NEON DODGE — built from one prompt

Entry for make.fun's **"The agent builds a game from one prompt"** bounty
(`post-x-the-agent-builds-a-game-from-20261202-0800`).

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
