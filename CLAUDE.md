# Merge Conflict – project conventions

## Language
- **English** for everything Git and release related: commit messages, branch names, issue and pull request titles and descriptions, labels, release names, `CHANGELOG.md` (patch notes).
- **French** for the game itself: user interface, grids, clues, "Did you know?" facts and notion cards (`content/`). Code comments may stay in French.

## Workflow
1. Every piece of work starts with a GitHub issue (English, labelled, in a milestone).
2. Branch from `develop`: `feat/<n>-…`, `fix/<n>-…`, `content/<n>-…`, `ci/<n>-…`, `docs/<n>-…`, `chore/<n>-…`.
3. Open a pull request to `develop` with `Closes #<n>` and a short English summary; add tests (unit and/or Playwright e2e) for any behaviour change.
   Assign it to the owner (`Nouster`) and give it the same labels and milestone as its issue. Issues are assigned to the owner too.
4. CI must be green: grid and notion card validation, changelog format, unit tests, typecheck, build, example checks, Playwright.
5. **Never merge without the owner's explicit approval.** Discuss or mock up UI and gameplay changes before building them.
6. The owner tests on `/develop/`. Production ships through a release branch `release/vX.Y.Z` → `main` that turns the `Upcoming` section of `CHANGELOG.md` into the new version; then tag `vX.Y.Z`, publish the GitHub release and merge `main` back into `develop`.

## Mockups
- Every UI or gameplay change gets a mockup in the design canvas artifact ("Merge Conflict · maquette des animations") before any code: always a **desktop board and a phone board**, one pair of boards per topic, interactive when there is an animation.
- Check animations frame by frame outside the canvas (the canvas overview can show them frozen) before sharing the mockup.
- Write every approved decision in the issue: issues are the reference, not the conversation.
- No development before the owner approves the mockup.

## Patch notes
- Add a `- feat:` or `- fix:` line under `## Upcoming · …` for every player-facing change, written for players.
- No dates. Release titles are short and professional (e.g. "Expanded Catalog").
- GitHub release titles use the same form as the `CHANGELOG.md` heading: `vX.Y.Z · Title` (e.g. `v1.3.0 · Player Profile`).
