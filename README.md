# CMD simulator (Fake.Shell)

A fake browser command prompt with funny commands and retro sound effects.

Web running at: **https://github.com/Ducki67/Fake.shell**

## What is included

- HTML/CSS/JS terminal simulator
- Mode system: `normal`, `silly`, `devmode`
- Command history (Up/Down arrows)
- Fun commands like `hack`, `roast`, `joke`, `matrix`, `ping`
- Built-in generated beeps using the Web Audio API
- Optional PHP API endpoint for extra jokes

## Run locally

### Option A: Static only (works exactly like GitHub Pages)

Open `index.html` directly or run a static server.

### Option B: With PHP jokes endpoint enabled

From this folder run:

```powershell
php -S localhost:8000
```

Then open http://localhost:8000

## Host on GitHub

GitHub Pages supports static files only.

- `index.html` and `assets/*` will work on GitHub Pages.
- `api/joke.php` will NOT execute there.
- The app already has a JavaScript fallback list of jokes when PHP is not available.

## Command list

- `help`
- `cls` or `clear`
- `dir`
- `date`
- `time`
- `echo your text`
- `mode normal`
- `mode silly`
- `mode devmode`
- `color`
- `matrix`
- `hack`
- `roast`
- `joke`
- `jokecount`
- `rng`
- `rng -100 100`
- `mapcode`
- `nitro`
- `dice`
- `dice 3`
- `coinflip`
- `8ball will i ship today?`
- `fortune`
- `ascii cat`
- `ascii rocket`
- `fakeinstall memesdk`
- `password 24`
- `games`
- `pong`
- `tetris`
- `maze new`
- `maze move wwasd`
- `maze hint`
- `mine new`
- `mines` (alias of `mine`)
- `mine open 3 4`
- `mine flag 2 2`
- `23` (quick open while mine is active)
- `2 3` (quick open while mine is active)
- `f 2 3` (quick flag toggle while mine is active)
- `f 23` (quick compact flag toggle on 9x9)
- `ver`
- `hostname`
- `ipconfig`
- `systeminfo`
- `tasklist`
- `tree`
- `coder`
- `coder new Something.h`
- `coder download`
- `coder close`
- `mkfile MyClass.hpp`
- `download`

Coder Mode notes:

- You can create ANY filename/extension (example: `mkfile ImGuiLayer.h`, `mkfile mytool.xyz`).
- Known extensions get starter imports/includes/templates automatically.
- Unknown extensions still open with a generic starter comment so you can begin immediately.
- Syntax highlighting auto-switches by file extension (C/C++, C#, JS/TS, Python, PHP, SQL, etc.).
- The language badge in Coder Mode shows the active highlighter.

Game polish notes:

- Overlay games support `R` to restart instantly.
- Maze supports compact paths (`maze move wwasdd`) and quick raw input (`wasd` directly while maze is active).
- Minesweeper now shows bombs/flags/move counters.
- Minesweeper also supports quick active-session input: `x y`, `xy` (on 9x9), `f x y`, and `f xy`.
- `whoami`
- `ping google.com`
- `sound list`
- `sound set enter myfile.mp3`
- `sound clear enter`
- `exit`

## Scroll controls

- Mouse wheel scroll works over the window.
- `PageUp` and `PageDown` scroll terminal output.
- New output auto-scrolls only when you are already near the bottom.

## Add your own sounds

Recommended naming (best for clean mode-specific setup) in `assets/sounds/`:

- `normal-enter.mp3`
- `normal-error.mp3`
- `normal-success.mp3`
- `normal-type.mp3`
- `silly-enter.mp3`
- `silly-error.mp3`
- `silly-success.mp3`
- `silly-type.mp3`
- `devmode-enter.mp3`
- `devmode-error.mp3`
- `devmode-success.mp3`
- `devmode-type.mp3`

Currently recognized aliases in this project:

- `buttonclick.mp3`
- `error_with_messagebox.mp3`
- `fail.mp3`
- `modechosed.mp3`
- `pressingenter.mp3`
- `shufflemode_sound.mp3`
- `shuttingdown_siren_sound.mp3`
- `success.mp3`

If a file is missing, the simulator automatically falls back to built-in beep sounds.
