# OWO TÀ: Lagos Chase (web prototype)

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


## Pilot v5: characters, realistic environment and NSOS Radio

This branch carries the local pilot v5 build for review. It is not deployed by this branch alone.

- Characters: market crowd in Ikotun and Oshodi (trader, conductor, hawker, customer, pedestrian), checkpoint police pair, and an Oshodi danfo conductor hero with boarding passengers, route board phrases and near-miss shouts. Figures are stylised procedural people with canvas faces and role animation, not rigs or generated assets. Reduced motion keeps static poses.
- Environment and elements: procedural canvas textures for worn asphalt, facades with balconies and laundry, rust, peeling plaster, glass reflection, zinc roofs, shopfronts, skyline layers, clouds and haze, per-district lighting and fog, zebra crossings, bus stops, manholes, poles and trees. Vehicles gain tread wheels, dirt, emissive lights, danfo chevrons and LAGOS plates with no invented number. Realism is procedural texture and material work on low-poly geometry, not photogrammetry.
- NSOS Radio: in-car RADIO panel joins the real NSOS Radio stream at https://radio.nsos.top after a player tap or game Start, never autoplay. NSOS Radio is live online as a synchronized recorded programme cycle, online only with no FM frequency. Anchors Wale Adewale and Funmi Adebayo are original synthetic Nigerian AI voices, disclosed in the panel. Current programme is computed from the WAT schedule table. Playback ducks under police and crash sounds and respects game mute. hls.js 1.5.13 is vendored in `vendor/hls.min.js` with its Apache-2.0 licence in `vendor/hls.LICENSE.txt`, loaded only on join where native HLS is unsupported.
- Not tested yet: phone frame rate, radio audible proof on a real phone and normal network, and Safari native HLS. Headless checks passed 94 of 94 locally, but headless rendering does not prove phone performance or radio audio.
