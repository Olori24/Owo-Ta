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

Pilot v5 shipped to production in PR #17. This branch carries v6 radio and pause fixes for phone preview review only, no production deploy.

- Characters: market crowd in Ikotun and Oshodi (trader, conductor, hawker, customer, pedestrian), checkpoint police pair, and an Oshodi danfo conductor hero with boarding passengers, route board phrases and near-miss shouts. Figures are stylised procedural people with canvas faces and role animation, not rigs or generated assets. Reduced motion keeps static poses.
- Environment and elements: procedural canvas textures for worn asphalt, facades with balconies and laundry, rust, peeling plaster, glass reflection, zinc roofs, shopfronts, skyline layers, clouds and haze, per-district lighting and fog, zebra crossings, bus stops, manholes, poles and trees. Vehicles gain tread wheels, dirt, emissive lights, danfo chevrons and LAGOS plates with no invented number. Realism is procedural texture and material work on low-poly geometry, not photogrammetry.
- NSOS Radio: in-car RADIO panel joins the real NSOS Radio stream at https://radio.nsos.top after a player tap or game Start, never autoplay. NSOS Radio is live online as a synchronized recorded programme cycle, online only with no FM frequency. Anchors Wale Adewale and Funmi Adebayo are original synthetic Nigerian AI voices, disclosed in the panel. Current programme is computed from the WAT schedule table. Playback ducks under police and crash sounds and respects game mute. hls.js 1.5.13 is vendored in `vendor/hls.min.js` with its Apache-2.0 licence in `vendor/hls.LICENSE.txt`, loaded only on join where native HLS is unsupported.
- Not tested yet: phone frame rate, radio audible proof on a real phone and normal network, and Safari native HLS. Headless checks passed 94 of 94 locally, but headless rendering does not prove phone performance or radio audio.


## v6 radio and pause fixes (preview only)

Fixes from Oyindamola QA of live v5, for Bolaji phone playtest on the preview link. Production stays v5 until separate exact approval.

- Opening the radio panel mid-run auto-pauses gameplay, police, traffic and timers. Closing resumes through a 3, 2, 1 countdown. Reduced motion resumes immediately. Desktop panel is a right side panel, mobile is a bottom sheet.
- Radio panel z-order sits above menu, pause and game-over overlays. RADIO is clickable in every state, Close is always reachable, panel state resets on start, retry and game over.
- Visible pause button plus P and Escape, pause overlay with Resume, Restart, Missions and Radio. Blur and tab-hide auto-pause.
- Invisible inactive traffic no longer collides. A crash floors the police gap at a recoverable 4 m instead of an instant catch. Debug telemetry behind ?debug=1 for human phone tuning.
- HUD hides and resets in menus, mute state is honest across button, badge and panel, free chase copy and proof-coin banking rule are clear, mouse drag steers on desktop.
- Not tested yet: phone frame rate, radio audible proof on a real phone and normal network, Safari native HLS, police fairness in human hands. Headless desktop and mobile checks passed locally.


## v7 premium upgrade (preview only)

Bolaji directed "We can do better" after the v6 preview. This branch now carries v7 for phone playtest. Production stays v5 until separate exact approval to merge and deploy.

- UI/UX: five-second menu with one primary Start next mission action, mission cards with district, goal, reward, stars and lock reason, HUD speed and police-gap gauges, objective checkpoint ticks and next-step line, one primary action per screen, stat grids, boot state, safe areas, reduced-motion safe micro-animations.
- Environment: stronger district identity for Third Mainland, Ikotun, Lekki, Oshodi and Lagos Island, per-district haze and lighting, procedural textures only, no external assets.
- Elements and characters: hero, police and danfo detail, conductor hero with head tracking, crowd reactions that never step into a lane, camera reframed so the police car stays in frame.
- Gameplay and performance: fair police guardrails with early discount, distance ramp and recoverable crashes, readable gap warning, unified keyboard, touch, drag and swipe controls, pixel caps and HUD write caching. Tuning is model-simulated, human phone tuning still owed, telemetry behind ?debug=1.
- Radio: real NSOS Radio synchronized HLS preserved from v5/v6, honest Connecting, Reconnecting and Stream error states, auto-pause while the panel is open.
- Not tested yet: phone frame rate, radio audible proof on a real phone and normal network, Safari native HLS, police fairness in human hands. Integrated headless smoke passed desktop 50 of 50 and mobile 17 of 17 locally.


## v8 drastic quality jump (preview only)

Bolaji rated the v7 preview 4/10. This branch now carries v8 for phone playtest. Production stays v5 until separate exact approval to merge and deploy.

- Title screen over the live 3D scene with OWO TA logotype, one huge Start action, horizontal snap mission cards with district art, minimal HUD with arc speed dial and police gap danger bar, glass pause, radio and game-over sheets.
- Cinematic golden hour per district: rewritten sky with sun and cloud layers, cooler later fog, grounded skyline on land at Third Mainland, far shore, lagoon glitter, real palms, lamp pools, bus shelters, market dressing, signs that read whole, lighter asphalt.
- Bigger detailed hero, police and danfo with sculpted shells, detailed wheels, liveries and glow; chunkier crowd and conductor; low chase camera with speed FOV kick, lean and crash roll, reduced-motion safe.
- Gameplay juice: acceleration curve to 41 m/s, weighted steering, 3-2-1-GO countdown, near-miss and close-pass score pops, crash impact with recovery, checkpoint celebration, coin magnet, traffic behaviours, telegraphed police surge, engine and event sound hooks with no autoplay and mute respected.
- Performance: sibling static-mesh instancing and tighter culling. Integrated headless smoke 59 of 59, desktop render calls 1,197 to 1,899 by district, mobile Ikotun 1,339 at pixel ratio 1.35.
- Radio: real NSOS Radio synchronized HLS preserved, honest Connecting, Reconnecting and Stream error states, auto-pause while the panel is open.
- Not tested yet: phone frame rate, radio audible proof on a real phone and normal network, Safari native HLS, police fairness in human hands.

## v9 control fix (preview only)

Bolaji feedback: bottom buttons too small, acceleration difficult. Production stays v5 until separate exact approval to merge and deploy.

- Bottom touch buttons much larger and labelled LEFT, RIGHT, BRAKE and BOOST. At 390 by 844: LEFT and RIGHT 80 by 84 px, BRAKE 76 by 80 px, BOOST 90 by 92 px, safe-area aware, radio and speed dial clear above them.
- Auto drive default: car pulls itself to 27.5 m/s cruise with no pedal held. Hold BOOST for extra speed to 38 m/s, BRAKE to slow. Keyboard W boosts, S brakes, A/D steer.
- Easier start and police: start speed 21 m/s, wider early police discount, softer gap closing, bounded crash loss, responsive steering.
- Drive hint at GO explains auto drive for the first seconds. Radio auto-pause preserved.
- Not tested yet: phone frame rate, real thumb feel, radio audible on a real phone, police fairness in human hands. Headless smoke-v9 desktop and mobile touch passed after hint timing fix, zero console errors beyond sandbox radio network.

## v10 mobile fix (preview only)

Bolaji feedback: Mission 2 was not playing and key buttons still very small on mobile. Production stays v5 until separate exact approval to merge and deploy.

- Root cause: Mission 2 was locked and disabled until Mission 1 completion, and its card sat mostly offscreen in the sideways snap row. All five districts are now open, stars and bank still progress, and phone mission select is a two-column grid with Mission 1 and Mission 2 fully visible, each card labelled PLAY.
- Truly huge thumb controls in two zones: LEFT and RIGHT bottom-left, BRAKE stacked over BOOST bottom-right. Measured 104 by 112 px at 390 by 844 and 98 by 108 px at 360 by 800, labels 17 to 18 px, safe-area aware, pointer capture for multi-touch steer plus boost, no scroll or zoom steal.
- Auto drive preserved. Radio auto-pause preserved.
- Verified headless smoke-v10 26 of 26 at 390 by 844 and 360 by 800 with real touch taps, no unlock shortcut: Mission 2 starts after countdown, objective shows coins, car auto drives and collects a proof coin, multi-touch steers while boosting, radio pauses, Mission 1 still starts, zero console errors beyond sandbox radio network.
- Not tested yet: phone frame rate, real thumb feel, radio audible on a real phone, police fairness in human hands.

## v11 remove AI slop (preview only)

Bolaji feedback: graphics and buttons still need improvement, remove AI slop, and advertise NSOS products on in-game billboards. Production stays v5 until separate exact approval to merge and deploy.

- Design: danfo route-board and Lagos street signage is the UI language. Deep Forest Ink, Paper, Danfo Yellow primary, Signal Red danger only, Signal Mint live radio only. No glass, no pill blobs, no identical gradient cards, no emoji icons, no circular dial.
- Buttons: physical painted plates with hard shadows and pressed state, drawn SVG icons, LEFT RIGHT BOOST 104 by 112 px and BRAKE 104 by 88 px on phone, labels 17 to 18 px, multi-touch preserved.
- Graphics: per-district light, five facade families with peeling paint and painted shop signs, signboards instead of bunting, worn markings, flat two-tone vehicle liveries with dirt, danfo route board, low close camera.
- Billboards: eight painted NSOS boards rotate in-world, fictional placements, no invented clients, results or prices. NSOS Technology, InsureFlow AI, NSOS School Operating System, ClinicOS, Samura AI, NSOS Radio live, Lista, YES BUILD free website sample. One hero board per stretch.
- Preserved: all five missions open, Mission 2 plays, auto drive, radio auto-pause with honest stream states.
- Verified headless smoke-v11 55 of 55 hard checks, desktop and mobile 390 and 360, zero console errors beyond sandbox radio network, slop counts glass 0 and emoji icons 0.
- Not tested yet: phone frame rate, real thumb feel, radio audible on a real phone, police fairness in human hands.

## v12 slick bottom thumb controls (preview only)

Bolaji feedback: make the control bottom thumbside and slick, no AI slop. Production stays v5 until separate exact approval to merge and deploy.

- Left thumb steering bottom-left, right thumb BOOST bottom-right, BRAKE directly above BOOST. Chamfered painted route-board plates on a thumb arc, route stripe, hard shadow, drawn SVG icons, word labels. No glass, gradients, pills or emoji.
- Every control at least 96 by 96 px on 390 and 360 phones, BRAKE included. Analog steering from thumb position, instant pointer response, multi-touch, reduced motion drops press travel.
- Verified smoke-v12 55 of 55 hard checks, Mission 2, billboards, radio auto-pause, multi-touch LEFT plus BOOST steering left, brake, pause, retry, zero console errors beyond sandbox radio network.
- Not tested yet: real thumb feel and frame rate on a phone, radio audible on phone network.

## v13 declutter plus fun UX (preview only)

Bolaji feedback: screen full of stickers, reduce and make the game more fun with great UX. Production stays v5 until separate exact approval to merge and deploy.

- Run screen: one objective line, small radio icon, pause, plain speed number, four thumb plates. Distance hidden, police gap only in danger, toasts only for state changes, score pops sparse.
- World: baked facade words removed, shop signs and posters cut hard, NSOS billboards sparse one per long stretch and still readable.
- Fun: gentle touch steering curve, tiered near-miss graze rewards, earned coin magnet, coin combo up to 4x, checkpoint speed and gap relief.
- Verified smoke-v13 55 of 55 hard checks, desktop and mobile 390 and 360, Mission 2, controls, billboard, radio auto-pause, zero console errors beyond sandbox radio network.
- Not tested yet: phone frame rate, thumb feel, radio audible on a real phone.

## v14 steering wheel, big pedals, billboards, day dusk night (preview only)

Bolaji feedback: buttons remain too small and not thumb size, then steering wheel with big pedals, no billboards yet, put all products on display, players can choose day, dusk and night. Production stays v5 until separate exact approval to merge and deploy.

- Bottom control deck owns bottom 38.6 percent of a 390 by 844 phone screen. Left: large steering wheel 212 by 320 px zone, 190 px wheel, drag left or right, wheel rotates, analog steering. Right: BRAKE and ACCELERATE pedals stacked, each 158 by 156 px, labels 22 px. Multi-touch wheel plus pedal verified, auto drive base preserved.
- Product billboard lane: first board 38 m ahead in every mission, then one every 62 m, all ten products in rotation: NSOS Technology, InsureFlow AI, NSOS School, ClinicOS, Samura AI, NSOS Radio, Lista, YES BUILD, KIROS, Founder. Large readable boards, floodlit at night, fictional in-world, no invented clients, results or prices.
- Time choice in menu: DAY, DUSK, NIGHT painted plates before start, persists in localStorage. Sky, fog, sun, lamps, headlight wash and billboard illumination change per mode. HUD and radio readable in all modes.
- Verified smoke-v14: Mission 2, wheel drag plus accelerate multi-touch steers left, brake slows, billboard lane all ten products first board early, time selector tap persists, day dusk night screenshots, radio auto-pause, pause, retry, reduced motion, zero console errors beyond sandbox radio network. One 360 label check fixed after the run.
- Not tested yet: real thumb feel and frame rate on a phone, radio audible on phone network, police fairness in human hands.

## v15 premium downloadable PWA (preview only)

Bolaji direction: make the game downloadable with a gaming logo and web icon, premium or nothing. Production stays v5 until separate exact approval to merge and deploy.

- Original vector logo and icon identity: steering wheel, road with danfo dashes, police light bar, OT hub, in Deep Forest Ink, Paper and Danfo Gold. No emoji, no generic gradient blob. Files in `icons/`: `icon.svg`, `maskable.svg`, `favicon.svg`, `og.svg`, plus PNG renders `icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png` (180) and `favicon-32.png` generated from the same artwork.
- Installable PWA: `manifest.webmanifest` (name Owo Ta: Lagos Chase, short name Owo Ta, standalone, any orientation, theme and background Deep Forest Ink, any plus maskable icons, Free chase shortcut). PNG icons are embedded in the manifest as data URIs and the apple touch icon in the page head, because the GitHub snapshot push used for this preview only accepts UTF-8 text files; the SVG icon files ship as normal files and Chromium accepts both forms for installation.
- Service worker `sw.js`: versioned cache `owo-ta-v15`, precaches the app shell (page, manifest, icons, vendored Three.js and HLS), network-first navigation with offline shell fallback, stale refresh for shell assets, old caches deleted on activate. The NSOS Radio live stream and all cross-origin requests are never cached.
- Menu install plate: DOWNLOAD GAME plate with the logo and an INSTALL action. It captures `beforeinstallprompt` where the browser offers it, otherwise opens an honest instruction sheet (iOS Safari Share then Add to Home Screen, Android Chrome menu, desktop address bar). Installed state is detected and shown as GAME INSTALLED.
- Head: theme colour, Apple mobile web app meta, description, Open Graph and Twitter cards, favicon and apple touch icon. All paths relative, so the same build works at the preview root and the production `web-chase` root.
- Verified smoke-v15 (manifest and icons over HTTP with dimensions, service worker registered and active, shell precached, offline reload serves the game, install plate and fallback sheet, desktop and mobile 390 screenshots, zero console errors beyond sandbox radio network) and smoke-v14 gameplay regression (Mission 2, steering wheel, pedals, billboards, day dusk night, radio pause).
- Not tested yet: real phone install prompt and home screen icon on Android and iPhone, because that needs Bolaji's phone. Offline play after first load is verified in headless Chromium only.

## v16 playtest fix, premium redesign (preview only)
Bolaji: buttons too big covering almost half screen, none premium. Skills UNSLOP, Charles, tab bars, loaders, micro animations, vibe safely. Deck 24.2% at 390, bare 162 wheel, 118x92 pedals, one danfo primary, route-stop missions, simple wheel+route icon, police/crash/timer/stars tuning, brake wins, anchored wheel. Production v15 unchanged until approval.
