# Merge Conflict – project conventions

## Language
- **English** for everything Git and release related: commit messages, branch names, issue and pull request titles and descriptions, labels, release names, `CHANGELOG.md` (patch notes).
- **French** for the game itself: user interface, grids, clues, "Did you know?" facts and notion cards (`content/`). Code comments may stay in French.

## Content
- Every grid, clue, "Did you know?" fact and notion card follows the content quality guide: [`content/GUIDE.md`](content/GUIDE.md).
- A new game branch (3 levels of 5 grids) follows [`docs/nouvelle-branche.md`](docs/nouvelle-branche.md) step by step; `npm run check:branch -- <id>` reports what the validation does not see.
- Every new or reworked button follows [`docs/boutons.md`](docs/boutons.md).

## Workflow
1. Ideas are discussed first. UI and gameplay work then goes through mockups (see Mockups): **no GitHub issue before the owner approves the mockup**; the issue is created afterwards and holds the approved decisions. Fixes, docs and CI changes start directly with an issue. Issues are in English, labelled, in a milestone.
2. Branch from `develop`: `feat/<n>-…`, `fix/<n>-…`, `content/<n>-…`, `ci/<n>-…`, `docs/<n>-…`, `chore/<n>-…`.
3. Open a pull request to `develop` with `Closes #<n>` and a short English summary; add tests (unit and/or Playwright e2e) for any behaviour change.
   Assign it to the owner (`Nouster`) and give it the same labels and milestone as its issue. Issues are assigned to the owner too.
4. CI must be green: grid and notion card validation, changelog format, unit tests, typecheck, build, example checks, Playwright, and the QA sweep (`npm run test:sweep`: every grid and flow on 5 screen sizes).
   `develop` is protected: pull request required, `CI OK` green and branch up to date (update it from `develop` if another pull request merged first). After the merge, CI only builds and deploys.
5. Pull requests to `develop` are merged **without asking** once CI is green and no regression was found. Releases to `main` still need the owner's explicit approval.
6. The owner tests on the private test site (Cloudflare Pages, `merge-conflict-develop`, built from `develop`). Production ships through a release branch `release/vX.Y.Z` → `main` that turns the `Upcoming` section of `CHANGELOG.md` into the new version; then tag `vX.Y.Z`, publish the GitHub release and merge `main` back into `develop` through a pull request.

## Mockups
- Every UI or gameplay change is mocked up in the design canvas artifact ("Merge Conflict · maquette des animations") before any code: always a **desktop board and a phone board**, interactive when there is an animation.
- **Sketches first:** start with 2 or 3 clearly different directions, as quick sketches in the canvas (a desktop and a phone board each). The owner picks one; only that direction becomes a detailed mockup.
- **Game feel bar:** each direction must make the game more addictive (reward, progression, streak, surprise, collection, sensation, sound) **without cluttering the screen with information**: prefer short-lived feedback to permanent text. A change that only reorganises the screen is not enough. Each board says in one line what it brings while playing.
- Check animations frame by frame outside the canvas (the canvas overview can show them frozen) before sharing the mockup.
- Rejected mockups are deleted from the canvas.
- Write every approved decision in the issue: issues are the reference, not the conversation.
- No development before the owner approves the mockup.

## Patch notes
- Add a `- feat:` or `- fix:` line under `## Upcoming · …` for every player-facing change, written for players.
- CI (`Patch notes` workflow) fails a pull request into `develop` that adds no line under `## Upcoming`. Only a change no player can notice (CI, docs, refactor, tests) may skip it, with the `no-changelog` label. Check locally with `npm run check:changelog`.
- The private test site is only used by the owner: never write a patch note about it (its banner, its deployment, a bug seen only there). Use the `no-changelog` label. A fix that also reaches production gets a line that does not mention the test site.
- A follow-up to a change still under `Upcoming` rewrites its line instead of adding another one (a merged pull request cannot be reopened, so the follow-up gets its own pull request). Once released, add a new line.
- The home screen card reads French lines from [`content/nouveautes.json`](content/nouveautes.json), one entry per `CHANGELOG.md` version: 3 novelties at most (`title`, `text`), or 3 `fixes` for a fixes-only release. No entry, no card. Write them with the release (rename `Upcoming` to the new version): a pull request into `main` fails without them. Add a demo (`demo` + `to`, scenes in `src/newsdemo.ts`) only when it is worth it.
- No dates. Release titles are short and professional (e.g. "Expanded Catalog").
- GitHub release titles use the same form as the `CHANGELOG.md` heading: `vX.Y.Z · Title` (e.g. `v1.3.0 · Player Profile`).
