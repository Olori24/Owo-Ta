# OWO TÀ — Lagos Chase (web prototype)

Playable browser chase prototype added beside the existing Godot project. Nothing in the Godot project was changed.

## Run

```bash
cd web-chase
python3 -m http.server 8765
# open http://localhost:8765/
```

Three.js r160 is vendored locally in `vendor/three.module.js` (MIT, license header retained in the file), so the game runs offline with no build step, no account and no paid service. A CDN import map (`https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js`) can replace the local path if a hosted version is preferred.

## Play

- Arrow keys / A,D steer, Arrow Up/W accelerate, Arrow Down/S brake.
- Mobile: on-screen touch buttons.
- Dodge traffic (including danfo-yellow buses). Crashes slow you and let police close in.
- Police gap shrinks when you are slow, grows when you are fast. Gap at zero ends the run.
- Score is distance in metres. R restarts, M mutes.

## Visual versions (keys 1-6, cumulative, default 6)

1. Blocky flat-shaded chase.
2. Procedural geometry: skyline buildings, ridged hills, trees, bridge rails/lamps, detailed cars with police light bar.
3. Procedural canvas PBR-ish textures: asphalt, building windows, rock/hills, car paint.
4. Golden atmosphere: gradient sky, warm fog/sun, ACES tone mapping.
5. Hero police texture: procedural canvas livery with dents, scratches and road grime.
6. WebAudio siren (two-tone, volume/pan follow police gap/offset) plus synthesized crash noise. Audio starts after first input; M mutes.

Setting is a fictionalized Third Mainland / Lagos Island bridge run with danfo-yellow accents. No real logos, no gambling.

## Missions

Mission select opens first; Free chase remains available. Progress, stars and proof-coin bank persist in `localStorage` (`owoTaProgress`).

1. Third Mainland Escape: reach 800 m.
2. Ikotun Run: collect 10 proof coins (no-crash earns a star).
3. Lekki Toll Rush: reach 1,500 m in 75 seconds; checkpoints add 8 seconds.
4. Oshodi Chaos: 8 danfo near-misses.
5. Lagos Island Final: 2,000 m plus police-gap milestones at 20/28/36 m.

Later missions add traffic and faster police pressure. Checkpoint gantries carry district names. Mission complete/fail screens offer replay/retry, next mission and mission select.

## District maps

Each mission switches environment, ground, fog, sky and lighting (hover/focus a mission card to preview; Free chase defaults to Third Mainland):

1. Third Mainland: bridge over water, distant skyline, golden hour.
2. Ikotun: street market, low shops with awnings, stalls and crates on dusty ground, warm dusty light.
3. Lekki Toll: glass towers, toll gantry and booths, manicured palms and grass, cooler blue-gold light.
4. Oshodi: danfo park with parked buses, overhead truss bridge, billboards and clutter, hazy light.
5. Lagos Island: high-rise canyon, marina water and boats on one side, cathedral-like tower silhouette, neon signs, dusk purple-gold light.

All props are procedural; no real brand logos.
