const output = document.getElementById("output");
const form = document.getElementById("cmdForm");
const input = document.getElementById("cmdInput");
const soundToggle = document.getElementById("soundToggle");
const modeSelect = document.getElementById("modeSelect");
const cmdWindow = document.getElementById("cmdWindow");
const windowBar = document.getElementById("windowBar");
const minBtn = document.getElementById("minBtn");
const maxBtn = document.getElementById("maxBtn");
const closeBtn = document.getElementById("closeBtn");
const msgOverlay = document.getElementById("msgOverlay");
const msgText = document.getElementById("msgText");
const msgOk = document.getElementById("msgOk");
const msgCancel = document.getElementById("msgCancel");
const taskAppBtn = document.getElementById("taskAppBtn");
const taskPowerBtn = document.getElementById("taskPowerBtn");
const gameOverlay = document.getElementById("gameOverlay");
const gameTitle = document.getElementById("gameTitle");
const gameCloseBtn = document.getElementById("gameCloseBtn");
const gameCanvas = document.getElementById("gameCanvas");
const gameHint = document.getElementById("gameHint");
const coderOverlay = document.getElementById("coderOverlay");
const coderNewBtn = document.getElementById("coderNewBtn");
const coderDownloadBtn = document.getElementById("coderDownloadBtn");
const coderCloseBtn = document.getElementById("coderCloseBtn");
const coderFileName = document.getElementById("coderFileName");
const coderTextarea = document.getElementById("coderTextarea");
const coderStatus = document.getElementById("coderStatus");
const coderHighlight = document.getElementById("coderHighlight");
const coderHighlightCode = document.getElementById("coderHighlightCode");
const coderLangBadge = document.getElementById("coderLangBadge");
const shutdownScreen = document.getElementById("shutdownScreen");

const state = {
  soundOn: true,
  mode: "normal",
  user: "you",
  cwd: "C:/Users/you",
  consoleColors: { bg: "0", fg: "7" },
  history: [],
  historyIndex: -1,
  files: ["memes.txt", "classified.doc", "totally_not_virus.exe", "cat.png"]
};

const CMD_COLORS = {
  "0": { name: "Black", hex: "#0c0c0c" },
  "1": { name: "Blue", hex: "#0037da" },
  "2": { name: "Green", hex: "#13a10e" },
  "3": { name: "Aqua", hex: "#3a96dd" },
  "4": { name: "Red", hex: "#c50f1f" },
  "5": { name: "Purple", hex: "#881798" },
  "6": { name: "Yellow", hex: "#c19c00" },
  "7": { name: "White", hex: "#cccccc" },
  "8": { name: "Gray", hex: "#767676" },
  "9": { name: "Light Blue", hex: "#3b78ff" },
  A: { name: "Light Green", hex: "#16c60c" },
  B: { name: "Light Aqua", hex: "#61d6d6" },
  C: { name: "Light Red", hex: "#e74856" },
  D: { name: "Light Purple", hex: "#b4009e" },
  E: { name: "Light Yellow", hex: "#f9f1a5" },
  F: { name: "Bright White", hex: "#f2f2f2" }
};

let audioCtx;
const loadedSfx = {};
const brokenSoundPaths = new Set();
const validEvents = new Set(["enter", "error", "success", "type", "modeswitch", "modeshuffle", "button", "messagebox", "shutdown"]);
const soundOverrides = loadSoundOverrides();
let shutdownLoopSound = null;
let pendingAction = "";
let activeGameCleanup = null;
let currentOverlayGame = "";
const activeKeys = new Set();

const machineInfo = {
  hostname: "FAKESHELL-PC",
  os: "Microsoft Windows [Version 10.0.26200.8246]",
  cpu: "FakeCore i9-14900KS @ 6.00GHz",
  ram: "64.0 GB",
  gpu: "FakeForce RTX 5090",
  user: "you"
};

const mazeState = {
  grid: [],
  width: 21,
  height: 13,
  playerX: 1,
  playerY: 1,
  goalX: 19,
  goalY: 11
};

const minesState = {
  width: 9,
  height: 9,
  bombs: 10,
  board: [],
  visible: [],
  flagged: [],
  active: false,
  gameOver: false
};

const gameSession = {
  activeTextGame: "",
  mazeMoves: 0,
  mazeStartMs: 0,
  mineMoves: 0
};

const coderState = {
  open: false,
  defaultTemplate: "// Fake.Shell Coder Mode\n#pragma once\n\n// Start coding here\n",
  dirty: false
};

const modeSettings = {
  normal: {
    prompt: "C:\\Users\\you",
    user: "you",
    banner: "System boot complete. Type HELP to begin.",
    progressLabel: "Running task"
  },
  silly: {
    prompt: "C:\\Banana\\Factory",
    user: "meme-lord",
    banner: "Silly mode online. Type HELP and embrace nonsense.",
    progressLabel: "Generating clown packets"
  },
  devmode: {
    prompt: "C:\\dev\\workspace",
    user: "developer",
    banner: "Dev mode active. Build confidence, then build project.",
    progressLabel: "Compiling questionable decisions"
  }
};

const windowState = {
  dragging: false,
  dragOffsetX: 0,
  dragOffsetY: 0,
  minimized: false,
  maximized: false,
  prevTop: "",
  prevLeft: "",
  prevWidth: "",
  prevHeight: ""
};

const soundCandidates = {
  enter: {
    normal: ["pressingenter.mp3"],
    silly: ["pressingenter.mp3"],
    devmode: ["pressingenter.mp3"]
  },
  error: {
    normal: ["fail.mp3"],
    silly: ["fail.mp3"],
    devmode: ["fail.mp3"]
  },
  success: {
    normal: ["success.mp3"],
    silly: ["success.mp3"],
    devmode: ["success.mp3"]
  },
  type: {
    normal: ["typeing.mp3"],
    silly: ["typeing.mp3"],
    devmode: ["typeing.mp3"]
  },
  modeSwitch: {
    normal: ["modechosed.mp3"],
    silly: ["modechosed.mp3"],
    devmode: ["modechosed.mp3"]
  },
  modeShuffle: {
    normal: ["shufflemode_sound.mp3"],
    silly: ["shufflemode_sound.mp3"],
    devmode: ["shufflemode_sound.mp3"]
  },
  button: {
    normal: ["buttonclick.mp3"],
    silly: ["buttonclick.mp3"],
    devmode: ["buttonclick.mp3"]
  },
  messageBox: {
    normal: ["error_with_messagebox.mp3"],
    silly: ["error_with_messagebox.mp3"],
    devmode: ["error_with_messagebox.mp3"]
  },
  shutdown: {
    normal: ["shuttingdown_siren_sound.mp3"],
    silly: ["shuttingdown_siren_sound.mp3"],
    devmode: ["shuttingdown_siren_sound.mp3"]
  }
};

const jokeSubjects = [
  "your build pipeline",
  "the intern",
  "the production server",
  "your semicolon",
  "the merge request",
  "the debug logger",
  "the API gateway",
  "the unit test",
  "the sprint board",
  "the stack trace",
  "the commit history",
  "the release notes",
  "the config file",
  "the VPN",
  "the database",
  "the frontend",
  "the backend",
  "the cache layer",
  "the Docker image",
  "the TODO list"
];

const jokeActions = [
  "called in sick",
  "learned recursion",
  "missed a bracket",
  "refused to compile",
  "deployed itself",
  "started a podcast",
  "opened 47 tabs",
  "got rate-limited",
  "forgot the timezone",
  "rewrote itself in YAML",
  "turned off error handling",
  "generated a warning",
  "became sentient",
  "renamed main to maybe",
  "found a race condition",
  "invented a new bug",
  "failed code review",
  "shifted left too hard",
  "escaped the sandbox",
  "used tabs and spaces"
];

const jokePunches = [
  "Now it only works on Tuesdays.",
  "The fix is one coffee away.",
  "Monitoring called it character development.",
  "QA said this is a feature with trust issues.",
  "At least the logs are confident.",
  "Nobody touched it, yet everything changed."
];

const TOTAL_LOCAL_JOKES = jokeSubjects.length * jokeActions.length * jokePunches.length;

function line(text, type = "info") {
  const shouldStickBottom = output.scrollTop + output.clientHeight >= output.scrollHeight - 12;
  const el = document.createElement("div");
  el.className = `line ${type}`;
  el.textContent = text;
  output.appendChild(el);

  if (shouldStickBottom) {
    output.scrollTop = output.scrollHeight;
  }
}

function divider(char = "-") {
  line(char.repeat(58), "info");
}

function section(title) {
  line("", "info");
  line(`[ ${title.toUpperCase()} ]`, "ok");
}

function item(label, description) {
  const left = `  ${label}`.padEnd(30, " ");
  line(`${left}${description}`, "info");
}

function showHelp() {
  line("Available commands:", "ok");
  divider("=");

  section("Core");
  item("help", "Show this help page");
  item("cls, clear", "Clear terminal output");
  item("dir", "List fake files in current folder");
  item("date, time", "Show local date/time");
  item("echo <text>", "Print text");
  item("mode <normal|silly|devmode>", "Switch personality mode");
  item("color", "Show current color state");
  item("color /?", "Show CMD color table");
  item("color XY", "Set bg/fg color, e.g. color 0A");

  section("System-Like");
  item("ver", "Show simulated Windows version");
  item("hostname", "Show fake machine name");
  item("ipconfig", "Show fake network info");
  item("systeminfo", "Show fake system details");
  item("tasklist", "Show fake running processes");
  item("tree", "Show fake directory tree");
  item("ping [host]", "Simulate ping response");

  section("Games");
  item("games", "Show games quick list");
  item("pong, tetris", "Open arcade overlays");
  item("maze new/show/move w a s d", "Play text maze");
  item("mine ...", "Play minesweeper in terminal");
  item("guess <1-5>", "Number guess game");
  item("rps <rock|paper|scissors>", "Rock paper scissors");

  section("Coder");
  item("coder", "Open coder mode");
  item("coder new <file>", "Create new typed template");
  item("mkfile <name>", "Shortcut to open file in coder");
  item("coder download", "Download current file");
  item("download", "Download if coder mode is open");

  section("Fun And Random");
  item("joke", "Print random joke");
  item("jokecount", "Show joke pool size");
  item("rng / rng <x> <y>", "Random integer generator");
  item("mapcode", "Generate random map-style code");
  item("nitro", "Generate parody fake code");
  item("dice [count]", "Roll one or more dice");
  item("coinflip", "Heads or tails");
  item("8ball <question>", "Magic 8-ball answer");
  item("fortune", "Random dev fortune");
  item("ascii [cat|rocket|logo]", "Print ASCII art");
  item("fakeinstall [name]", "Run fake installer animation");
  item("password [len]", "Generate secure 32-char password (crypto)");

  section("Sound And Exit");
  item("sound list", "Show sound override mapping");
  item("sound set <event> <file>", "Assign custom sound file");
  item("sound clear <event>", "Remove sound override");
  item("exit", "Open shutdown prompt");

  divider("=");
}

function bootMessage() {
  line("Microsoft Windows [Version 10.0.26200.8246]", "info");
  line("(c) Microsoft Corporation. All rights reserved.", "info");
  line("Fake.Shell interactive simulation ready.", "info");
  line("", "info");
  line(modeSettings[state.mode].banner, "ok");
}

function updatePrompt() {
  const prompt = document.querySelector(".prompt");
  prompt.textContent = `${modeSettings[state.mode].prompt}>`;
}

function applyMode(modeName) {
  if (!modeSettings[modeName]) return;

  state.mode = modeName;
  state.user = modeSettings[modeName].user;
  state.cwd = modeSettings[modeName].prompt;

  document.body.classList.remove("mode-normal", "mode-silly", "mode-devmode");
  document.body.classList.add(`mode-${modeName}`);
  updatePrompt();
  applyConsoleColors(state.consoleColors.bg, state.consoleColors.fg);
}

function applyConsoleColors(bgCode, fgCode) {
  const bg = CMD_COLORS[bgCode];
  const fg = CMD_COLORS[fgCode];
  if (!bg || !fg) return;

  const rootStyle = document.body.style;
  rootStyle.setProperty("--surface", bg.hex);
  rootStyle.setProperty("--line", fgCode === "0" ? "#2f2f2f" : "#4a4a4a");
  rootStyle.setProperty("--console-fg", fg.hex);
  rootStyle.setProperty("--console-input", fg.hex);
  rootStyle.setProperty("--console-info", fg.hex);
  rootStyle.setProperty("--console-ok", fg.hex);
  rootStyle.setProperty("--console-warn", CMD_COLORS.E.hex);
  rootStyle.setProperty("--console-err", CMD_COLORS.C.hex);
  rootStyle.setProperty("--console-prompt", fg.hex);
}

function showColorHelp() {
  line("Sets the default console foreground and background colors.", "info");
  line("", "info");
  line("COLOR [attr]", "info");
  line("", "info");
  line("  attr is two hex digits. First = background, second = foreground.", "info");
  line("  Example: COLOR 0A sets black background with light green text.", "info");
  line("", "info");
  line("Color values:", "ok");
  Object.entries(CMD_COLORS).forEach(([code, meta]) => {
    line(`  ${code} = ${meta.name}`, "info");
  });
}

function sanitizeDownloadName(rawName) {
  const cleaned = (rawName || "Untitled.txt").trim().replace(/[\\/:*?"<>|]/g, "_");
  return cleaned || "Untitled.txt";
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function detectCodeLanguage(fileName) {
  const ext = fileName.includes(".") ? fileName.split(".").pop().toLowerCase() : "txt";
  const map = {
    h: "cpp",
    hpp: "cpp",
    c: "c",
    cpp: "cpp",
    cs: "csharp",
    js: "javascript",
    ts: "typescript",
    jsx: "javascript",
    tsx: "typescript",
    py: "python",
    java: "java",
    kt: "kotlin",
    go: "go",
    rs: "rust",
    php: "php",
    html: "xml",
    css: "css",
    json: "json",
    xml: "xml",
    yml: "yaml",
    yaml: "yaml",
    toml: "ini",
    md: "markdown",
    sh: "bash",
    ps1: "powershell",
    bat: "dos",
    ini: "ini",
    sql: "sql",
    lua: "lua",
    swift: "swift",
    rb: "ruby",
    dart: "dart",
    vue: "xml",
    svelte: "xml"
  };
  return map[ext] || "plaintext";
}

function updateCoderHighlight() {
  const text = coderTextarea.value;
  const lang = detectCodeLanguage(sanitizeDownloadName(coderFileName.value));
  coderLangBadge.textContent = lang;

  if (window.hljs && lang !== "plaintext") {
    try {
      const result = window.hljs.highlight(text, { language: lang, ignoreIllegals: true });
      coderHighlightCode.innerHTML = result.value || "\n";
      coderHighlightCode.className = `language-${lang}`;
    } catch {
      coderHighlightCode.innerHTML = escapeHtml(text || "\n");
      coderHighlightCode.className = "language-plaintext";
    }
  } else {
    coderHighlightCode.innerHTML = escapeHtml(text || "\n");
    coderHighlightCode.className = "language-plaintext";
  }

  coderHighlight.scrollTop = coderTextarea.scrollTop;
  coderHighlight.scrollLeft = coderTextarea.scrollLeft;
}

function setCoderStatus(text) {
  coderStatus.textContent = text;
}

function openCoderMode(fileName = "Something.h", initialCode = "") {
  coderOverlay.hidden = false;
  coderState.open = true;
  coderFileName.value = sanitizeDownloadName(fileName);
  coderTextarea.value = initialCode || coderState.defaultTemplate;
  coderState.dirty = false;
  setCoderStatus("Coder mode active. Ctrl+S downloads file.");
  updateCoderHighlight();
  coderTextarea.focus();
}

function closeCoderMode() {
  coderOverlay.hidden = true;
  coderState.open = false;
  input.focus();
}

function downloadCoderFile() {
  const fileName = sanitizeDownloadName(coderFileName.value);
  coderFileName.value = fileName;
  const blob = new Blob([coderTextarea.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  coderState.dirty = false;
  setCoderStatus(`Downloaded ${fileName}`);
}

function makeNewCoderFile(fileName = "Something.h") {
  const normalized = sanitizeDownloadName(fileName);
  const ext = normalized.includes(".") ? normalized.split(".").pop().toLowerCase() : "txt";
  const baseName = normalized.replace(/\.[^.]+$/, "") || "Something";

  const templates = {
    h: `#pragma once\n\nclass ${baseName} {\npublic:\n    void Tick();\n};\n`,
    hpp: `#pragma once\n\nclass ${baseName} {\npublic:\n    void Tick();\n};\n`,
    c: `#include <stdio.h>\n\nint main(void) {\n    printf(\"Hello from ${normalized}\\n\");\n    return 0;\n}\n`,
    cpp: `#include <iostream>\n\nint main() {\n    std::cout << \"Hello from ${normalized}\\n\";\n    return 0;\n}\n`,
    cs: `using System;\n\npublic class ${baseName}\n{\n    public static void Main()\n    {\n        Console.WriteLine(\"Hello from ${normalized}\");\n    }\n}\n`,
    js: `function main() {\n  console.log(\"Hello from ${normalized}\");\n}\n\nmain();\n`,
    ts: `function main(): void {\n  console.log(\"Hello from ${normalized}\");\n}\n\nmain();\n`,
    jsx: "import React from \"react\";\n\nexport default function App() {\n  return <div>Hello from JSX</div>;\n}\n",
    tsx: "import React from \"react\";\n\nexport default function App(): JSX.Element {\n  return <div>Hello from TSX</div>;\n}\n",
    py: `def main() -> None:\n    print(\"Hello from ${normalized}\")\n\n\nif __name__ == \"__main__\":\n    main()\n`,
    java: `public class ${baseName}\n{\n    public static void main(String[] args)\n    {\n        System.out.println(\"Hello from ${normalized}\");\n    }\n}\n`,
    kt: `fun main() {\n    println(\"Hello from ${normalized}\")\n}\n`,
    go: `package main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello from ${normalized}\")\n}\n`,
    rs: `fn main() {\n    println!(\"Hello from ${normalized}\");\n}\n`,
    php: `<?php\ndeclare(strict_types=1);\n\necho \"Hello from ${normalized}\\n\";\n`,
    html: "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>New Document</title>\n</head>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>\n",
    css: ":root {\n  --bg: #101010;\n  --fg: #f0f0f0;\n}\n\nbody {\n  background: var(--bg);\n  color: var(--fg);\n}\n",
    json: "{\n  \"name\": \"new-file\",\n  \"version\": \"1.0.0\"\n}\n",
    xml: "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<root>\n  <item>Hello</item>\n</root>\n",
    yml: "name: new-file\nversion: 1\n",
    yaml: "name: new-file\nversion: 1\n",
    toml: "name = \"new-file\"\nversion = \"1.0.0\"\n",
    md: `# ${baseName}\n\nStart writing here.\n`,
    sh: "#!/usr/bin/env bash\nset -euo pipefail\n\necho \"Hello\"\n",
    ps1: "Set-StrictMode -Version Latest\nWrite-Output \"Hello\"\n",
    bat: "@echo off\necho Hello\n",
    ini: "[general]\nname=new-file\n",
    sql: "SELECT 'Hello from SQL' AS message;\n",
    lua: "local function main()\n  print(\"Hello from Lua\")\nend\n\nmain()\n",
    swift: "import Foundation\n\nprint(\"Hello from Swift\")\n",
    rb: "puts \"Hello from Ruby\"\n",
    dart: "void main() {\n  print('Hello from Dart');\n}\n",
    m: "#import <Foundation/Foundation.h>\n\nint main(int argc, const char * argv[]) {\n    @autoreleasepool {\n        NSLog(@\"Hello\");\n    }\n    return 0;\n}\n",
    mm: "#import <Foundation/Foundation.h>\n\nint main(int argc, const char * argv[]) {\n    @autoreleasepool {\n        NSLog(@\"Hello\");\n    }\n    return 0;\n}\n",
    vue: "<template>\n  <div>Hello Vue</div>\n</template>\n\n<script setup>\n</script>\n",
    svelte: "<script>\n  let name = 'world';\n</script>\n\n<h1>Hello {name}</h1>\n",
    txt: `New file: ${normalized}\n\nStart typing here.\n`
  };

  const template = templates[ext] || `// ${normalized}\n// Starter template for .${ext || "file"}\n\n`;

  openCoderMode(normalized, template);
}

function closeActiveGame() {
  if (activeGameCleanup) {
    activeGameCleanup();
    activeGameCleanup = null;
  }
  currentOverlayGame = "";
  gameOverlay.hidden = true;
  activeKeys.clear();
  input.focus();
}

function openGame(title, hintText, starter) {
  closeActiveGame();
  gameTitle.textContent = title;
  gameHint.textContent = hintText;
  gameOverlay.hidden = false;
  const ctx = gameCanvas.getContext("2d");
  activeGameCleanup = starter(ctx);
}

function restartOverlayGame() {
  if (currentOverlayGame === "pong") {
    startPongGame();
  } else if (currentOverlayGame === "tetris") {
    startTetrisGame();
  }
}

function startPongGame() {
  currentOverlayGame = "pong";
  openGame("Pong", "Controls: ArrowUp/ArrowDown. First to 7 wins. Press R to restart.", (ctx) => {
    let raf = 0;
    const w = gameCanvas.width;
    const h = gameCanvas.height;
    let leftY = h / 2 - 36;
    let rightY = h / 2 - 36;
    let ballX = w / 2;
    let ballY = h / 2;
    let ballVX = 4;
    let ballVY = 2.3;
    let leftScore = 0;
    let rightScore = 0;

    function resetBall(dir) {
      ballX = w / 2;
      ballY = h / 2;
      ballVX = dir * (3.5 + Math.random() * 1.5);
      ballVY = (Math.random() * 4) - 2;
    }

    function loop() {
      if (activeKeys.has("ArrowUp")) leftY -= 5;
      if (activeKeys.has("ArrowDown")) leftY += 5;
      leftY = Math.max(0, Math.min(h - 72, leftY));

      const rightCenter = rightY + 36;
      if (rightCenter < ballY - 6) rightY += 3.4;
      if (rightCenter > ballY + 6) rightY -= 3.4;
      rightY = Math.max(0, Math.min(h - 72, rightY));

      ballX += ballVX;
      ballY += ballVY;

      if (ballY <= 0 || ballY >= h) {
        ballVY *= -1;
      }

      if (ballX <= 26 && ballY > leftY && ballY < leftY + 72) {
        ballVX = Math.abs(ballVX) + 0.2;
        ballVY += (ballY - (leftY + 36)) * 0.03;
      }

      if (ballX >= w - 26 && ballY > rightY && ballY < rightY + 72) {
        ballVX = -Math.abs(ballVX) - 0.2;
        ballVY += (ballY - (rightY + 36)) * 0.03;
      }

      if (ballX < 0) {
        rightScore += 1;
        resetBall(1);
      }

      if (ballX > w) {
        leftScore += 1;
        resetBall(-1);
      }

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#2b2b2b";
      for (let y = 8; y < h; y += 18) {
        ctx.fillRect(w / 2 - 2, y, 4, 10);
      }

      ctx.fillStyle = "#f0f0f0";
      ctx.fillRect(16, leftY, 10, 72);
      ctx.fillRect(w - 26, rightY, 10, 72);
      ctx.beginPath();
      ctx.arc(ballX, ballY, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "28px Cascadia Mono";
      ctx.fillText(String(leftScore), w / 2 - 52, 40);
      ctx.fillText(String(rightScore), w / 2 + 32, 40);

      if (leftScore >= 7 || rightScore >= 7) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "22px Cascadia Mono";
        const winner = leftScore > rightScore ? "You win" : "CPU wins";
        ctx.fillText(`${winner} - press Close`, w / 2 - 130, h / 2);
      } else {
        raf = requestAnimationFrame(loop);
      }
    }

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  });
}


function startTetrisGame() {
  currentOverlayGame = "tetris";
  openGame("Tetris", "Arrows: move. Up: rotate. Down: soft drop. Press R to restart.", (ctx) => {
    let raf = 0;
    const cols = 10;
    const rows = 20;
    const cell = 16;
    const offsetX = 160;
    const offsetY = 20;
    const board = Array.from({ length: rows }, () => Array(cols).fill(0));
    const shapes = [
      [[1, 1, 1, 1]],
      [[1, 1], [1, 1]],
      [[0, 1, 0], [1, 1, 1]],
      [[1, 0, 0], [1, 1, 1]],
      [[0, 0, 1], [1, 1, 1]],
      [[1, 1, 0], [0, 1, 1]],
      [[0, 1, 1], [1, 1, 0]]
    ];
    let piece = null;
    let dropTimer = 0;
    let last = 0;
    let score = 0;
    let over = false;
    let moveTick = 0;

    function rotate(matrix) {
      return matrix[0].map((_, idx) => matrix.map((row) => row[idx]).reverse());
    }

    function collides(px, py, matrix) {
      for (let y = 0; y < matrix.length; y += 1) {
        for (let x = 0; x < matrix[y].length; x += 1) {
          if (!matrix[y][x]) continue;
          const bx = px + x;
          const by = py + y;
          if (bx < 0 || bx >= cols || by >= rows) return true;
          if (by >= 0 && board[by][bx]) return true;
        }
      }
      return false;
    }

    function spawn() {
      const matrix = shapes[Math.floor(Math.random() * shapes.length)].map((r) => [...r]);
      piece = { x: Math.floor((cols - matrix[0].length) / 2), y: -1, matrix };
      if (collides(piece.x, piece.y, piece.matrix)) {
        over = true;
      }
    }

    function merge() {
      piece.matrix.forEach((row, y) => {
        row.forEach((v, x) => {
          if (!v) return;
          const by = piece.y + y;
          const bx = piece.x + x;
          if (by >= 0) board[by][bx] = 1;
        });
      });
    }

    function clearLines() {
      let cleared = 0;
      for (let y = rows - 1; y >= 0; y -= 1) {
        if (board[y].every((v) => v === 1)) {
          board.splice(y, 1);
          board.unshift(Array(cols).fill(0));
          cleared += 1;
          y += 1;
        }
      }
      score += cleared * 100;
    }

    spawn();

    function update(dt) {
      if (over) return;

      moveTick += dt;
      if (moveTick > 90) {
        if (activeKeys.has("ArrowLeft") && !collides(piece.x - 1, piece.y, piece.matrix)) piece.x -= 1;
        if (activeKeys.has("ArrowRight") && !collides(piece.x + 1, piece.y, piece.matrix)) piece.x += 1;
        if (activeKeys.has("ArrowUp")) {
          const rotated = rotate(piece.matrix);
          if (!collides(piece.x, piece.y, rotated)) piece.matrix = rotated;
          activeKeys.delete("ArrowUp");
        }
        moveTick = 0;
      }

      dropTimer += dt;
      const speed = activeKeys.has("ArrowDown") ? 40 : 320;
      if (dropTimer > speed) {
        if (!collides(piece.x, piece.y + 1, piece.matrix)) {
          piece.y += 1;
        } else {
          merge();
          clearLines();
          spawn();
        }
        dropTimer = 0;
      }
    }

    function draw() {
      ctx.fillStyle = "#060606";
      ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

      ctx.strokeStyle = "#2d2d2d";
      ctx.strokeRect(offsetX - 1, offsetY - 1, cols * cell + 2, rows * cell + 2);

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          if (!board[y][x]) continue;
          ctx.fillStyle = "#61d6d6";
          ctx.fillRect(offsetX + x * cell, offsetY + y * cell, cell - 1, cell - 1);
        }
      }

      piece.matrix.forEach((row, y) => {
        row.forEach((v, x) => {
          if (!v) return;
          const py = piece.y + y;
          if (py < 0) return;
          ctx.fillStyle = "#f9f1a5";
          ctx.fillRect(offsetX + (piece.x + x) * cell, offsetY + py * cell, cell - 1, cell - 1);
        });
      });

      ctx.fillStyle = "#ffffff";
      ctx.font = "20px Cascadia Mono";
      ctx.fillText(`Score: ${score}`, 20, 40);
      if (over) {
        ctx.fillText("Game Over - Close to exit", 20, 80);
      }
    }

    function loop(ts) {
      const dt = ts - last;
      last = ts;
      update(dt);
      draw();
      if (!over) {
        raf = requestAnimationFrame(loop);
      }
    }

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  });
}

function createMaze() {
  const w = mazeState.width;
  const h = mazeState.height;
  mazeState.grid = Array.from({ length: h }, () => Array(w).fill("#"));
  const stack = [[1, 1]];
  mazeState.grid[1][1] = " ";
  const dirs = [[2, 0], [-2, 0], [0, 2], [0, -2]];

  while (stack.length) {
    const [cx, cy] = stack[stack.length - 1];
    const shuffled = dirs.slice().sort(() => Math.random() - 0.5);
    let carved = false;

    for (const [dx, dy] of shuffled) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx <= 0 || ny <= 0 || nx >= w - 1 || ny >= h - 1) continue;
      if (mazeState.grid[ny][nx] === "#") {
        mazeState.grid[cy + dy / 2][cx + dx / 2] = " ";
        mazeState.grid[ny][nx] = " ";
        stack.push([nx, ny]);
        carved = true;
        break;
      }
    }

    if (!carved) stack.pop();
  }

  mazeState.playerX = 1;
  mazeState.playerY = 1;
  mazeState.goalX = w - 2;
  mazeState.goalY = h - 2;
  gameSession.mazeMoves = 0;
  gameSession.mazeStartMs = Date.now();
  gameSession.activeTextGame = "maze";
}

function showMaze() {
  if (!mazeState.grid.length) {
    createMaze();
  }

  for (let y = 0; y < mazeState.height; y += 1) {
    let row = "";
    for (let x = 0; x < mazeState.width; x += 1) {
      if (x === mazeState.playerX && y === mazeState.playerY) {
        row += "P";
      } else if (x === mazeState.goalX && y === mazeState.goalY) {
        row += "G";
      } else {
        row += mazeState.grid[y][x];
      }
    }
    line(row, "info");
  }

  line(`Maze controls: maze move <path> (e.g. maze move wwasd)`, "info");
  line(`Quick input: while maze active, type only w/a/s/d (example: wwaassdd)`, "info");
  line(`Moves: ${gameSession.mazeMoves}`, "ok");
}

function moveMaze(direction) {
  const map = {
    w: [0, -1],
    a: [-1, 0],
    s: [0, 1],
    d: [1, 0],
    up: [0, -1],
    left: [-1, 0],
    down: [0, 1],
    right: [1, 0]
  };
  const delta = map[direction];
  if (!delta) return false;
  const nx = mazeState.playerX + delta[0];
  const ny = mazeState.playerY + delta[1];
  if (mazeState.grid[ny]?.[nx] !== " ") {
    return false;
  }
  mazeState.playerX = nx;
  mazeState.playerY = ny;
  gameSession.mazeMoves += 1;
  return true;
}

function runMazePath(path) {
  const moves = path.toLowerCase().replace(/[^wasd]/g, "");
  if (!moves) return { moved: 0, blocked: true };

  let moved = 0;
  let blocked = false;
  for (const ch of moves) {
    if (moveMaze(ch)) {
      moved += 1;
    } else {
      blocked = true;
      break;
    }
    if (mazeState.playerX === mazeState.goalX && mazeState.playerY === mazeState.goalY) {
      break;
    }
  }

  return { moved, blocked };
}

function mazeSolvedMessage() {
  const sec = Math.max(0, Math.floor((Date.now() - gameSession.mazeStartMs) / 1000));
  line(`Maze complete in ${gameSession.mazeMoves} moves, ${sec}s.`, "ok");
  playSuccess();
  gameSession.activeTextGame = "";
}

function setupMines(width = 9, height = 9, bombs = 10) {
  minesState.width = width;
  minesState.height = height;
  minesState.bombs = Math.max(1, Math.min(width * height - 1, bombs));
  minesState.board = Array.from({ length: height }, () => Array(width).fill(0));
  minesState.visible = Array.from({ length: height }, () => Array(width).fill(false));
  minesState.flagged = Array.from({ length: height }, () => Array(width).fill(false));
  minesState.active = true;
  minesState.gameOver = false;
  gameSession.activeTextGame = "mine";
  gameSession.mineMoves = 0;

  let planted = 0;
  while (planted < minesState.bombs) {
    const x = Math.floor(Math.random() * width);
    const y = Math.floor(Math.random() * height);
    if (minesState.board[y][x] === -1) continue;
    minesState.board[y][x] = -1;
    planted += 1;
  }

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (minesState.board[y][x] === -1) continue;
      let count = 0;
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          if (!dx && !dy) continue;
          const ny = y + dy;
          const nx = x + dx;
          if (minesState.board[ny]?.[nx] === -1) count += 1;
        }
      }
      minesState.board[y][x] = count;
    }
  }
}

function showMines(showAll = false) {
  if (!minesState.active) {
    setupMines();
  }
  line("Mines (x y are 1-based)", "ok");
  const flags = minesState.flagged.flat().filter(Boolean).length;
  line(`Bombs: ${minesState.bombs} | Flags: ${flags} | Moves: ${gameSession.mineMoves}`, "info");
  let header = "   ";
  for (let x = 1; x <= minesState.width; x += 1) {
    header += `${x.toString().padStart(2, " ")} `;
  }
  line(header, "info");

  for (let y = 0; y < minesState.height; y += 1) {
    let row = `${(y + 1).toString().padStart(2, " ")} `;
    for (let x = 0; x < minesState.width; x += 1) {
      const visible = showAll || minesState.visible[y][x];
      let ch = "#";
      if (minesState.flagged[y][x] && !showAll) ch = "F";
      if (visible) {
        if (minesState.board[y][x] === -1) ch = "*";
        else if (minesState.board[y][x] === 0) ch = ".";
        else ch = String(minesState.board[y][x]);
      }
      row += ` ${ch} `;
    }
    line(row, "info");
  }
}

function openMinesCell(x1, y1) {
  const x = x1 - 1;
  const y = y1 - 1;
  if (!minesState.board[y]?.hasOwnProperty(x)) return;
  if (minesState.flagged[y][x]) return;
  if (minesState.board[y][x] === -1) return;

  const stack = [[x, y]];
  let revealed = 0;
  while (stack.length) {
    const [cx, cy] = stack.pop();
    if (cx < 0 || cy < 0 || cx >= minesState.width || cy >= minesState.height) continue;
    if (minesState.visible[cy][cx] || minesState.flagged[cy][cx]) continue;
    minesState.visible[cy][cx] = true;
    revealed += 1;

    if (minesState.board[cy][cx] === 0) {
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          if (!dx && !dy) continue;
          stack.push([cx + dx, cy + dy]);
        }
      }
    }
  }

  if (revealed > 0) {
    gameSession.mineMoves += 1;
    return true;
  }
  return false;
}

function checkMinesWin() {
  for (let y = 0; y < minesState.height; y += 1) {
    for (let x = 0; x < minesState.width; x += 1) {
      if (minesState.board[y][x] !== -1 && !minesState.visible[y][x]) {
        return false;
      }
    }
  }
  return true;
}

function tryQuickMazeInput(cmd) {
  if (gameSession.activeTextGame !== "maze") return false;
  if (!/^[wasd]+$/i.test(cmd)) return false;

  const result = runMazePath(cmd);
  if (result.moved === 0) {
    line("Blocked immediately by a wall.", "warn");
  } else if (result.blocked) {
    line(`Moved ${result.moved} step(s) then hit a wall.`, "warn");
  } else {
    line(`Moved ${result.moved} step(s).`, "ok");
  }

  showMaze();
  if (mazeState.playerX === mazeState.goalX && mazeState.playerY === mazeState.goalY) {
    mazeSolvedMessage();
  }
  return true;
}

function tryQuickMinesInput(trimmed) {
  if (gameSession.activeTextGame !== "mine") return false;
  if (!minesState.active || minesState.gameOver) return false;

  const cmd = trimmed.trim().toLowerCase();
  if (!cmd || cmd === "mine" || cmd === "mines" || cmd === "minesweeper") return false;

  let action = "open";
  let x = null;
  let y = null;

  // Support: "x y", "open x y", "flag x y", and compact "xy" on 9x9 grids.
  const parts = cmd.split(/\s+/).filter(Boolean);
  if (parts.length === 2 && /^\d+$/.test(parts[0]) && /^\d+$/.test(parts[1])) {
    x = Number(parts[0]);
    y = Number(parts[1]);
  } else if (
    parts.length === 2 &&
    /^(open|o|flag|f)$/.test(parts[0]) &&
    /^\d{2}$/.test(parts[1]) &&
    minesState.width <= 9 &&
    minesState.height <= 9
  ) {
    action = /^(flag|f)$/.test(parts[0]) ? "flag" : "open";
    x = Number(parts[1][0]);
    y = Number(parts[1][1]);
  } else if (
    parts.length === 3 &&
    /^(open|o|flag|f)$/.test(parts[0]) &&
    /^\d+$/.test(parts[1]) &&
    /^\d+$/.test(parts[2])
  ) {
    action = /^(flag|f)$/.test(parts[0]) ? "flag" : "open";
    x = Number(parts[1]);
    y = Number(parts[2]);
  } else if (
    parts.length === 1 &&
    /^\d{2}$/.test(parts[0]) &&
    minesState.width <= 9 &&
    minesState.height <= 9
  ) {
    x = Number(parts[0][0]);
    y = Number(parts[0][1]);
  } else {
    return false;
  }

  if (!Number.isInteger(x) || !Number.isInteger(y)) return false;

  const ix = x - 1;
  const iy = y - 1;
  if (!minesState.board[iy]?.hasOwnProperty(ix)) {
    line("Out of range.", "warn");
    showMines();
    return true;
  }

  if (action === "flag") {
    minesState.flagged[iy][ix] = !minesState.flagged[iy][ix];
    showMines();
    return true;
  }

  if (minesState.flagged[iy][ix]) {
    line("Cell is flagged. Unflag first or use: f x y", "warn");
    showMines();
    return true;
  }

  if (minesState.board[iy][ix] === -1) {
    minesState.gameOver = true;
    gameSession.activeTextGame = "";
    line("Boom. You hit a mine.", "err");
    playError();
    showMines(true);
    return true;
  }

  const revealed = openMinesCell(x, y);
  if (!revealed) {
    line("Cell already open.", "info");
  }
  showMines();
  if (checkMinesWin()) {
    line("Mines cleared. You win.", "ok");
    playSuccess();
    gameSession.activeTextGame = "";
  }
  return true;
}

function showFakeTree() {
  line(`${state.cwd}`, "info");
  line("+---Games", "info");
  line("|   +---pong.exe", "info");
  line("|   +---tetris.exe", "info");
  line("+---Memes", "info");
  state.files.forEach((f) => line(`|   +---${f}`, "info"));
}

function showFakeIpConfig() {
  line("Windows IP Configuration", "info");
  line("", "info");
  line("Ethernet adapter FakeNet:", "info");
  line("   IPv4 Address. . . . . . . . . . . : 192.168.0.42", "info");
  line("   Subnet Mask . . . . . . . . . . . : 255.255.255.0", "info");
  line("   Default Gateway . . . . . . . . . : 192.168.0.1", "info");
}

function showFakeSystemInfo() {
  line(`Host Name: ${machineInfo.hostname}`, "info");
  line(`OS Name: Microsoft Windows 11 FakeShell Edition`, "info");
  line(`OS Version: 10.0.26200 N/A Build 26200`, "info");
  line(`System Manufacturer: FakeShell Labs`, "info");
  line(`System Model: Command Beast 9000`, "info");
  line(`Processor(s): 1 Processor(s) Installed.`, "info");
  line(`  [01]: ${machineInfo.cpu}`, "info");
  line(`Total Physical Memory: ${machineInfo.ram}`, "info");
  line(`Graphics: ${machineInfo.gpu}`, "info");
}

function showFakeTasklist() {
  line("Image Name                     PID Session Name        Session#    Mem Usage", "info");
  line("========================= ======== ================ =========== ============", "info");
  line("System Idle Process              0 Services                   0          8 K", "info");
  line("FakeShell.exe                 4024 Console                    1     24,980 K", "info");
  line("RuntimeBroker.exe             1876 Console                    1      8,120 K", "info");
  line("Discord.exe                   5400 Console                    1    188,600 K", "info");
  line("GameOverlay.exe               7736 Console                    1     44,112 K", "info");
}

function getPromptString() {
  return `${state.cwd}>`;
}

function scrollOutputBy(delta) {
  output.scrollTop += delta;
}

function scrollOutputPage(direction) {
  const page = Math.max(120, Math.floor(output.clientHeight * 0.9));
  scrollOutputBy(page * direction);
}

function startDrag(event) {
  if (windowState.maximized || windowState.minimized) return;
  windowState.dragging = true;

  const rect = cmdWindow.getBoundingClientRect();
  windowState.dragOffsetX = event.clientX - rect.left;
  windowState.dragOffsetY = event.clientY - rect.top;
}

function onDrag(event) {
  if (!windowState.dragging) return;

  const x = Math.max(0, Math.min(window.innerWidth - cmdWindow.offsetWidth, event.clientX - windowState.dragOffsetX));
  const y = Math.max(0, Math.min(window.innerHeight - cmdWindow.offsetHeight, event.clientY - windowState.dragOffsetY));

  cmdWindow.style.left = `${x}px`;
  cmdWindow.style.top = `${y}px`;
}

function stopDrag() {
  windowState.dragging = false;
}

function toggleMinimize() {
  windowState.minimized = !windowState.minimized;
  cmdWindow.classList.toggle("minimized", windowState.minimized);
  minBtn.textContent = windowState.minimized ? "▢" : "-";
  taskAppBtn.classList.toggle("active", !windowState.minimized && !cmdWindow.classList.contains("powered-off"));
}

function toggleMaximize() {
  if (!windowState.maximized) {
    windowState.prevTop = cmdWindow.style.top;
    windowState.prevLeft = cmdWindow.style.left;
    windowState.prevWidth = cmdWindow.style.width;
    windowState.prevHeight = cmdWindow.style.height;
    cmdWindow.classList.add("maximized");
    windowState.maximized = true;
    maxBtn.textContent = "❐";
    return;
  }

  cmdWindow.classList.remove("maximized");
  cmdWindow.style.top = windowState.prevTop;
  cmdWindow.style.left = windowState.prevLeft;
  cmdWindow.style.width = windowState.prevWidth;
  cmdWindow.style.height = windowState.prevHeight;
  windowState.maximized = false;
  maxBtn.textContent = "□";
}

function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function beep(freq = 620, duration = 0.06, volume = 0.02, wave = "square") {
  if (!state.soundOn) return;
  ensureAudio();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = wave;
  osc.frequency.value = freq;
  gain.gain.value = volume;

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const now = audioCtx.currentTime;
  osc.start(now);
  osc.stop(now + duration);
}

function getModePath(kind) {
  const normalizedKind = kind.toLowerCase();
  const overridePath = soundOverrides[normalizedKind];
  if (overridePath) {
    return `assets/sounds/${overridePath}`;
  }

  const candidates = soundCandidates[kind]?.[state.mode] || [];
  const picked = candidates.find((name) => !brokenSoundPaths.has(`assets/sounds/${name}`));
  return picked ? `assets/sounds/${picked}` : "";
}

function playSoundFromFile(path) {
  if (!path || !state.soundOn || brokenSoundPaths.has(path)) return false;

  if (!loadedSfx[path]) {
    loadedSfx[path] = new Audio(path);
    loadedSfx[path].preload = "auto";
    loadedSfx[path].addEventListener("error", () => {
      brokenSoundPaths.add(path);
    });
  }

  const sfx = loadedSfx[path];
  if (sfx.error) {
    brokenSoundPaths.add(path);
    return false;
  }

  sfx.currentTime = 0;
  sfx.play().catch(() => {
    brokenSoundPaths.add(path);
  });

  return true;
}

function playLoopSoundFromFile(path) {
  if (!path || !state.soundOn || brokenSoundPaths.has(path)) return null;

  if (!loadedSfx[path]) {
    loadedSfx[path] = new Audio(path);
    loadedSfx[path].preload = "auto";
  }

  const sfx = loadedSfx[path];
  sfx.loop = true;
  sfx.currentTime = 0;
  sfx.play().catch(() => {
    brokenSoundPaths.add(path);
  });

  return sfx;
}

function stopLoopSound(sound) {
  if (!sound) return;
  sound.pause();
  sound.currentTime = 0;
  sound.loop = false;
}

function loadSoundOverrides() {
  try {
    const raw = localStorage.getItem("fakeShellSoundOverrides");
    const parsed = raw ? JSON.parse(raw) : {};
    return typeof parsed === "object" && parsed ? parsed : {};
  } catch {
    return {};
  }
}

function saveSoundOverrides() {
  try {
    localStorage.setItem("fakeShellSoundOverrides", JSON.stringify(soundOverrides));
  } catch {
    // Ignore storage failures.
  }
}

function listSoundOverrides() {
  const entries = Object.entries(soundOverrides);
  if (!entries.length) {
    line("No custom sound overrides set.", "info");
    line("Usage: sound set <enter|error|success|type|modeSwitch> <filename>", "info");
    return;
  }

  line("Custom sound overrides:", "ok");
  entries.forEach(([key, value]) => line(`  ${key} -> ${value}`, "info"));
}

function playEnter() {
  if (playSoundFromFile(getModePath("enter"))) return;

  if (state.mode === "silly") {
    beep(510, 0.05, 0.02, "triangle");
    return;
  }

  if (state.mode === "devmode") {
    beep(360, 0.03, 0.018, "square");
    return;
  }

  beep(420, 0.04, 0.02, "triangle");
}

function playError() {
  if (playSoundFromFile(getModePath("error"))) return;

  if (state.mode === "silly") {
    beep(130, 0.1, 0.03, "sawtooth");
    beep(95, 0.08, 0.02, "triangle");
    return;
  }

  if (state.mode === "devmode") {
    beep(200, 0.04, 0.02, "square");
    beep(150, 0.06, 0.02, "square");
    return;
  }

  beep(180, 0.08, 0.03, "sawtooth");
}

function playSuccess() {
  if (playSoundFromFile(getModePath("success"))) return;

  if (state.mode === "silly") {
    beep(700, 0.04, 0.03, "triangle");
    setTimeout(() => beep(980, 0.08, 0.02, "triangle"), 40);
    return;
  }

  if (state.mode === "devmode") {
    beep(560, 0.03, 0.02, "square");
    setTimeout(() => beep(640, 0.03, 0.02, "square"), 35);
    setTimeout(() => beep(820, 0.04, 0.02, "square"), 70);
    return;
  }

  beep(640, 0.05, 0.025, "square");
  setTimeout(() => beep(860, 0.06, 0.02, "square"), 50);
}

function playModeSwitch() {
  if (playSoundFromFile(getModePath("modeSwitch"))) return;

  // Retro lab-console style chirp sequence.
  beep(420, 0.03, 0.02, "square");
  setTimeout(() => beep(530, 0.03, 0.02, "square"), 35);
  setTimeout(() => beep(710, 0.04, 0.02, "triangle"), 70);
}

function playModeShuffle() {
  if (playSoundFromFile(getModePath("modeShuffle"))) return;
  beep(470, 0.02, 0.015, "square");
}

function playButtonClick() {
  if (playSoundFromFile(getModePath("button"))) return;
  beep(380, 0.02, 0.012, "triangle");
}

function playMessageBoxError() {
  if (playSoundFromFile(getModePath("messageBox"))) return;
  playError();
}

function parseBigIntStrict(raw) {
  if (!/^-?\d+$/.test(raw)) {
    return null;
  }

  try {
    return BigInt(raw);
  } catch {
    return null;
  }
}

function randomBigIntInRange(min, max) {
  const low = min <= max ? min : max;
  const high = min <= max ? max : min;
  const range = high - low + 1n;

  if (range <= 1n) {
    return low;
  }

  const bits = range.toString(2).length;
  const bytesLen = Math.ceil(bits / 8);
  const bytes = new Uint8Array(bytesLen);

  while (true) {
    crypto.getRandomValues(bytes);
    let value = 0n;
    for (const b of bytes) {
      value = (value << 8n) + BigInt(b);
    }

    const maxValue = (1n << BigInt(bytesLen * 8)) - 1n;
    const limit = maxValue - (maxValue % range);

    if (value <= limit) {
      return low + (value % range);
    }
  }
}

function randomFortniteMapCode() {
  const part = () => String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  return `${part()}-${part()}-${part()}`;
}

function randomFakeNitroCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 20; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `FAKE-NITRO-${suffix}`;
}

function generateLocalJoke() {
  const subject = jokeSubjects[Math.floor(Math.random() * jokeSubjects.length)];
  const action = jokeActions[Math.floor(Math.random() * jokeActions.length)];
  const punch = jokePunches[Math.floor(Math.random() * jokePunches.length)];
  return `${subject} ${action}. ${punch}`;
}

function randomInt(min, max) {
  const lo = Math.ceil(Math.min(min, max));
  const hi = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (hi - lo + 1)) + lo;
}

function randomFortune() {
  const fortunes = [
    "Today is a great day to commit before you overthink.",
    "A mysterious bug will disappear when someone watches.",
    "You will rename one variable and feel unstoppable.",
    "Your next random test input will accidentally be perfect.",
    "An old TODO will become a new feature.",
    "Your semicolons are aligned with destiny.",
    "The stack trace will guide you to hidden treasure.",
    "Coffee and patience will compile your future.",
    "A merge conflict will teach you inner peace.",
    "Refactor gently, and the code will thank you."
  ];
  return fortunes[Math.floor(Math.random() * fortunes.length)];
}

function randomEightBall() {
  const answers = [
    "Yes, definitely.",
    "No chance.",
    "Ask again after a reboot.",
    "Reply hazy, check logs later.",
    "It is certain.",
    "Very doubtful.",
    "Signs point to yes.",
    "Not today.",
    "Only if you write tests first.",
    "Absolutely, send it."
  ];
  return answers[Math.floor(Math.random() * answers.length)];
}

function randomAsciiArt(kind) {
  if (kind === "cat") {
    return [
      " /\_/\\",
      "( o.o )",
      " > ^ <"
    ];
  }

  if (kind === "rocket") {
    return [
      "   /\\",
      "  /  \\",
      " |----|",
      " | FA |",
      " | KE |",
      " |____|",
      "  /||\\",
      " /_||_\\"
    ];
  }

  return [
    " _______       _         _____ _          _ _ ",
    "|  ___\\ \\   / /\\     /  ___| |        | | |",
    "| |_   \\ \\ / /  \\    \\ `--.| |__   ___| | |",
    "|  _|   \\ V / /\\ \\    `--. \\ '_ \\ / _ \\ | |",
    "| |      | | ____  \\  /\\__/ / | | |  __/ | |",
    "\\_|      \\_/_/  \\_\\ \\____/|_| |_|\\___|_|_|"
  ];
}

function randomSafePassword(len = 32) {
  const charsets = {
    uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
    lowercase: "abcdefghjkmnopqrstuvwxyz",
    numbers: "23456789",
    symbols: "!@#$%^&*-_=+[]{}<>?|~"
  };
  const allChars = Object.values(charsets).join("");
  
  try {
    const size = Math.max(12, Math.min(128, len));
    const randomBytes = new Uint8Array(size);
    crypto.getRandomValues(randomBytes);
    
    let pwd = "";
    for (let i = 0; i < size; i += 1) {
      pwd += allChars[randomBytes[i] % allChars.length];
    }
    
    // Ensure mix of character types
    const types = [
      charsets.uppercase[Math.floor(Math.random() * charsets.uppercase.length)],
      charsets.lowercase[Math.floor(Math.random() * charsets.lowercase.length)],
      charsets.numbers[Math.floor(Math.random() * charsets.numbers.length)],
      charsets.symbols[Math.floor(Math.random() * charsets.symbols.length)]
    ];
    
    pwd = (pwd + types.join("")).split("").sort(() => 0.5 - Math.random()).slice(0, size).join("");
    return pwd;
  } catch (e) {
    // Fallback for browsers without crypto
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnopqrstuvwxyz23456789!@#$%^&*";
    let out = "";
    const size = Math.max(12, Math.min(128, len));
    for (let i = 0; i < size; i += 1) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }
}

function runFakeInstall(target = "fun-package") {
  const steps = [
    "Resolving vibes",
    "Downloading pixels",
    "Calibrating semicolons",
    "Decompressing memes",
    "Optimizing jokes",
    "Finalizing wizardry"
  ];

  let index = 0;
  const timer = setInterval(() => {
    const pct = Math.min(100, randomInt(12 + index * 10, 32 + index * 12));
    line(`${steps[index]} for ${target}... ${pct}%`, "info");
    if (index >= steps.length - 1) {
      clearInterval(timer);
      line(`${target} installed successfully.`, "ok");
      playSuccess();
      return;
    }
    index += 1;
  }, 180);
}

function playTyping() {
  if (playSoundFromFile(getModePath("type"))) return;

  if (state.mode === "devmode") {
    const f = 240 + Math.floor(Math.random() * 200);
    beep(f, 0.01, 0.006, "square");
    if (Math.random() > 0.8) {
      setTimeout(() => beep(f * 0.75, 0.008, 0.004, "triangle"), 8);
    }
    return;
  }

  beep(260 + Math.floor(Math.random() * 100), 0.01, 0.005, "triangle");
}

function openMessageBox(message, action) {
  pendingAction = action;
  msgText.textContent = message;
  msgOverlay.hidden = false;
  playMessageBoxError();
}

function closeMessageBox() {
  msgOverlay.hidden = true;
  pendingAction = "";
  input.focus();
}

function shutdownWindow() {
  cmdWindow.classList.add("powered-off");
  taskAppBtn.classList.remove("active");
  stopLoopSound(shutdownLoopSound);
  shutdownLoopSound = null;
}

function powerOffPage() {
  stopLoopSound(shutdownLoopSound);
  shutdownLoopSound = null;
  closeMessageBox();
  closeActiveGame();
  closeCoderMode();
  document.body.classList.add("page-powered-off");
  shutdownScreen.hidden = false;

  // Attempt to close tab when browser allows it (usually blocked unless script-opened).
  try {
    window.close();
  } catch {
    // Ignore blocked close.
  }
}

function startShutdownPrompt() {
  stopLoopSound(shutdownLoopSound);
  shutdownLoopSound = playLoopSoundFromFile(getModePath("shutdown"));
  openMessageBox("Shut down Fake.Shell now?", "shutdown-window");
  msgCancel.focus();
}

function startPowerOffPrompt() {
  stopLoopSound(shutdownLoopSound);
  shutdownLoopSound = playLoopSoundFromFile(getModePath("shutdown"));
  openMessageBox("Power off the whole webpage now?", "shutdown-page");
  msgCancel.focus();
}

function restoreWindow() {
  cmdWindow.classList.remove("powered-off");
  cmdWindow.classList.remove("minimized");
  windowState.minimized = false;
  minBtn.textContent = "-";
  taskAppBtn.classList.add("active");
  input.focus();
}

async function getJoke() {
  try {
    const res = await fetch("api/joke.php", { cache: "no-store" });
    if (!res.ok) throw new Error("bad status");
    const data = await res.json();
    if (!data || !data.joke) throw new Error("invalid payload");
    return data.joke;
  } catch {
    const fallbackClassic = [
      "404 sleep not found.",
      "I would explain recursion, but first I need to explain recursion.",
      "There are 10 kinds of people: those who get binary and those who panic.",
      "My code compiles on vibes and stackoverflow posts."
    ];

    if (Math.random() < 0.35) {
      return fallbackClassic[Math.floor(Math.random() * fallbackClassic.length)];
    }

    return generateLocalJoke();
  }
}

function fakeProgress(label = "Working") {
  let pct = 0;
  const timer = setInterval(() => {
    pct += Math.floor(Math.random() * 27);
    if (pct > 100) pct = 100;
    line(`${label}... ${pct}%`, "info");
    beep(280 + pct * 2, 0.02, 0.01, "triangle");

    if (pct >= 100) {
      clearInterval(timer);
      line(`${label} complete.`, "ok");
      playSuccess();
    }
  }, 140);
}

async function runCommand(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return;

  const [base, ...args] = trimmed.split(/\s+/);
  const cmd = base.toLowerCase();

  if (tryQuickMazeInput(cmd)) {
    playEnter();
    return;
  }

  if (tryQuickMinesInput(trimmed)) {
    playEnter();
    return;
  }

  switch (cmd) {
    case "help": {
      showHelp();
      break;
    }
    case "cls":
    case "clear": {
      output.innerHTML = "";
      bootMessage();
      break;
    }
    case "dir": {
      line(` Directory of ${state.cwd}`, "info");
      state.files.forEach((f) => line(`  <FILE>   ${f}`, "info"));
      line(`  ${state.files.length} File(s)`, "ok");
      break;
    }
    case "date": {
      line(new Date().toDateString(), "info");
      break;
    }
    case "time": {
      line(new Date().toLocaleTimeString(), "info");
      break;
    }
    case "echo": {
      line(args.join(" ") || "", "info");
      break;
    }
    case "color": {
      const rawAttr = (args[0] || "").toUpperCase();

      if (!rawAttr) {
        const bgName = CMD_COLORS[state.consoleColors.bg].name;
        const fgName = CMD_COLORS[state.consoleColors.fg].name;
        line(`Current color: ${state.consoleColors.bg}${state.consoleColors.fg} (${bgName}/${fgName})`, "info");
        line("Use COLOR /? for full color table.", "info");
        break;
      }

      if (rawAttr === "/?") {
        showColorHelp();
        break;
      }

      const attr = rawAttr.replace(/^0X/, "");
      let bgCode = state.consoleColors.bg;
      let fgCode = state.consoleColors.fg;

      if (attr.length === 1) {
        fgCode = attr;
      } else if (attr.length === 2) {
        bgCode = attr[0];
        fgCode = attr[1];
      } else {
        line("Invalid color format. Use COLOR XY or COLOR X.", "warn");
        playError();
        break;
      }

      if (!CMD_COLORS[bgCode] || !CMD_COLORS[fgCode]) {
        line("Invalid color value. Use 0-9 or A-F.", "warn");
        playError();
        break;
      }

      if (bgCode === fgCode) {
        line("ERROR: Background and foreground cannot be the same.", "err");
        line("Simulated ERRORLEVEL = 1", "warn");
        playError();
        break;
      }

      state.consoleColors = { bg: bgCode, fg: fgCode };
      applyConsoleColors(bgCode, fgCode);
      line(`Color changed to ${bgCode}${fgCode}.`, "ok");
      break;
    }
    case "matrix": {
      line("01001000 01100001 01101000 01100001", "ok");
      line("The Matrix rejected your credentials.", "warn");
      break;
    }
    case "hack": {
      if (state.mode === "devmode") {
        line("Bootstrapping dev-mode exploit simulator...", "warn");
        fakeProgress("Tracing stack ghosts");
      } else if (state.mode === "silly") {
        line("Launching clown-grade hacking toolkit...", "warn");
        fakeProgress("Stealing cookies from browser jar");
      } else {
        line("Initializing definitely-legal hacking protocol...", "warn");
        fakeProgress(modeSettings[state.mode].progressLabel);
      }
      break;
    }
    case "roast": {
      const roasts = [
        "Your semicolon is doing emotional labor.",
        "Even your bugs need bug fixes.",
        "Your TODO list has TODOs.",
        "You debug by intimidation and I respect it."
      ];
      line(roasts[Math.floor(Math.random() * roasts.length)], "warn");
      break;
    }
    case "joke": {
      line("Consulting ancient developer scrolls...", "info");
      const joke = await getJoke();
      line(joke, "ok");
      break;
    }
    case "jokecount": {
      line(`Local joke combinations available: ${TOTAL_LOCAL_JOKES}`, "ok");
      break;
    }
    case "games": {
      line("Mini games:", "ok");
      line("  guess - guess a number from 1 to 5", "info");
      line("  rps <rock|paper|scissors>", "info");
      line("  pong - canvas arcade pong", "info");
      line("  tetris - falling blocks", "info");
      line("  maze new | maze move <path> | maze show", "info");
      line("  (maze quick input: just type wasd letters)", "info");
      line("  mine new | mine open x y | mine flag x y | mine show", "info");
      line("  (mine quick input: x y, xy, or f x y while active)", "info");
      break;
    }
    case "pong": {
      startPongGame();
      line("Pong started in overlay.", "ok");
      break;
    }
    case "tetris": {
      startTetrisGame();
      line("Tetris started in overlay.", "ok");
      break;
    }
    case "maze": {
      const action = (args[0] || "show").toLowerCase();
      if (action === "new") {
        createMaze();
        line("Generated new maze.", "ok");
        showMaze();
        break;
      }
      if (action === "move") {
        const path = (args[1] || "").toLowerCase();
        if (!path) {
          line("Usage: maze move <path> e.g. maze move wwasd", "warn");
          break;
        }

        const result = runMazePath(path);
        if (result.moved === 0) {
          line("Blocked wall. Use: maze move <path> with w/a/s/d", "warn");
        } else if (result.blocked) {
          line(`Moved ${result.moved} step(s), then blocked by wall.`, "warn");
        } else {
          line(`Moved ${result.moved} step(s).`, "ok");
        }

        showMaze();
        if (mazeState.playerX === mazeState.goalX && mazeState.playerY === mazeState.goalY) {
          mazeSolvedMessage();
        }
        break;
      }
      if (action === "hint") {
        line("Tip: try alternating short bursts like wwddssaa and adjust near walls.", "info");
        line("You can also type raw wasd letters directly while maze is active.", "info");
        break;
      }
      if (action === "show") {
        showMaze();
        break;
      }
      line("Usage: maze new | maze move <path> | maze show | maze hint", "warn");
      break;
    }
    case "mine":
    case "mines":
    case "minesweeper": {
      const action = (args[0] || "show").toLowerCase();
      if (action === "new") {
        const w = Number(args[1] || 9);
        const h = Number(args[2] || 9);
        const b = Number(args[3] || 10);
        setupMines(w, h, b);
        showMines();
        break;
      }
      if (action === "show") {
        showMines();
        break;
      }
      if (action === "flag") {
        const x = Number(args[1]);
        const y = Number(args[2]);
        if (!Number.isInteger(x) || !Number.isInteger(y)) {
          line("Usage: mine flag <x> <y>", "warn");
          break;
        }
        const ix = x - 1;
        const iy = y - 1;
        if (!minesState.flagged[iy]?.hasOwnProperty(ix)) {
          line("Out of range.", "warn");
          break;
        }
        minesState.flagged[iy][ix] = !minesState.flagged[iy][ix];
        showMines();
        break;
      }
      if (action === "open") {
        const x = Number(args[1]);
        const y = Number(args[2]);
        if (!Number.isInteger(x) || !Number.isInteger(y)) {
          line("Usage: mine open <x> <y>", "warn");
          break;
        }
        const ix = x - 1;
        const iy = y - 1;
        if (!minesState.board[iy]?.hasOwnProperty(ix)) {
          line("Out of range.", "warn");
          break;
        }
        if (minesState.board[iy][ix] === -1) {
          minesState.gameOver = true;
          gameSession.activeTextGame = "";
          line("Boom. You hit a mine.", "err");
          playError();
          showMines(true);
          break;
        }
        const revealed = openMinesCell(x, y);
        if (!revealed) {
          line("Cell already open.", "info");
        }
        showMines();
        if (checkMinesWin()) {
          line("Mines cleared. You win.", "ok");
          playSuccess();
          gameSession.activeTextGame = "";
        }
        break;
      }
      line("Usage: mine new [w h bombs] | mine open x y | mine flag x y | mine show", "warn");
      break;
    }
    case "guess": {
      const pick = 1 + Math.floor(Math.random() * 5);
      const userPick = Number(args[0]);
      if (!Number.isInteger(userPick) || userPick < 1 || userPick > 5) {
        line("Usage: guess <1-5>", "warn");
        break;
      }

      if (userPick === pick) {
        line(`You guessed ${userPick}. CPU picked ${pick}. You win!`, "ok");
        playSuccess();
      } else {
        line(`You guessed ${userPick}. CPU picked ${pick}. You lose.`, "warn");
        playError();
      }
      break;
    }
    case "rps": {
      const choices = ["rock", "paper", "scissors"];
      const userChoice = (args[0] || "").toLowerCase();
      if (!choices.includes(userChoice)) {
        line("Usage: rps <rock|paper|scissors>", "warn");
        break;
      }

      const cpuChoice = choices[Math.floor(Math.random() * choices.length)];
      line(`You: ${userChoice} | CPU: ${cpuChoice}`, "info");

      if (userChoice === cpuChoice) {
        line("Draw.", "info");
      } else if (
        (userChoice === "rock" && cpuChoice === "scissors") ||
        (userChoice === "paper" && cpuChoice === "rock") ||
        (userChoice === "scissors" && cpuChoice === "paper")
      ) {
        line("You win.", "ok");
        playSuccess();
      } else {
        line("You lose.", "warn");
        playError();
      }
      break;
    }
    case "whoami": {
      line(state.user, "ok");
      break;
    }
    case "ver": {
      line(machineInfo.os, "info");
      break;
    }
    case "hostname": {
      line(machineInfo.hostname, "info");
      break;
    }
    case "ipconfig": {
      showFakeIpConfig();
      break;
    }
    case "systeminfo": {
      showFakeSystemInfo();
      break;
    }
    case "tasklist": {
      showFakeTasklist();
      break;
    }
    case "tree": {
      showFakeTree();
      break;
    }
    case "coder": {
      const action = (args[0] || "open").toLowerCase();
      if (action === "open") {
        openCoderMode();
        line("Coder mode opened.", "ok");
        break;
      }
      if (action === "new") {
        const name = args.slice(1).join(" ") || "Something.h";
        makeNewCoderFile(name);
        line(`Created ${sanitizeDownloadName(name)} in coder mode.`, "ok");
        break;
      }
      if (action === "close") {
        closeCoderMode();
        line("Coder mode closed.", "info");
        break;
      }
      if (action === "download") {
        downloadCoderFile();
        line(`Downloaded ${sanitizeDownloadName(coderFileName.value)}.`, "ok");
        break;
      }
      line("Usage: coder | coder new <file> | coder download | coder close", "warn");
      break;
    }
    case "mkfile": {
      const name = args.join(" ").trim();
      if (!name) {
        line("Usage: mkfile <filename>", "warn");
        break;
      }
      makeNewCoderFile(name);
      line(`File ${sanitizeDownloadName(name)} ready in coder mode.`, "ok");
      break;
    }
    case "download": {
      if (!coderState.open) {
        line("Open coder mode first: coder", "warn");
        break;
      }
      downloadCoderFile();
      line(`Downloaded ${sanitizeDownloadName(coderFileName.value)}.`, "ok");
      break;
    }
    case "rng": {
      if (!args.length || args[0].toLowerCase() === "infinite" || args[0].toLowerCase() === "inf") {
        const value = randomBigIntInRange(-9007199254740991n, 9007199254740991n);
        line(`RNG => ${value.toString()}`, "ok");
        break;
      }

      if (args.length < 2) {
        line("Usage: rng OR rng <x> <y>", "warn");
        break;
      }

      const a = parseBigIntStrict(args[0]);
      const b = parseBigIntStrict(args[1]);

      if (a === null || b === null) {
        line("rng only accepts integer bounds. Example: rng -999999999 999999999", "warn");
        break;
      }

      const value = randomBigIntInRange(a, b);
      line(`RNG [${a.toString()}, ${b.toString()}] => ${value.toString()}`, "ok");
      break;
    }
    case "mapcode": {
      line(`Random Fortnite-style map code: ${randomFortniteMapCode()}`, "ok");
      break;
    }
    case "dice": {
      const count = Number(args[0] || 1);
      const rolls = Math.max(1, Math.min(10, Number.isInteger(count) ? count : 1));
      const values = [];
      let total = 0;
      for (let i = 0; i < rolls; i += 1) {
        const value = randomInt(1, 6);
        values.push(value);
        total += value;
      }
      line(`Dice rolls (${rolls}): ${values.join(", ")}`, "info");
      line(`Total: ${total}`, "ok");
      break;
    }
    case "coinflip": {
      const result = Math.random() > 0.5 ? "Heads" : "Tails";
      line(`Coin flip => ${result}`, "ok");
      break;
    }
    case "8ball": {
      if (!args.length) {
        line("Usage: 8ball <question>", "warn");
        break;
      }
      line(`8ball says: ${randomEightBall()}`, "ok");
      break;
    }
    case "fortune": {
      line(randomFortune(), "ok");
      break;
    }
    case "ascii": {
      const kind = (args[0] || "logo").toLowerCase();
      const art = randomAsciiArt(kind);
      art.forEach((row) => line(row, "info"));
      break;
    }
    case "fakeinstall": {
      const target = args.join(" ") || "fun-package";
      line(`Starting fake installer for ${target}...`, "warn");
      runFakeInstall(target);
      break;
    }
    case "password": {
      const len = Number(args[0] || 32);
      const pwd = randomSafePassword(Number.isInteger(len) ? len : 32);
      const entropy = Math.round(len * 6.5);
      line(`Generated password: ${pwd}`, "ok");
      line(`Length: ${pwd.length} | Entropy: ~${entropy} bits | Strength: ★★★★★`, "info");
      line("Tip: store it in a real password manager.", "info");
      break;
    }
    case "nitro": {
      line("Parody generator only. This code is not redeemable.", "warn");
      line(`Generated: ${randomFakeNitroCode()}`, "info");
      break;
    }
    case "mode": {
      const nextMode = (args[0] || "").toLowerCase();
      if (!modeSettings[nextMode]) {
        line("Usage: mode normal|silly|devmode", "warn");
        break;
      }

      applyMode(nextMode);
      line(`Mode changed to ${nextMode}.`, "ok");
      playModeSwitch();
      break;
    }
    case "sound": {
      const action = (args[0] || "list").toLowerCase();
      const eventName = (args[1] || "").toLowerCase();

      if (action === "list") {
        listSoundOverrides();
        break;
      }

      if (action === "set") {
        const fileName = args.slice(2).join(" ").trim();
        if (!validEvents.has(eventName) || !fileName) {
          line("Usage: sound set <enter|error|success|type|modeSwitch> <filename>", "warn");
          break;
        }

        soundOverrides[eventName] = fileName;
        saveSoundOverrides();
        line(`Sound override set: ${eventName} -> ${fileName}`, "ok");
        break;
      }

      if (action === "clear") {
        if (!validEvents.has(eventName)) {
          line("Usage: sound clear <enter|error|success|type|modeSwitch>", "warn");
          break;
        }

        delete soundOverrides[eventName];
        saveSoundOverrides();
        line(`Sound override cleared for ${eventName}.`, "ok");
        break;
      }

      line("Usage: sound set|clear|list", "warn");
      break;
    }
    case "ping": {
      const target = args[0] || "localhost";
      line(`Pinging ${target} with 32 bytes of data:`, "info");
      for (let i = 0; i < 4; i += 1) {
        const ms = 6 + Math.floor(Math.random() * 32);
        line(`Reply from ${target}: bytes=32 time=${ms}ms TTL=64`, "ok");
      }
      break;
    }
    case "exit": {
      startShutdownPrompt();
      break;
    }
    default: {
      line(`'${cmd}' is not recognized as an internal or external command.`, "err");
      playError();
      return;
    }
  }

  playEnter();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const value = input.value;
  line(`${getPromptString()} ${value}`, "input");

  if (value.trim()) {
    state.history.unshift(value);
  }
  state.historyIndex = -1;

  input.value = "";
  await runCommand(value);
});

input.addEventListener("keydown", (event) => {
  if (event.key === "PageUp") {
    event.preventDefault();
    scrollOutputPage(-1);
    return;
  }

  if (event.key === "PageDown") {
    event.preventDefault();
    scrollOutputPage(1);
    return;
  }

  if (event.ctrlKey && event.key === "Home") {
    event.preventDefault();
    output.scrollTop = 0;
    return;
  }

  if (event.ctrlKey && event.key === "End") {
    event.preventDefault();
    output.scrollTop = output.scrollHeight;
    return;
  }

  if (event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey) {
    playTyping();
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    const nextIndex = state.historyIndex + 1;
    if (nextIndex < state.history.length) {
      state.historyIndex = nextIndex;
      input.value = state.history[nextIndex];
    }
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    const nextIndex = state.historyIndex - 1;
    if (nextIndex >= 0) {
      state.historyIndex = nextIndex;
      input.value = state.history[nextIndex];
    } else {
      state.historyIndex = -1;
      input.value = "";
    }
  }
});

soundToggle.addEventListener("click", () => {
  playButtonClick();
  state.soundOn = !state.soundOn;
  soundToggle.textContent = `Sound: ${state.soundOn ? "ON" : "OFF"}`;
  if (state.soundOn) {
    playSuccess();
  }
});

modeSelect.addEventListener("change", () => {
  applyMode(modeSelect.value);
  line(`Mode changed to ${state.mode} from selector.`, "ok");
  playModeSwitch();
});

modeSelect.addEventListener("wheel", (event) => {
  event.preventDefault();
  const options = Array.from(modeSelect.options);
  const dir = Math.sign(event.deltaY) || 1;
  let nextIndex = modeSelect.selectedIndex + dir;

  if (nextIndex < 0) nextIndex = options.length - 1;
  if (nextIndex >= options.length) nextIndex = 0;

  modeSelect.selectedIndex = nextIndex;
  playModeShuffle();
});

windowBar.addEventListener("mousedown", (event) => {
  if (event.target.closest("button")) return;
  startDrag(event);
});

document.addEventListener("mousemove", onDrag);
document.addEventListener("mouseup", stopDrag);

windowBar.addEventListener("dblclick", () => {
  if (windowState.minimized) return;
  toggleMaximize();
});

minBtn.addEventListener("click", () => {
  playButtonClick();
  toggleMinimize();
});

maxBtn.addEventListener("click", () => {
  playButtonClick();
  if (windowState.minimized) {
    toggleMinimize();
  }
  toggleMaximize();
});

closeBtn.addEventListener("click", () => {
  playButtonClick();
  startShutdownPrompt();
});

msgCancel.addEventListener("click", () => {
  playButtonClick();
  stopLoopSound(shutdownLoopSound);
  shutdownLoopSound = null;
  closeMessageBox();
});

msgOk.addEventListener("click", () => {
  playButtonClick();
  if (pendingAction === "shutdown-window") {
    closeMessageBox();
    shutdownWindow();
    return;
  }

  if (pendingAction === "shutdown-page") {
    powerOffPage();
    return;
  }

  closeMessageBox();
});

msgOverlay.addEventListener("click", (event) => {
  if (event.target !== msgOverlay) return;
  stopLoopSound(shutdownLoopSound);
  shutdownLoopSound = null;
  closeMessageBox();
});

taskPowerBtn.addEventListener("click", () => {
  playButtonClick();
  startPowerOffPrompt();
});

taskAppBtn.addEventListener("click", () => {
  playButtonClick();
  if (cmdWindow.classList.contains("powered-off")) {
    restoreWindow();
    return;
  }

  if (windowState.maximized) {
    toggleMaximize();
  }

  toggleMinimize();
});

gameCloseBtn.addEventListener("click", () => {
  playButtonClick();
  closeActiveGame();
});

gameOverlay.addEventListener("click", (event) => {
  if (event.target === gameOverlay) {
    closeActiveGame();
  }
});

coderNewBtn.addEventListener("click", () => {
  playButtonClick();
  makeNewCoderFile(coderFileName.value || "Something.h");
});

coderDownloadBtn.addEventListener("click", () => {
  playButtonClick();
  downloadCoderFile();
});

coderCloseBtn.addEventListener("click", () => {
  playButtonClick();
  closeCoderMode();
});

coderOverlay.addEventListener("click", (event) => {
  if (event.target === coderOverlay) {
    closeCoderMode();
  }
});

coderTextarea.addEventListener("input", () => {
  coderState.dirty = true;
  setCoderStatus("Unsaved changes. Press Ctrl+S to download.");
  updateCoderHighlight();
});

coderTextarea.addEventListener("scroll", () => {
  coderHighlight.scrollTop = coderTextarea.scrollTop;
  coderHighlight.scrollLeft = coderTextarea.scrollLeft;
});

coderFileName.addEventListener("change", () => {
  coderFileName.value = sanitizeDownloadName(coderFileName.value);
  updateCoderHighlight();
});

document.addEventListener("click", () => {
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
});

document.addEventListener("keydown", (event) => {
  if (msgOverlay.hidden) return;

  if (event.key === "Escape") {
    event.preventDefault();
    stopLoopSound(shutdownLoopSound);
    shutdownLoopSound = null;
    closeMessageBox();
    return;
  }

  if (event.key === "Enter") {
    event.preventDefault();
    msgOk.click();
  }
});

document.addEventListener("keydown", (event) => {
  if (coderOverlay.hidden) return;

  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
    event.preventDefault();
    downloadCoderFile();
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeCoderMode();
  }
});

document.addEventListener("keydown", (event) => {
  if (gameOverlay.hidden) return;
  activeKeys.add(event.key);

  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "Spacebar"].includes(event.key)) {
    event.preventDefault();
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeActiveGame();
  }

  if (event.key.toLowerCase() === "r") {
    event.preventDefault();
    restartOverlayGame();
  }
});

document.addEventListener("keyup", (event) => {
  activeKeys.delete(event.key);
});

cmdWindow.addEventListener("wheel", (event) => {
  if (msgOverlay.hidden === false || gameOverlay.hidden === false || coderOverlay.hidden === false) return;
  event.preventDefault();
  scrollOutputBy(event.deltaY);
}, { passive: false });

bootMessage();
applyMode("normal");
taskAppBtn.classList.add("active");
input.focus();
