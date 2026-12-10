# RAMS Quest — All-Star Math

## Current stopping point

A local, playable sports-themed prototype for Richard J. Allie Middle School. The final-review championship covers all 19 numbered PDF questions in 25 challenges across five distinct arenas:

1. Basketball: each correct answer makes a basket.
2. Football: each correct answer gains 20 yards; five answers reach a touchdown.
3. Baseball: first, second, third, home, then a home-run lap.
4. Hurdles: each correct answer clears a hurdle; five reach the finish line.
5. Soccer: five goals win the championship.

Each correct answer triggers an arena-specific animation and a points banner. Labeled bars show actual per-sport progress. Reduced-motion preferences are respected. Incorrect answers show escalating coaching hints without the computed solution. Full explanations unlock only after a correct answer. Unchanged wrong responses cannot be resubmitted. Optional coaching hints are free.

Scoring: each question starts at 100 available points. Each wrong attempt removes 10 available points, down to 40. The points are awarded when answered correctly. Previously earned points and checkpoints are preserved. Earlier saved scores are retained rather than recalculated under this policy.

## Preview access

Open index.html using a static server. Choose a supplied fictional account and use demo PIN **1234**. The student portal includes chapter codes, levels, six sports characters, local progress, and an alias-only leaderboard. Teacher/admin previews include fictional records, CSV export, activity logs, and draft settings. Character choices carry into gameplay.

The final-review assignment code is RAMS-REVIEW. RAMS-LINES joins a future chapter preview. Student IDs are omitted from the leaderboard rendering and account-picker labels. Leaderboard rows use only alias, points, completion count, and a current-player flag.

## Important implementation boundary

This is not production authentication. All accounts, role switches, and local records are demo-only and inspectable in the browser. No real student IDs or records are included. Do not use this frontend to store real student data. A private backend with authenticated, server-enforced class/role access and an alias-only leaderboard response is required before classroom use. GitHub hosting has not been configured.

## Remaining work

- Secure student login, teacher/master-admin authorization, private database, and shared class leaderboard.
- Additional interactive graphing tasks beyond Exam 6.
- Hearts/recovery workflow and a hard 60-minute session limit. Under 60 minutes remains a design target requiring student playtesting.
- Apply teacher policy controls to live gameplay; currently they store draft values only.
- Additional chapter content and broader device/student playtesting.

## Files

index.html, portal.css, portal.js: school portal.
characters.js: original sports avatar illustrations.
adventure.html, sports.css, game.js: sports championship.
questions.js: question bank, answer keys, explanations.
coaching.js: non-solution hints, separate from the answer explanations.

Run any static server from this folder. GitHub Pages can host the frontend from the repository root. No build or API keys are needed for the local prototype. Progress retains the original underflow-algebra-v1 browser-storage keys so existing checkpoints migrate without loss.

## Content and attribution

Math source: Final Exam Review, created by Tiffany Remington, 12-page PDF supplied by the user. All 19 questions are represented; multipart 7, 12, and 18 produce 25 challenges. Graphs and mapping diagrams were visually checked and redrawn. Answers were derived; the PDF has no separate answer key. Free-response items are adapted to choices. Question 7a specifies distribution because other first steps can be valid. Exponent quotient problems assume nonzero variables. Client-side answer keys mean this is a study game, not a secure assessment.

Green-and-white school identity was referenced from the published campus materials. The R shield, athletes, and arenas are original artwork, not official logos or student portraits. Google Fonts have system-font fallbacks. The initial concept was inspired by Shawn Henry’s Sewer Adventure, but no reference code or artwork is distributed and the current game uses sports instead of sewer exploration.

## Verification

Played all 25 questions through the championship. Verified Q5 wrong-answer hint escalation, unchanged-answer prevention, 80-point award after two mistakes, arena transitions, progress persistence after reload, character rendering, and a final total of 2480 after those two mistakes. Browser reported no game errors. Student leaderboard checked separately for absence of student IDs.

## Interaction update
Exam 6 now accepts two student-plotted integer points, checks the actual line, and offers coordinate-entry controls as a keyboard alternative to clicking the graph. Exam 9 slopes use stacked fractions without parentheses. Players can move with WASD, arrows, or touch controls between scoring plays. Arena transitions include a welcome banner and confetti (confetti respects reduced-motion preferences). Verified incorrect and alternate correct graph points and arena transition.


Arena navigation: click any unlocked sport card to revisit it. Unlocks are derived from completed challenges, so going backward never relocks later arenas. Walk to the glowing question marker (yard line, next base, hurdle, or shooting spot) to open the next unsolved question. Closing a question leaves it dismissed until you leave and re-enter the marker. E and Play remain alternatives. Scores are awarded once per challenge.
