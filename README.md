
LCM Lab — Interactive Assignment
===============================

What this is
------------
A small interactive game to teach Least Common Multiple (LCM) for students in grades 4-7.
It shows multiples for two numbers and asks the student to click the least common multiple.

Files included
--------------
- index.html         -- main game (open in browser)
- style.css          -- styles for the game
- script.js          -- game logic (plain JavaScript)
- save_score.php     -- optional: PHP script to receive/save scores (use with XAMPP/WAMP)
- scores.json        -- will be created by PHP when saving scores
- README.md          -- this file

How to run
----------
Simple (no server required):
1. Download the files and open index.html in your browser (Chrome/Firefox).
2. Play the game. No installation needed.

With PHP (optional):
1. Place the folder inside your XAMPP/WAMP's htdocs (or www) directory.
2. Ensure the folder is writable by PHP to allow scores.json to be created.
3. You can use fetch from the browser to POST player's name and score to save_score.php (example left for you to add).

Notes for the assignment deliverable
-----------------------------------
- The game focuses on visual, playful learning: students see multiples listed and click the least common multiple.
- Difficulty levels control the range of the numbers, making it suitable for grades 4-7.
- The code is simple and easy to modify if you are offered the role.
- You may expand with animations, sounds, more levels, or teacher dashboards later.

Good luck — if you want, I can also:
- Add a teacher dashboard (PHP + SQLite) to track top scores.
- Convert this into a single PHP file that stores progress or integrates into an LMS.
- Make an embeddable iframe widget for your platform.
