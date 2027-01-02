# Patch notes

What changes in Merge Conflict, release by release, written for players.
Each line starts with `feat:` (new feature) or `fix:` (bug fix).
The "Upcoming" section lists what is already on develop and not yet in production.

## Upcoming · Welcome Hints

- feat: A new player is now welcomed on the home screen, which shows what the career line is for, where your first grid is and how many notions are left before the exam, and each tab introduces itself the first time you open it

## v2.7.0 · Daily Grid

- feat: At the end of a grid, your score now shows how many points the grid can give at most
- feat: Your profile now shows your grade and four key figures (points, grids finished, grids with 3 checks, notions) that roll up after you play and open Stats; a tap on the career line in the top bar unfolds the 13 grades with their names
- feat: Learning the game is lighter: the tutorial keeps three short hints, then a few well-spaced ones follow you through your first grids and new levels and show where your profile and notion cards are; your first grid is pointed out even if you skip the tutorial
- fix: On Android, the back gesture now closes the open window or the final merge input first, instead of leaving the grid
- fix: A challenge link or a data deletion no longer stays stuck when the server does not answer
- fix: The first visit shows a loading screen right away, and the game appears much sooner on slow networks
- fix: On iPhone, the game now offers to save your progress after your first grid, because Safari can erase it after 7 days without a visit
- feat: Your career line now sits in the top bar of the Branches, Daily, Notions and Setup pages, with your avatar on the grade you hold; the notions you win fly into it, and when a promotion exam opens its boss bursts out of the line and becomes an "Examen" button
- feat: The privacy page now explains the anonymous daily totals that help improve grids and fix crashes, and nothing is counted if your browser asks not to be tracked
- feat: Passing a promotion exam now ends with the boss exploding on your career line and your avatar moving up to its new grade
- feat: Promotion exams now have their own music, "Chœur de minuit": a humming choir that grows as you find words, with or without the clock
- feat: An open promotion exam now has its own gold boss card on the home map, with one "Tenter" button on the map and at the end of a grid
- fix: During a promotion exam, tapping the exam name in the top bar now explains its rule
- fix: on a phone or tablet held sideways, the grid now sits on the left and the clue and keyboard on the right, instead of the grid shrinking to a thin strip
- fix: The "server" clues in Web and Testing now describe what a server does, as a machine or a program that answers requests, instead of only a program
- fix: Finding a word no longer freezes the game for a moment once you have discovered many notions
- fix: The Daily page now moves to the new day when the game stays open past midnight
- fix: On tablets and phones held sideways, the keyboard arrow no longer covers "merge final"
- fix: The hint about English answers now waits for your first real grid instead of hiding behind the tutorial
- fix: A grid open in two tabs no longer loses the words found in one of them
- fix: A refused final merge only announces the points it really takes
- fix: On phones, long branch names now show in full on the home screen
- fix: "Rejouer" looks the same in Stats as on the home screen, green and gold texts are easier to read, and unknown addresses lead back home
- feat: The home screen now shows what is new in a card you can unfold, with a short demo of the main novelties
- fix: On phones, the selected cell no longer slips under the keyboard when the clue takes one more line
- feat: When a new version is ready, the game now says so in French with how much is new, then confirms the update with a link to the patch notes
- fix: More than 120 DevOps and SQL texts are clearer: overly general clues now speak about their own topic, clues that fitted two words are more precise, and a few inaccurate or repeated facts are corrected
- feat: The blank in a clue now shows one dash per letter and fills as you type, and can no longer be confused with the underscores of the code
- feat: Locked words are gone from level 1: every word can be played from the start, and they all count in your cascades
- fix: Leaderboards count draws, use calendar days, and announce how many older duels really load
- fix: Combo multipliers are written "×1,5" everywhere
- fix: A shared challenge now names the grid and formats your score
- fix: The music setting, the privacy page and two "Did you know?" facts are more accurate
- fix: The git log now shows the points each word really earned, cascade bonus included
- fix: A first game on a grid is no longer announced as a beaten record
- fix: The "new track" message now waits its turn, never covers the clue or your counters, and leaves with the grid
- fix: The back arrow of your profile, Stats, Settings and patch notes returns to the tab you came from
- fix: Leaderboards now tell the level of each grid
- fix: A duel link opened offline now says the server cannot be reached, instead of "duel not found"
- fix: The reset warning in Settings now mentions your grade and Daily weeks
- fix: On phones, the promotion exam that opens in the middle of a grid is now announced, not just heard
- fix: In Stats, Daily grid points now show in the history and in the green gain since your last visit
- fix: The score of a grid never drops below zero
- fix: "git help" now shows the combo points the game really gives
- fix: On small phones, long clues now fit entirely without scrolling
- fix: The duel result table is lined up again on computers
- fix: Buttons now look the same on the duel, git init and update screens, and "git revert" is labelled as a rematch
- feat: Holding `git merge --abort` now restarts the grid right where you are, instead of sending you back
- feat: Leaving a started grid with the back arrow tells you it is kept, and on computers the arrow says where it goes
- fix: When a duel opens, its messages now appear one at a time instead of covering each other
- fix: Giving up a duel no longer erases the game you had paused on the same grid
- fix: The ✗ tooltip now shows the real error limit of your grid or exam, explains the Daily square colour, and opens under its counter on computers
- fix: On computers, the note about Debugs ◆ from Notions no longer covers the clue
- fix: Branches now show their proper names in game, such as Sécurité or ML/Data
- fix: Debugs ◆ from your reserve are no longer lost when you open a grid and leave without playing: they are only spent from your first letter or first help
- feat: The Hotfix mode is gone: no more incidents on your home graph or incident notifications, so the game now focuses on grids and promotion exams
- feat: After a failed promotion exam, you can try again much sooner: 2 grids for the first four exams, 3 for the next ones, instead of 8. If you are already waiting, the grids you have finished count
- feat: A new Daily tab: pick one of three technos, switch freely between them, play a short grid with new words under the usual rules, resume it later if you leave it unfinished, and light up your week, one square a day, with the weekend to catch up. Its points buy Setup chips too. Each grid has its techno's emblem, with a ring that fills as you find words
- fix: In the git init tutorial, the debug bubble no longer has its own "reveal a letter" button: you tap the glowing Debug button below

## v2.6.0 · Career Line & Cherry-pick

- feat: A small "FR" badge now tells you when the expected word is French; all other answers are in English
- feat: Cascades now grow with your grid: at each step of the progress bar, more cells jump, until the whole grid does
- feat: The final merge is now a fill-the-gaps puzzle: golden letters you found are already placed, you earn up to 3 000 points for guessing the rest and 1 000 for finishing the grid, and leaderboards start over
- feat: Once the final word is in, you press "Merge pull request" yourself, with the story behind the word and an example to read first
- fix: Words that did not belong to their branch (such as agile ceremonies in DevOps or Docker terms in Git) have been replaced, the grids concerned were rebuilt, and more than 850 overly general clues, Hotfix ones included, now speak about their branch
- fix: On phones, a clue written as code is now fully visible on a cell shared by two words
- feat: Everything that unfolds now shows the same round chevron, pointing down when closed and up when open
- feat: Every chip in Setup now shows its universe, and a new tab lets you pick and plug chips by universe
- feat: A tab bar brings Branches, Notions and Setup one tap away, and tells you when a new chip is within reach
- feat: The home map now shows every grid as a dot you can tap, with what you can still win and your progress towards the next exam
- feat: Branch stickers are gone, along with their screen: your progress now lives on the home graph, your career line and the promotion exams
- feat: All 15 Security grids are rebuilt: 32 words each, many more crossings and cascades, fill-in letters at the start and English answers
- feat: When a grid unlocks a promotion exam, the end screen now announces it: your career card turns gold and the command becomes the exam, with your next grid one tap away. Pass or fail, the game then takes you back to that grid, even after unlocking a new universe
- feat: All 15 Infrastructure as Code grids are rebuilt: 32 words or so each, many more crossings and cascades, and many new notions to learn, with their cards
- feat: The Notions pipeline never runs dry: replay it as often as you like, new notions first, then the ones you have not seen for the longest time, with a different wording. Every 5 correct answers give you a ◆, reviews included, and your reserve has no limit. A perfect build now fuses its 5 ✓ into that ◆, and a button takes you straight to your next grid
- feat: The git log is now easy to read: one card per word found, with its "Did you know?" in large text. Tap a card to open it, and "git show" to read the notion
- fix: In your profile, the latest notions now show "git show" instead of an arrow, so it is clear that a tap opens a card
- fix: The end screen no longer shows a Notions button: it stays focused on your next grid, and notions are still one tap away on the home screen
- fix: When a promotion exam is refused, each word to review now has a clear "git show" button that opens its card, and the results of a notions test are easier to read: "git push" is the only button left
- fix: On the home screen, every fold arrow now sits at the right edge of its row, on phone and computer
- feat: You can now tap or click the "merge commits" bubble to hide it when it covers cells; it comes back when you return to the word
- feat: Debugs ◆ are easier to earn and to follow: 5 words in a row now give you one (it took 8), the gauge fills up word after word, and using a hint no longer breaks your combo. The linter now costs a ◆ and never points
- fix: A grid no longer stays open when its last words are already filled in by the words crossing them: once the final merge is found, they commit themselves, with their points, and the grid ends. And if you fill every cell but forget a commit, the game now takes you to the word that is waiting for it
- fix: Every grid has been proofread: more than 800 clues and 170 "Did you know?" facts are corrected or clearer, and far fewer clues give the answer away or fit two words. 13 exam snippets and about 85 notion cards are fixed too, and the pitfalls on more than 300 Spring cards now say what is wrong and why
- fix: Clearer words in two grids: an odd answer is gone from the first Git grid, and two misleading clues are rewritten
- fix: When you look back at a finished grid, the results and "git log" buttons now stay at the bottom of your phone screen, the results button stands out, and the back arrow returns to your results instead of the home screen
- feat: On your profile, each promotion exam now stands as a boss on your career line, with your 5 latest notions on the way to the next one: tap a word to read it again
- feat: The end screen now shows where you stand in your career; when you learn new words, it first lights up and hooks them onto the line to your next exam
- feat: Grids now start with a few letters in place, so you always have somewhere to begin: 10 words at level 1, 8 at level 2 and 5 at level 3 (fewer on the smallest grids)
- feat: Promotion exams now grow with your grade: 16 to 20 words at first, then 24 to 28, 32, and 40 for the final one. Words cross each other more, more errors are allowed, and the clock follows the number of words
- fix: "git help" now shows the number of notions each grade really asks for: it grows with the game, so the Alternant·e exam now opens at 60 notions
- feat: All 15 Spring Boot grids are rebuilt: 32 words each, many more crossings and cascades, English answers and no word repeated from one grid to the next
- feat: All 15 SQL grids are rebuilt: 32 words each, many more crossings and cascades, English answers and no word repeated from one grid to the next
- fix: In a duel on a phone, the progress dots no longer touch each other on the biggest grids
- feat: All 15 OOP grids are rebuilt: 32 words each, many more crossings and cascades, and English answers (in code-only clues at level 3)
- fix: Fill-in-the-blank clues and facts now read correctly with the answer you are looking for, in its own language
- feat: On phones, a ▾ button next to "merge final" stows the keyboard so you can see more of the grid; tap a cell to bring it back
- feat: On phones, the top bar now fits on one line, and a pipeline with four checkpoints shows your progress through the grid
- feat: All 15 Web & API grids are rebuilt: 32 words each, many more crossings and cascades, now with HTML, CSS and JavaScript, English answers
- feat: All Design patterns grids are rebuilt: 32 words each, many more crossings and cascades, English answers and no word repeated within a level
- feat: DevOps grids are rebuilt on all three levels: 32 words each, many more crossings and cascades, English answers and no word repeated from one grid to the next
- feat: Tests & quality grids are rebuilt: 32 words each, many more crossings and cascades, English answers and no word repeated from one grid to the next
- feat: Git grids are rebuilt at all three levels: 32 words each, many more crossings and cascades, English answers and almost no word repeated from one grid to the next
- feat: A new point scale for the bigger grids: each word is worth half as much, the final merge keeps its value and stays the biggest win, a ×3 streak pays every 4 words, and the "few errors" check allows 3 errors on grids of more than 20 words. Best scores, points history, Setup chips and leaderboards start again from zero; notions, grades and checks are kept
- feat: Promotion exams now open at a steadier pace: every notion you unlock counts, even with a token or taken from the git log, and the final exam no longer asks for every notion of the game (a grade you already have is kept)
- feat: Setup chips cost half as much
- fix: The music no longer stays fast while your combo holds: it speeds up for a few seconds at each new combo step, then settles back
- feat: After a grid, the back arrow now shows your filled grid again, with its git log and "Did you know?" facts, and a new home button sits under the results
- feat: On phones, a `git log` button above the keyboard opens your commits, anecdotes and notion cards, and your combo now fills a ring around the flame
- feat: A lighter grid screen: the level rules text is gone, and on phones the clue lists under the grid are gone too
- fix: On phones, the help bubbles for score, combo, tokens and errors now wrap their text instead of spilling off the screen
- fix: Tapping anywhere outside the final merge entry now cancels it and brings you back to the clue and keyboard, and the letters you typed are still there when you reopen it

- feat: Object-oriented level 3 clues are now pure code: commands, code and terminal output, with `___` marking the missing word
- fix: The home music now carries on, softly muffled, in Profile, Stats, Settings and Patch notes instead of cutting out
- fix: Profile: without a grade, the Stagiaire step now offers `git init` to do the tutorial, instead of an exam button that did nothing
- feat: Your profile now shows your career as one line that lights up to your grade: tap any grade to see its exam, and the arrival is celebrated after a promotion
- feat: Every word you find on your own now cherry-picks a free letter into another word, and reaching a ×3 combo sends three at once, with a note that climbs with your combo
- feat: When a free letter leaves a word with only one empty cell, that cell drops, shakes the grid around it, and a frame keeps the word in sight until you find it
- feat: A golden cell you find is pressed like a key and bounces back, and "merge final" answers, with a note that climbs with each golden letter. The cherry-pick effect and these sounds follow the Cascade chip of your Setup
- fix: After the tutorial, the last hint sits above your branches and just closes, so you pick a grid when you want. The menu tip now waits until your first grid
- fix: Git is now the first branch, so you carry on where the tutorial left off
- feat: Some words are now locked behind a merge conflict: find the words crossing them to free them
- feat: The locked word now has its own look and sound in each universe of your Setup
- feat: On a crossing square, the clue now shows both word numbers: tap one to pick the direction and jump to its first empty letter.
- fix: The intro button now looks like the rest of the game: "$ jouer" replaces the green button
- feat: A "Retour aux branches" button takes you home from every end screen, and "git switch" now always leads to your next grid, even on another branch.

## v2.5.0 · Promotion Exams & New Worlds

- feat: The Setup now shows the chips of the secret worlds you have not won yet, locked, marked as exam grid rewards
- fix: Setup: the chip in the middle of the board shows the scenery you plugged in, without your avatar on top of it
- fix: The profile no longer shows the outdated note under your avatar settings
- fix: Duel result buttons (rematch, share) now use the game's shared button style. The rematch button reads `git revert`.
- feat: Each secret world now gives your avatar an animated look. It is applied when you plug the world in, and you can pick another one, or none, in your profile. It also shows around your picture in the top bar
- feat: The Notions test is now a four-choice quiz: read a definition and find the notion, with keys 1 to 4 on a computer. Notion names stay hidden until you start
- feat: Answer the quiz within 10 seconds to earn a ⚡ on the notion, build a streak and aim for BUILD PARFAIT with 5 out of 5
- fix: Exam buttons (start, pass, fail) now use the same main button as the rest of the game.
- feat: Git level 3 clues are now pure code: commands, config files and terminal output, with new words in grids 2, 4 and 5.
- feat: Three new parts on your Setup: Combo, Merge and Cascade. Each world now has its own streak icon, its own final merge and its own explosions when words connect, with new sounds for some of them
- feat: A fifth world, Kernel: a green rain of code behind your grid, glowing keys and cells full of symbols. It is the most expensive one, from 81,920 to 327,680 points a chip
- feat: A world is now complete with 8 chips instead of 5. The chips you own stay yours: add the three new ones to complete your world again
- fix: On phones, the tutorial highlight no longer spills over the keyboard when you reach the final merge
- fix: On phones, the score is no longer cut off at the edge of the screen during a game
- fix: On narrow phones, a long rank name no longer pushes the top bar wider than the screen
- feat: Promotion exams: reaching a grade's notion threshold now opens its exam, and passing the exam earns the grade. Twelve exams, each with its own rule, on a new grid made from notions you have already discovered. The grade you have today stays yours
- feat: An exam can be paused and resumed, on another device too with an account. If you fail, finish a few grids and the ★ button comes back for another try
- feat: With an account, a grid you leave before the end now follows you: resume it on another device where you stopped
- feat: Four new worlds to earn with your promotion exams: Silicon, Network, AI and Quantum. Each one brings 8 chips with its own backdrop, cells, effects and sounds, and a single button plugs them all in. If you already hold the grade, they are waiting in your Setup
- feat: The privacy policy now says that finished games are also used, as overall figures, to balance grid difficulty, and how to opt out
- fix: The Setup screen no longer plays a demo through the chips on its own: tap a chip to try it

## v2.4.1 · Leaderboard Fix

- fix: The Leaderboard opens in its own window again, instead of showing through on top of the home page

## v2.4.0 · Setup & Fresh Leaderboards

- feat: New point scale: harder levels pay more (a word starts at 50, 80 or 110 points), the combo now multiplies the cascade too, and the final merge is always the biggest win, from 2,500 to 4,000 points. A wrong word costs 100 at levels 2 and 3, a wrong final merge 200
- feat: Leaderboards start fresh with the new point scale: your first try on each grid counts again. Your records and points are kept
- feat: A ◆ is worth 200 points everywhere: kept at the end of a grid or earned on a long streak. Without a ◆, the linter costs 200 points times your current combo
- feat: ◆ earned in Notions that do not fit in your hand of 5 now wait in reserve for your next grids instead of turning into points
- feat: When a grid starts, a short note under your ◆ shows how many came from Notions and how many are waiting in reserve
- feat: New Setup screen, next to Notions: spend the points you have earned on chips that restyle the game (background, grid, keyboard, cursor and how your points fly), with four worlds to mix, prices from 32,768 to 262,144 points and a surprise when a world is complete. Hold the button to solder a chip and watch it fly to the motherboard
- feat: The Stats page is now a single card about your points: your total, your finished grids and checks out of every grid in the game, a bar per branch, your record on every grid with a one-tap replay, and a history of every gain, duels included
- feat: A new end-of-grid screen: your three checks run one after the other, your score lands in gold, and one button takes you straight to the next grid
- feat: A new "Défier un ami" button: your run and your friend's run are linked like a pipeline, and your challenge flies along it when you send it. You will find the same button in an empty duel leaderboard
- feat: Every grid now has its own branch name, like feat/fondations, which you see when you push and on the end screen
- feat: A lighter profile menu: Notions now lives on the home screen, and Patch notes and Privacy moved to a new "about" section in Settings
- fix: After a commit, the game no longer jumps to the next word: you stay on the word you solved and pick the next one yourself, so every cascade is your choice
- fix: On phones, the keyboard stays in place during a game: scrolling no longer cuts off its bottom row
- fix: Abandoning a grid is now easy to find: hold "git merge --abort" next to your score. A short tap does nothing, so no grid is lost by mistake
- fix: The save button has left the top bar: save your progress from the profile menu, from Settings, or from the home card after 3 finished grids
- fix: On phones, grids with few columns no longer have oversized cells: every board now looks in proportion, centred on the screen
- fix: Several definitions repeated the same wording or gave away their answer; each one now has its own clue, and long ones are shorter
- fix: Spring stickers now show their own emblem, a clover leaf, instead of Git's

## v2.3.0 · Notions Pipeline

- feat: The git init tutorial now teaches the cascade: a fifth word, HEAD, a new hint before your last word and a first octopus merge
- feat: The home music now follows you into the Notions page: softer there, it reacts to reading a card, answering and git push, with a few new chimes
- feat: The Notions page becomes a collection of chips, one logo per branch: run a pipeline of 5 true/false questions, then git push to light them up, with a golden cascade that fills your ◆ gauge. 5 tested notions still earn +1 ◆
- feat: A gold dot on the Notions button and on each branch shows where you have notions to test
- feat: Notion cards are now for reading only, during a grid too: true/false questions are played in the Notions pipeline
- feat: Words that cross words you already found now set off a cascade: each shared cell explodes in turn for a bonus of 10 to 300 points, announced next to the word before you play it. Link 3 words for an octopus merge, 5 for a cthulhu merge

## v2.2.0 · Debug & Final Merge

- fix: The home screen now shows the first branches as soon as you arrive; the rest still animates as you scroll
- fix: The best streak tier on the end screen, such as git push --force, is no longer cut off on phones
- fix: Finding the final merge before the grid is complete now keeps you on the grid, centred on your screen, instead of jumping down to the merge card
- feat: Each branch now tints the background of its grids, with brighter branch colors and a discreet circuit around the grid that lights up as you find words
- feat: git help is now four short themes to open (Jouer, Compter, Progresser, Revoir), with an animated combo demo and every hint you missed ready to read again
- feat: New one-time hints for your first unlocked notion, the linter, challenges and the Hotfix mode
- feat: The final merge is now typed with the game keyboard: tap « ◆ merge final », fill the slots and push. Your phone keyboard stays closed, and the merged pull request plays in front of the grid: tap it to skip ahead
- feat: You can also tap the final merge card below the grid, the one with the empty slots, to start typing
- fix: The « Ne pas confondre » comparisons show their text again, and only on cards of their own branch (the Java « Index » card no longer shows the SQL one)
- feat: A right word now sends Git icons flying to your score, which climbs as they land
- feat: Finding the final merge drops its letters into the yellow cells, at no cost, then golden branches carry the bonus to your score
- fix: The ring on the Notions button now shows how close you are to your next grade, and the button names it
- fix: The « Le savais-tu ? » card now keeps to the fact itself: points and combo are no longer in its title
- feat: A single « Debug ◆ » button next to the clue now opens your helpers: a letter, the linter or the whole word. It stays within reach on phones too
- feat: The linter now scans your word letter by letter and stamps « lint clean ✓ » when everything is right. Out of tokens? It costs 100 points instead (in a Hotfix, tokens only)
- feat: Level 2 now shows wrong letters in red when you commit, and a wrong word costs 50 points
- feat: Level 3 now checks each word as you commit it, instead of the whole grid at once: right or wrong, no details, and a wrong word costs 50 points
- feat: `git help` has a new « Points » section: what a word is worth, and what mistakes and help cost
- fix: « git reset --hard » now always shows when you lose a streak, even if you play fast

## v2.1.1 · Polish & Fixes

- fix: On the git graph, an open level no longer repeats its « ✓ merged » badge: the merge commit at the bottom already shows it
- fix: During a grid, a spent bonus token now stays on the counter as an empty diamond (2 of 4, not 2 of 3)
- fix: On your profile, past grades and grades still to unlock now open from clearly visible buttons
- fix: The Notions button now wears a deck of cards instead of a book, and newly unlocked notions fly into it while a ring fills every ten
- fix: The « Nouveau compte » window now has Google and GitHub buttons in their own colours, under the game icon
- fix: The privacy policy now opens offline, like the rest of the game
- fix: With the game open in two tabs, `git pull` no longer stays stuck on « Updating » in the second one
- fix: When your session has expired, `git reset --hard` now warns that it erases your progress on all your devices

## v2.1.0 · Cloud Save

- feat: Save your progress with Google or GitHub: grids, notions, grade and settings are kept online and follow you. It is optional, and the game still plays offline
- feat: A new cloud button on the home screen signs you in and carries a small dot while your progress is not saved; grids still to be sent show up as commits ahead of `origin`
- feat: « J'ai déjà une sauvegarde » brings your progress back on a new device. If you already played there, you choose: merge both, or keep only your account
- feat: Your runs and duels follow you when you join your account from another device
- feat: Sign out from Settings: what is left is sent first, then the device starts from zero
- feat: A « ✓ Verified » badge marks signed-in players in the head-to-head ranking
- fix: In the git init tutorial, the crossing hint no longer gives away answers, whichever word you start with
- fix: A server hiccup no longer swaps your online account for a brand-new anonymous one: your name, runs and duels stay yours
- fix: Updating while a new version is still being published no longer leaves the game on a black screen; a game already stuck repairs itself at the next update
- fix: The « git pull » update banner no longer covers the keyboard during a game; it waits for you on the home screen
- fix: Settings are shorter about your online data and now link to a privacy policy
- fix: Deleting your online data with an expired session now asks you to sign in again instead of reporting success

## v2.0.0 · Multiplayer

- feat: Challenge a friend on the same grid: share your score with a link (valid 7 days, one play) and race them
- feat: In a duel, a ghost band shows the race as two git branches, you in green against your friend in purple, word by word
- feat: A duel ends with a diff of score, time and final merge, and the verdict. When a friend finishes your challenge, a sealed « commit entrant » waits on the home screen: « git pull » replays the race
- feat: A new « Classement » screen keeps your head-to-head record with each friend, with a one-tap rematch
- feat: Online play needs no sign-up: you get an anonymous name, your runs are saved (and sent later if you are offline), and Settings let you delete your online data
- feat: « Voir mon historique » lists every attempt on a grid like a git reflog
- feat: The end screen is simpler, with a clear way to the next grid, a challenge card, « Classement » and « Rejouer »
- feat: The branches on the home graph now fold, one by one or all at once (« git stash »)
- feat: The « nouveau record » banner now shows a gold trophy
- fix: The game, or a challenge link, no longer opens on a blank page right after a new version comes out
- fix: Settings now tell you when your profile name can't be used online
- feat: The Spring Boot branch is now open to everyone: 3 levels of 5 grids, with a notion card for every word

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

## v1.0.1 · Gameplay Fixes

- fix: The final merge word is no longer given away: you have to work it out
- fix: "Did you know?" stays readable and can be reopened from the git log
- fix: Typos no longer count as errors: a button to validate each word

## v1.0.0 · Initial Commit

- feat: OOP crossword puzzles over 3 levels, with a final merge word, combos and debug tokens
