# Neon Nacht Grand Prix

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/leoli011201-debug/neon-kart/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/leoli011201-debug/neon-kart/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

A neon night kart racer in a single HTML file: 3 laps, an 8-kart grid start,
AI opponents, item boxes, drift-boosts, position/lap/timer HUD and a minimap.
Built for the make.fun "Make the best kart racer game" bounty.

## How to run

Requires Node.js 22 or newer. No build step, no dependencies to install.

```bash
node main.ts
# then open http://localhost:8080
```

Custom port: `PORT=3000 node main.ts`

You can also simply open `index.html` directly in a desktop browser — the game
is fully self-contained and makes no external requests.

Demo mode (autopilot, handy for screenshots): open `http://localhost:8080/?demo=1`

## Controls

| Key | Action |
| --- | --- |
| `W` / `↑` | Accelerate |
| `S` / `↓` | Brake / reverse |
| `A` `D` / `←` `→` | Steer |
| `Shift` | Drift (hold through a corner to charge a boost, release to fire it) |
| `Space` | Use item |
| `R` | Restart race |

## Features

- 8-kart grid start against 7 AI opponents over 3 laps
- Item boxes (`?`) granting turbo 🚀, shield 🛡️ or oil slick 🛢️
- Drift charge boost, off-track slowdown, kart-to-kart bumps
- Live position, lap and race timer HUD, speedometer and minimap
- Start/finish banner, countdown, finish standings and sound effects
- Single-file, offline-capable, zero dependencies

## Project layout

- `main.ts` — Node 22+ entry point; serves the game (runs as-is via native
  TypeScript type-stripping, no build step)
- `index.html` — the complete game (canvas rendering + game logic)
- `screenshots/` — gameplay screenshots
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
