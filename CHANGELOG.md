# Patch notes

What changes in Merge Conflict, release by release, written for players.
Each line starts with `feat:` (new feature) or `fix:` (bug fix).
The "Upcoming" section lists what is already on develop and not yet in production.

## Upcoming · Next release

- fix: The game, or a challenge link, no longer opens on a blank page right after a new version comes out
- fix: A challenge result that came in before you updated the game is no longer skipped: its sealed « commit entrant » shows up on your next visit
- feat: Merge Conflict has its own address: merge-conflict.dev. The old link still works and takes you there
- feat: You now see how your challenges end. When a friend finishes your grid, a sealed « commit entrant » waits on the home screen: « git pull » merges their branch into your graph, replays the race word by word, then reveals both scores and the verdict, with « Revanche » one tap away. « Plus tard » keeps a gold badge on your avatar, and a small ✓, ✗ or = stays next to the grid
- feat: « Défier un ami » no longer prints a long link on the end screen. Once your challenge is shared or copied, your score flies off, becomes the gold commit, merges into the branch and comes back as « À BATTRE ». The message you send now carries your score: « J'ai fait 4610 sur POO niv. 1. Tu me bats ? »
- fix: The duel end screen is cleaner: the gap line now simply reads « Écart », and the duel record below the verdict is gone (it lives in « Classement »)
- feat: The branches on the home graph now fold: tap a branch title to close or open it (only the branch you are playing starts open, and your choice is remembered), or use the new button next to « Branches » to fold them all (« git stash »). A folded branch shows how far you got, and it reopens on its own when you win one of its grids
- fix: The ghost band in duels is easier to read: your friend's full name instead of two letters, « toi » for your own line, and one dot that lights up for every word found, and your friend's dots are now purple like their name
- feat: In a duel, a slim ghost band under your score shows the race as two git branches: your friend's ghost in purple against you in green, with one dot per word and a gold diamond for the final merge. The ghost moves at the exact moment your friend found each word. Short messages tell you when you take the lead (« rebase : tu passes devant ») or lose it, and a « ? » explains the ghost
- feat: A new « Classement » screen shows your head-to-head duels: a diffstat summary (+wins −losses), then one line per friend you dueled, closest rivalry first, with your last five duels as a small git graph (✓ ✗ =), the score and a « revanche ? » or « à égalité » tag. Tap a friend for the 10 latest duels, « Voir les … duels précédents » for more, and « Revanche · Défier » to challenge again. It opens from the menu (under Stats, with its own icon) and from the end screen « Classement » tile; with no duel yet it invites you to challenge a friend. There are no more per-grid, branch or overall rankings
- feat: The « Nouveau record sur cette grille » banner now shows a gold Octicons trophy instead of an emoji
- feat: The end screen is simpler: under your stats, just « Grille N → », a new « Défier un ami » card showing your score, « Classement » and « Rejouer » side by side (with a ✓/✗ for each of your 3 checks, and a quick CI restart animation when you replay), and a gold link to your new notions. « Accueil » is now a ⌂ button in the header
- fix: When your profile name can't be used online, Settings now tell you that you appear as « ghost » and link to the profile to change it
- feat: First step towards online play: you now get an anonymous online name like ghost#4821, with no sign-up. Settings show it, explain what is sent to the server, and a « Supprimer mes données en ligne » button erases your name, runs and duels from the server while your progress on this device stays
- feat: Your runs are now saved online: every finished grid sends its score, time and final merge time (kept and sent later if you are offline), and a « rebase +3 ↑ tu doubles … » message shows up when your first try beats other players
- feat: « Voir mon historique » lists every attempt you made on a grid like a git reflog, with your time, final merge time and score, and tags your ranked first try and your personal record. Only the first attempt counts in the ranking, all your tries are kept
- feat: Challenge a friend on the same grid: « Défier un ami » on the end screen creates a link (valid 7 days, one play) and shares or copies it. Whoever opens it plays the grid against your frozen run as a ghost: two lanes above the grid show your words and theirs, and a gold mark with a short line tells you when the ghost finds the final merge. An expired, already played or unknown link says so clearly
- feat: A duel now ends with a diff screen: Score, Time and Final merge side by side with your friend, a + or − on each line, the total gap, and the verdict « Approved · victoire au score » or « Changes requested · défaite ». It also shows your head-to-head with that friend and your overall duel record, with « Revanche » to challenge them back and « Partager » to share the result

## v1.9.0 · New Spring Boot Branch

- feat: A new Spring Boot branch is being tested on the preview site, with 3 levels of 5 grids, from starting a project and injection to REST APIs, JPA, security, auto-configuration and deployment, with a notion card for every word
- feat: Spring Boot has its own soundtrack, "Printemps", a bright plucked-arpeggio theme that grows with your combo

## v1.8.0 · Animated Home

- feat: A soft two-note bell now rings on the home screen when the merge icon lights up in the tagline, once per visit and only with sound effects on
- feat: The home git graph now opens with a smooth animation: the main trunk draws down the screen, branches and commits pop in with a little bounce, names and hashes decode as they appear, rings fill in one stroke and pulse when complete, then HEAD lands and the gold spark sets off. Rows further down play as you scroll, and a click or key press shows everything at once
- fix: The home git graph opening now plays after the logo intro instead of being skipped by the tap on "Jouer →"

## v1.7.0 · Home Polish

- fix: The badge screen no longer shows the legend line under the stickers, the shapes speak for themselves

- feat: The Branches title on the home screen now draws a small git fork when the page opens
- feat: The game now uses the new Merge Conflict logo as its icon: browser tab, home screen shortcut on iPhone and Android, and installed app
- feat: Calmer Hotfix alert on the home page: no more red banner, the incident appears as a branch of your graph whose node beats three times, and a tap opens its card with a single « Fixer la prod » button
- feat: HEAD on the home graph now follows the last grid you opened or played, on any branch. It shows Jouer, Reprendre or Rejouer, moves with a gold spark along the graph, and the next grid pulses three times when you finish one
- fix: Finding the final merge word before finishing the grid no longer skips the end effect: the green wave, the gold cells and « All checks have passed » now play when you complete the grid
- feat: The home page no longer has a Patch notes button. Open them from the profile menu, which shows the latest version next to the entry

- feat: The Patch notes page is shorter: only the latest release is open, older ones fold away under their title and unfold with a tap, and a « Tout déplier / Tout replier » button opens or closes them all

- feat: Tap or hover the score, combo, tokens and errors in the top bar to see what each one means (combo ladder, what your tokens can buy, how many errors you can still make). One bubble at a time, Esc or a second tap closes it
- fix: The HEAD level on the home page no longer sits in a translucent white box. Its pill and white side bar stay
- fix: The home page no longer shows the « Deux incidents par jour » line at the bottom

## v1.6.0 · Player Spaces

- fix: The sound button and your profile now share one round capsule in the top bar. Tapping the sound lights its waves one by one and the capsule glows gold for a moment
- feat: The home page now opens on a short animated tagline, « Résous les conflits, trouve le merge. », instead of the long intro paragraph
- feat: Your profile, stickers, stats and settings are now separate screens, reached from your avatar menu. Stats roll up from your last visit, your grade bar fills up and a « +1 » tells you a new sticker is waiting. Git help moves to the menu, and in-game hint bubbles can be turned off in the settings

## v1.5.0 · Grid Sets & Career

- feat: Three new branches are open: Web & API, Sécurité and Infrastructure as Code, each with 3 levels of 5 grids (from reading a web address to real-time streams, from protecting your accounts to threat modelling, from a first playbook to GitOps), their notion cards and their own soundtrack
- fix: On a busy device, the intro chimes and the home music now stay exactly in time when you tap « Jouer → »
- feat: SQL now has 5 grids per level instead of 1 (filtering, creating tables, counting and sorting, joins of every kind, clean data, data modelling, window functions, transactions, performance, security), with 123 new notion cards. Each grid mixes new notions with a few you have already met, clued from a different angle
- feat: Branch stickers on your profile: a round Contributeur·rice sticker for a merged level, a Reviewer hexagon for two, a golden Owner shield for the whole branch, each labelled « merged » and peeling on with a « nouveau » tag when you earn it. The level details tell you how many grids are left for your next badge
- feat: Promotions now read like release notes: RELEASE MAJEURE vN.0.0 with BREAKING (you are now the new grade), feat (what opens up) and next (your next goal), then a git tag line types itself, and at the end of a grid a short « release v1.0.5 → v1.0.9 » line shows how far your version moved
- feat: The career on your profile now reads like `git tag --list`: your current tag (version, grade, notions, gauge and what is left for the next tag) and the next one, with the grades behind and ahead folded away, and the version on your avatar moves with every notion, the digits that change rolling up in green
- feat: Your career now has 13 grades, from Stagiaire to Core maintainer, each with a version number (v3.2.3) that moves with every notion you learn: major is your grade, minor is tens of notions since it, patch is units. Up to Junior every notion you discover counts, from Développeur·se only notions found without help. Hotfix mode now opens at Alternant·e (25 notions). Existing players keep at least the grade of the same name
- feat: Fewer debug tokens: you start a grid with 3, 2 or 1 tokens depending on the level, holding ×3 for 2 words gives one token per grid (the next times give +100 points) and you can hold 5 at most, the extra turns into +100 points each
- fix: A grid you leave before finishing is now saved and resumes where you left it: found words, letters, score, combo, tokens and errors are back, with a short « Grille reprise ». Finishing the grid or choosing « Abandonner la grille » clears it
- feat: Git now has 5 grids per level instead of 1 (levels 1 to 3: preparing a commit, branches, sharing code, merging and conflicts, pull requests, remotes, branching strategies, repository internals, rewriting history, signing and security, large repositories), with 107 new notion cards. Each grid mixes new notions with a few you have already met, clued from a different angle
- feat: Tests now has 5 grids per level instead of 1 (levels 1 to 3: writing a first test, tracking a bug, organising tests, good tests, programming a test double, measuring coverage, preparing test data, test first, testing with real services, hunting flaky tests, static analysis, testing the tests), with 124 new notion cards. Each grid mixes new notions with a few you have already met, clued from a different angle
- feat: Design patterns now has 5 grids per level instead of 1 (levels 1 to 3: anatomy of a pattern, being notified, creating without new, keeping code simple, wrapping an object, trees and sharing, actions and undo, simpler access, advanced behaviours, injection and inversion, organising an application, writing and reading separately), with 117 new notion cards. Each grid mixes new notions with a few you have already met, clued from a different angle
- feat: DevOps now has 5 grids per level instead of 1 (levels 1 to 3: writing a workflow, building the deliverable, going live, DevOps culture, configuring the application, writing a Dockerfile, running containers, continuous delivery, Kubernetes day to day, measuring production, handling an incident, holding the load), with 138 new notion cards. Each grid mixes new notions with a few you have already met, clued from a different angle
- feat: POO level 3 now has 5 grids instead of 1 (generics and functional style, copy and identity, concurrency, reading someone else's code), with 40 new notion cards. Each grid mixes new notions with a few you have already met, clued from a different angle
- feat: HEAD is now a clear white row on the home graph, with a « HEAD · Jouer ▸ » button, and it shows the next grid to play. It drops to the next row when you finish a grid. The old HEAD tag and the gold « À jouer » tags are gone
- feat: Each level of the POO branch is now a set of grids that unfolds on the git graph. A ring shows how many you have played (2/5 grilles), every grid of an open level can be played in any order, and the next level opens once all of them are finished: the level merges back with a short arpeggio and a single message
- feat: Each notion card title is animated when it opens, with a different effect for each level: typewriter for level 1, a git diff line for level 2 and hex decoding for level 3. The first time you open a card the effect is longer and the sections follow; after that it is short. « niveau N » lights up in gold with the title, a short sound goes with it when the sound is on, and a tap on the card skips it
- feat: Related notions at the bottom of a notion card now show as a mini git graph: the card is HEAD and its neighbours a side branch, with locked ones telling you where to find them (never the word), tested ones ticked, a ≠ shortcut to « Ne pas confondre », « $ git checkout » to jump to a neighbour and « ‹ git checkout - » to come back. Unlock them all and the branch merges back into the card with its own two-bell sound
- fix: Cleaner home bar: the green ⎇ logo, which looked like a button but did nothing, is gone
- fix: Cleaner icons in the profile menu, the same on every device (no more emoji on iPhone)
- feat: A short merge jingle now opens the game: tap « Jouer → » and the MERGE / CONFLICT letters merge into one, three bells ring and the home music starts right on the merge
- feat: The home screen no longer ends with the number of grids, so it stops at the last branch
- feat: New top bar, like an app: back arrow, grid title with the words found, and your avatar with a ring in your grade colour that opens your profile menu (profile, notion cards, git log, give up). Score, combo, tokens and errors sit on their own row and bounce when they change, an error that breaks your combo says so, and a promotion during a grid now shows as a short bubble under your avatar
- feat: Finishing the git init tutorial now unlocks its 5 notion cards (COMMIT, GIT, BRANCH, MERGE and INIT) and promotes you to Stagiaire, and the home screen shows how far you are from your next grade, up to Junior
- fix: Notion cards no longer show stray ** around commands in bold, such as git merge at the start of a definition
- feat: Step by step in notion cards: on revert, reset, commit, branch, merge, rebase, cherry-pick and amend, a folded « voir pas à pas » button under « En pratique » shows the git graph change in 3 steps you move through yourself, and revert and reset let you compare revert with reset --hard
- feat: New notion card for Git itself: what a version control system is, and why Git is not GitHub
- feat: True or false in notion cards: each card now asks one quick true-or-false question whose answer is in the card; a wrong answer costs nothing and the card comes back at your next grid end, and every 5 cards you get right earns a ◆ debug token for your next grid. The end screen offers the cards of the grid to test, and the Notions page can filter cards to test or already tested
- fix: The UPSTREAM and REMOTE notion cards now agree: upstream is both the branch you track and, in a fork, the name of the original repository
- fix: On phones, the music now starts on your first tap every time, including after a call or after coming back to the app
- fix: The home music now starts as soon as the intro ends: the intro waits for you to tap "Jouer →" (or skip it), since browsers only allow sound after a first tap
- feat: Music by branch: each branch now has its own electro track (lo-fi for Git, nu-jazz for SQL, piano house for OOP, echoing synth arps for Design Patterns, minimal techno for Testing, synthwave for DevOps) that speeds up and opens up with your combo, and the git graph has a calm track of its own; tracks crossfade when you switch screens, and the first time you open a branch, a toast tells you a new track is unlocked
- feat: Denser grids on every branch: OOP, SQL, Testing, Design Patterns and DevOps now have 14, 16 and 18 words per level, like Git, with 87 new notions and their cards (records and sealed classes, LEFT JOIN, window functions with OVER, deadlocks, Mockito captors, property-based tests, Playwright, CQRS, hexagonal architecture, Helm, SLOs, post-mortems…); a few final merges change (COMPOSITION in OOP level 3, NORMALISATION in SQL level 3, ORCHESTRATION in DevOps level 2, SCALABILITE in DevOps level 3), and OBSERVATEUR now lives only in Design Patterns. Notions and grades you earned stay earned

## v1.4.0 · Career & Hotfix

- feat: Denser Git grids: 14, 16 and 18 words per level instead of 10, with 18 new notions and their cards (INIT, .gitignore, SWITCH, UPSTREAM, RESTORE, trunk-based vs Git flow, FIXUP, WORKTREE, Git LFS, RERERE…); MERGE becomes a regular word with its own mix-up hint, and level 2's final merge is now DISTRIBUE. Notions you unlocked stay unlocked, and a grade you earned stays earned even when a grid gains new notions
- feat: Six more common mix-ups get their hint and comparison card: MERGE and REBASE, INDEX and KEY, WHERE and HAVING, IMAGE and CONTAINER, DECORATOR and PROXY, BUILD and RELEASE
- feat: Common mix-ups: when you stumble on a word that is often confused with another (STUB and MOCK, RESET and REVERT, COMPOSITION and AGGREGATION…), a short hint points at the difference, and a git diff card compares the two notions side by side; the notion card gets the same "Ne pas confondre" section
- feat: Hotfix tension: an incident soundtrack replaces the lo-fi, speeding up and opening up as the clock runs down, with an alarm at 30 s and a heartbeat under 10 s; two red beacons turn in the top corners on the beat, calm down for a second when you fix a bug and turn green when the patch ships
- feat: Sound is on from the start: music and effects begin at your first tap, and a 🔊 button at the top of the home page, grids, Hotfix and profile cuts everything in one tap without touching your Music and Effects settings; if you had turned sound off, it stays off
- fix: Clearer clues: no more trivia or two-answer clues, more level 3 clues in code (Tests, DevOps, OOP), and IMMUTABLE replaces a word that OOP level 3 shared with Patterns
- fix: On small phones, the CI badge that pops up next to a word near the right edge no longer makes the page shift sideways for a moment
- fix: On phones, the Hotfix clue bar no longer hides the first row of the keyboard
- feat: In a Hotfix, words you already know come with a different clue, so you recall the notion rather than the sentence; the post-mortem shows both clues
- fix: OOP level 3 clues are all in Java now, and the Singleton, Factory and Observer clues ask you to spot the pattern in a short code excerpt
- feat: First launch opens a short guided game, git init, that teaches typing, combos, tokens and the final merge in 8 hints; later, hint bubbles explain each new rule the first time you meet it, and a git help button replaces the rules block of the home page
- feat: Hotfix mode: from the Junior grade, a prod incident drops twice a day at unpredictable times; fix 6 words you already know before the clock runs out (+10 s per word, −5 s per error) to ship a patch tag and an SLA grade
- feat: Career grades, from Intern to Architect: every notion you unlock, on any branch, brings you closer to the next grade, with a promotion card when you reach it; your grade shows next to your name, and your profile shows the full ladder
- feat: The Notions page shows one branch and one level at a time: pick the branch with git checkout, switch levels with tabs, each with its progress bar; new notions keep a green dot until you read them
- feat: Back on the home page after a game, the level you just improved lights up on the git graph, and a finished branch merges into main
- feat: Stars are now checks everywhere: on the home git graph, in the level details, in your profile and in the rules
- feat: The end screen is now a CI run: your three checks are three jobs (grille-finie, max-2-erreurs, merge-anticipe) that pass or fail one by one, then your score counts up
- feat: When the grid is complete and the final word found, a "Deployed to production" banner shows your final-word bonus before the end screen; found early, the deploy waits for the grid
- feat: A wrong final word is rejected in the terminal (! [rejected], error: failed to push some refs) and the final-word card shakes
- feat: Pushing the right final word shows the git push output in a terminal, then its pull request gets merged; found early, the pull request opens and merges right away in the final-word card
- feat: Validated cells get GitHub's purple merge icon: it pops in the middle of each cell, then stays in its corner
- feat: The home git graph draws itself when you open it: main first, then each branch and its commits, once per visit
- fix: The home page no longer scrolls sideways on 360 px wide phones: long level titles are cut with an ellipsis
- feat: The combo flame grows with each tier, with sparks at git push --force, and goes out in smoke when you lose your streak
- feat: The commit chain under the clue is now labelled "combo"
- feat: Hold git push --force (×3) for 2 words in a row to earn a debug token ◆
- feat: The end-of-game screen shows your best streak and the tier it reached
- feat: A word's points fly to the score with the combo multiplier (+210 ×1.5), and the score counts up
- feat: Losing a streak shakes the commit chain and shows "git reset --hard · série de N perdue"
- feat: The combo shows as a chain of commits under the clue, with git tiers: fast-forward, --amend, --no-verify, git push --force
- feat: On Android, an "Installer l'app" button on the home page installs Merge Conflict in one tap
- feat: When a new version is out, a "Your branch is behind 'origin/main'" banner offers git pull to update; it never shows during a game
- feat: Play offline: after a first visit, the game loads and plays without a network, and your progress is less likely to be cleared by the browser
- feat: Merge Conflict can be installed as an app, with its own launch screen on Android and iPhone (the intro still plays)
- feat: New app icon: the conflict markers with M on the HEAD side and C on the other side

## v1.3.0 · Player Profile

- fix: Conflict markers no longer overlap the short HEAD/main labels shown right after a wrong word
- feat: Your name signs your commits in the game's git log and replaces "toi" in conflict markers, on the home page and in the intro
- feat: Reset your progress from the profile with git reset --hard (after a confirmation); your name, avatar and settings are kept
- feat: Profile stats: grids finished, stars, notions unlocked, best score, and one square per level like GitHub contributions
- feat: Profile settings: ambiance music, sound effects, vibrations and reduced animations
- feat: Player profile: pick a name (20 characters max) and an avatar, or keep the generated identicon and the default name "ghost"
- feat: The final word is sent with a "git push" button to the grid's own branch, with a rejected or accepted push message
- feat: A wrong word stays marked as a git conflict (<<<<<<< HEAD … >>>>>>> your name) until you fix it, then shows as resolved in the log
- fix: The end-of-game screen shows each star with its condition, so you know exactly which one you missed
- fix: Error messages no longer cover the debug token buttons; on mobile they float just above the keyboard

## v1.2.0 · Expanded Catalog

- feat: 5 new branches: Git, SQL, Design Patterns, Testing and DevOps (15 grids)
- feat: Notion cards: every word you find unlocks its card (definition, analogy, example, pitfalls)
- feat: Notions page: 202 cards to collect
- feat: Git graph home screen, with HEAD and the next level to play
- feat: Patch notes: this page, to keep up with what's new
- feat: Ambient music and sound effects, off by default
- feat: Animated intro: a merge conflict that resolves into a grid
- feat: Grid complete: "All checks passed" and a pull request waiting for the final merge
- fix: Level 3: a real git merge, only once the grid is full
- fix: A single validation button: "commit" on levels 1 and 2, "merge" on level 3
- fix: Mobile: keyboard pinned to the bottom, bigger and easier-to-spot erase key

## v1.1.0 · Animations

- feat: Developer-themed animations: pipeline turning green, merge conflict, merged pull request, end-of-game terminal
- feat: develop test environment

## v1.0.1 · Gameplay Fixes

- fix: The final merge word is no longer given away: you have to work it out
- fix: "Did you know?" stays readable and can be reopened from the git log
- fix: Typos no longer count as errors: a button to validate each word

## v1.0.0 · Initial Commit

- feat: OOP crossword puzzles over 3 levels, with a final merge word, combos and debug tokens
