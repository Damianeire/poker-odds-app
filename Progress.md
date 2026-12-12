# Progress

## Phase 1, the spine (2026-09-17)

Complete and green: `npm run test` passes, `npm run build` succeeds.

Engine
- cards.ts, evaluator.ts (five-card frequency table reproduced exactly in tests)
- enumerate.ts (equities sum to one, ties handled multiway, progress callback)
- montecarlo.ts (95% CI, agrees with enumeration in tests)
- outs.ts (formulas checked against brute force for 0 to 21 outs, automatic detection by target category and against a villain hand, discounting)
- potodds.ts (reference sizing table verified), shortcuts.ts (rule of 2, rule of 4, Solomon, signed errors, percent and ratio conversion)

Drills 1 to 8 with the shared Drill interface, seeded RNG, answer parsing in percent or ratio form, tolerance bands that always accept the taught shortcut.

UI: drill view with timer, session statistics and keyboard flow; sandbox with worker-based enumeration; live tables; four-colour deck toggle.

## Phase 2, depth (2026-11-16)

Complete and green: `npm run test` passes (346 tests), `npm run build` succeeds.

Engine
- ev.ts (call, bluff and semi-bluff EV, bluff against n opponents folding independently), implied.ts (implied and reverse implied odds, set mining)
- combos.ts (combination counting with blockers, flop and preflop probabilities checked against brute force)
- ranges.ts (static starting-hand ranking, top-X% range, equity against a range), profile.ts (four-parameter villain profile, presets, raise-behind discount)
- outs.ts gains detectOutsVsHands and heroAheadOfAll for outs that beat every opponent
- potodds.ts takes the pot as a list of contributions

Drills 9 to 22, plus 23 to 26 added to the catalogue later. Drills are numbered in teaching order in the app. Modules open one at a time, each once every drill in the previous module passes level 1.

Learn content for all nine modules, every figure interpolated from the engine. Glossary.

Progress: Leitner boxes (1, 2, 4, 8, 16 days), per-drill attempts, accuracy, median time and rolling signed error, weakest concepts ranked, calibration score. One versioned localStorage key, JSON export and import, and the PQ1 progress code with `#code=` links.

Modes: Timed Mode (twenty questions, accuracy and median time, history) and EV Bankroll mode. Settings tab for the drill timer, level progression and resume.

Sandbox, multiway: up to five opponents, added one at a time, with hero's equity shown at each step. Outs count only cards that beat every opponent, with a prompt to discount draw outs. The pot is entered as a list of contributions, each shown as a share of what can be won. MDF is shown as heads-up only when there is more than one opponent. Villain profile sliders with presets, and a players-behind input for the raise-behind discount.

## Next: Phase 3 (optional)

Variance mode with paired EV and results curves, boss rounds, full range notation parsing (`JJ+, AQs+, KQo`), seed sharing for two-player comparison, the tournament module, and an Obsidian plugin wrapper if wanted.

## Review fixes (2026-12-06)

- Claude.md now points at Spec.md (case matters on Linux). README status brought up to date.
- Progress saving reports failure: a banner appears when localStorage is full or blocked, instead of losing progress silently.
- Progress codes and #code= links are refused when they inflate beyond 4 MB.
- New tests: persist.test.ts (4) and an oversized-code test, 351 in total.
