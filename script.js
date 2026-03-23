// =============================================
// GLYTCHX — GAME DATABASE
// To add a game: copy one object, fill details,
// add to the GAMES array below. That's it!
// =============================================

const GAMES = [

  // ===== ARCADE =====
  { id:"slope", title:"Slope", category:"arcade", plays:"4.2M", emoji:"🎳", color:"#00f5ff", desc:"Speed down an endless slope, dodging obstacles at breakneck speed.", url:"https://slope-game.github.io/" },
  { id:"run3", title:"Run 3", category:"arcade", plays:"3.8M", emoji:"🏃", color:"#bf00ff", desc:"Run, skate, and jump through tunnels in space. Endless runner with mind-bending gravity.", url:"https://run3.io/" },
  { id:"tunnelrush", title:"Tunnel Rush", category:"arcade", plays:"2.2M", emoji:"🌀", color:"#00ff88", desc:"Race through a psychedelic tunnel at insane speeds. Dodge or face the void.", url:"https://tunnelrush.io/" },
  { id:"chromedino", title:"Chrome Dino", category:"arcade", plays:"10M+", emoji:"🦕", color:"#ffffff", desc:"The classic offline Chrome dinosaur game — jump over cacti, dodge pterodactyls.", url:"https://chromedino.com/" },
  { id:"geometrydash", title:"Geometry Dash", category:"arcade", plays:"3.5M", emoji:"🔷", color:"#4400ff", desc:"Jump and fly through danger in this rhythm-based action platformer.", url:"https://geometrydashgame.org/" },
  { id:"cubefield", title:"Cubefield", category:"arcade", plays:"1.2M", emoji:"🟦", color:"#00ccff", desc:"Dodge an endless field of cubes hurtling toward you. Simple but brutally addictive.", url:"https://www.cubefield.org.uk/" },
  { id:"pacman", title:"Pac-Man", category:"arcade", plays:"8M+", emoji:"🟡", color:"#ffee00", desc:"The legendary maze game. Eat dots, dodge ghosts, become a legend.", url:"https://freepacman.org/" },
  { id:"tetris", title:"Tetris", category:"arcade", plays:"9M+", emoji:"🧱", color:"#ff6600", desc:"Stack falling blocks and clear lines in the most iconic puzzle game ever made.", url:"https://tetris.com/play-tetris" },
  { id:"snakegame", title:"Snake", category:"arcade", plays:"5.5M", emoji:"🐍", color:"#aaff00", desc:"Grow your snake by eating food. Don't hit the walls — or yourself!", url:"https://playsnake.org/" },
  { id:"asteroids", title:"Asteroids", category:"arcade", plays:"900K", emoji:"🪨", color:"#aaaaff", desc:"Classic space shooter. Blast asteroids and survive as long as you can.", url:"https://www.free80sarcade.com/asteroids.php" },
  { id:"frogger", title:"Frogger", category:"arcade", plays:"1.1M", emoji:"🐸", color:"#44ff44", desc:"Help your frog cross the road and river without getting squished.", url:"https://www.retrogames.cc/arcade-games/frogger.html" },

  // ===== ACTION =====
  { id:"1v1lol", title:"1v1 LOL", category:"action", plays:"5.1M", emoji:"🔫", color:"#ff006e", desc:"Build, shoot, outplay. Fast-paced 1v1 battle arena game.", url:"https://1v1.lol/" },
  { id:"minecraftclassic", title:"Minecraft Classic", category:"action", plays:"6.3M", emoji:"⛏️", color:"#7bc67e", desc:"The original Minecraft in your browser. Build anything. No downloads.", url:"https://classic.minecraft.net/" },
  { id:"happywheels", title:"Happy Wheels", category:"action", plays:"4.8M", emoji:"🤕", color:"#cc0000", desc:"Ragdoll physics chaos. Race through deadly obstacle courses.", url:"https://totaljerkface.com/happy_wheels.tjf" },
  { id:"btd5", title:"Bloons TD 5", category:"action", plays:"2.3M", emoji:"🎈", color:"#ff4488", desc:"Pop bloons before they reach the end! The ultimate tower defense game.", url:"https://ninjakiwi.com/Games/Tower-Defense/Play/Bloons-Tower-Defense-5.html" },
  { id:"shellshock", title:"ShellShock Live", category:"action", plays:"1.4M", emoji:"💥", color:"#ff8800", desc:"Control a tank and destroy your enemies with creative weapons.", url:"https://shellshocklive.com/" },
  { id:"boxhead", title:"Boxhead", category:"action", plays:"1.1M", emoji:"📦", color:"#ff2200", desc:"Survive waves of zombies with an ever-growing arsenal. Go as long as you can.", url:"https://www.boxheadgame.net/" },
  { id:"motherload", title:"Motherload", category:"action", plays:"780K", emoji:"⛏️", color:"#aa6600", desc:"Dig deep underground, collect ore, upgrade your ship, and uncover secrets.", url:"https://www.mofunzone.com/online_games/motherload.shtml" },

  // ===== PUZZLE =====
  { id:"2048", title:"2048", category:"puzzle", plays:"8.1M", emoji:"🔢", color:"#ffcc00", desc:"Slide tiles and combine them to reach the legendary 2048.", url:"https://play2048.co/" },
  { id:"minesweeper", title:"Minesweeper", category:"puzzle", plays:"2.6M", emoji:"💣", color:"#ff4444", desc:"The timeless logic puzzle. Uncover tiles, find all the mines.", url:"https://minesweeper.online/" },
  { id:"sudoku", title:"Sudoku", category:"puzzle", plays:"1.9M", emoji:"🔣", color:"#44aaff", desc:"The world's most popular number puzzle. Multiple difficulty levels.", url:"https://sudoku.com/" },
  { id:"wordle", title:"Wordle", category:"puzzle", plays:"12M+", emoji:"📝", color:"#6aaa64", desc:"Guess the 5-letter word in 6 tries. The game that broke the internet.", url:"https://www.nytimes.com/games/wordle/index.html" },
  { id:"papasfreezeria", title:"Papa's Freezeria", category:"puzzle", plays:"1.4M", emoji:"🍦", color:"#ff88cc", desc:"Serve ice cream sundaes to customers in this time-management classic.", url:"https://www.coolmathgames.com/0-papas-freezeria" },
  { id:"lightbot", title:"Lightbot", category:"puzzle", plays:"850K", emoji:"🤖", color:"#00ddff", desc:"Program a robot to light up tiles. Intro to coding disguised as a puzzle game.", url:"https://lightbot.com/flash.html" },
  { id:"bloxorz", title:"Bloxorz", category:"puzzle", plays:"1.3M", emoji:"🟫", color:"#cc8800", desc:"Roll a block across platforms and get it to fall into the hole. Deceptively hard.", url:"https://www.coolmathgames.com/0-bloxorz" },
  { id:"fireboy", title:"Fireboy & Watergirl", category:"puzzle", plays:"3.2M", emoji:"🔥", color:"#ff6600", desc:"Guide two characters through elemental temples. Classic co-op puzzle platformer.", url:"https://www.coolmathgames.com/0-fireboy-and-watergirl-in-the-forest-temple" },
  { id:"cut", title:"Cut the Rope", category:"puzzle", plays:"2.7M", emoji:"🍬", color:"#ff3399", desc:"Feed candy to Om Nom by cutting ropes. Physics-based puzzle perfection.", url:"https://www.cuttherope.net/" },
  { id:"chess", title:"Chess", category:"puzzle", plays:"4.1M", emoji:"♟️", color:"#cccccc", desc:"Play chess against an AI or a friend. The ultimate strategy game.", url:"https://www.chess.com/play/computer" },

  // ===== RACING =====
  { id:"moto", title:"Moto X3M", category:"racing", plays:"2.1M", emoji:"🏍️", color:"#ff3300", desc:"Race your motorcycle through insane obstacle tracks.", url:"https://www.motox3m.com/" },
  { id:"racinggame", title:"Road Fury", category:"racing", plays:"980K", emoji:"🚗", color:"#ffdd00", desc:"Destroy enemies on the highway in this top-down road combat racer.", url:"https://www.crazygames.com/game/road-fury" },
  { id:"trackmania", title:"TrackMania", category:"racing", plays:"1.6M", emoji:"🏁", color:"#ffffff", desc:"Insane stunt racing tracks. Launch your car into space, land perfectly.", url:"https://www.trackmaniaforever.com/" },
  { id:"hillclimb", title:"Hill Climb Racing", category:"racing", plays:"3.3M", emoji:"🚙", color:"#ffaa00", desc:"Drive uphill without flipping over. Physics-based driving fun.", url:"https://www.hillclimbracing.com/" },
  { id:"drifthunters", title:"Drift Hunters", category:"racing", plays:"1.9M", emoji:"💨", color:"#00aaff", desc:"Master the art of drifting in fully customizable cars on epic tracks.", url:"https://drifthunters.io/" },

  // ===== SPORTS =====
  { id:"retrobowl", title:"Retro Bowl", category:"sports", plays:"2.9M", emoji:"🏈", color:"#ff9500", desc:"Manage and play your own American football team. Score touchdowns!", url:"https://retrobowl.me/" },
  { id:"basketballstars", title:"Basketball Stars", category:"sports", plays:"1.7M", emoji:"🏀", color:"#ff5500", desc:"Dribble, shoot, and dunk your way to basketball glory.", url:"https://www.basketballstars.io/" },
  { id:"headsoccer", title:"Head Soccer", category:"sports", plays:"1.5M", emoji:"⚽", color:"#44dd44", desc:"Crazy soccer with giant heads. Unlock characters, unlock abilities, win it all.", url:"https://www.headsoccer.io/" },
  { id:"pingpong", title:"Ping Pong", category:"sports", plays:"1.1M", emoji:"🏓", color:"#ffffff", desc:"Classic table tennis in your browser. Fast reflexes required.", url:"https://www.pingpong.io/" },
  { id:"baseballpro", title:"Baseball Pro", category:"sports", plays:"760K", emoji:"⚾", color:"#ffeeaa", desc:"Step up to the plate and smash home runs. Simple, satisfying baseball.", url:"https://www.crazygames.com/game/baseball-pro" },
  { id:"minigolf", title:"Mini Golf", category:"sports", plays:"1.3M", emoji:"⛳", color:"#44ff88", desc:"Sink holes-in-one across creative mini golf courses.", url:"https://minigolf.io/" },

  // ===== .IO / MULTIPLAYER =====
  { id:"agario", title:"Agar.io", category:"multiplayer", plays:"7.7M", emoji:"🔵", color:"#00ccff", desc:"Eat smaller cells, grow bigger, avoid being eaten. Classic multiplayer chaos.", url:"https://agar.io/" },
  { id:"slitherio", title:"Slither.io", category:"multiplayer", plays:"5.5M", emoji:"🐍", color:"#aaff00", desc:"Grow your snake by eating pellets and outsmarting players worldwide.", url:"https://slither.io/" },
  { id:"eagleio", title:"Krunker.io", category:"multiplayer", plays:"3.3M", emoji:"🎯", color:"#ff6600", desc:"Browser-based first-person shooter. No downloads, just pure action.", url:"https://krunker.io/" },
  { id:"diep", title:"Diep.io", category:"multiplayer", plays:"2.1M", emoji:"🔴", color:"#ff3300", desc:"Control a tank, destroy shapes, upgrade stats, dominate the leaderboard.", url:"https://diep.io/" },
  { id:"mope", title:"Mope.io", category:"multiplayer", plays:"1.8M", emoji:"🐾", color:"#88cc44", desc:"Start as a small animal, eat food, evolve into the apex predator.", url:"https://mope.io/" },
  { id:"paper", title:"Paper.io 2", category:"multiplayer", plays:"2.4M", emoji:"📄", color:"#ffcc00", desc:"Claim territory on a massive map. Don't let others cut your trail.", url:"https://paper-io.com/" },
  { id:"zombsroyale", title:"Zombs Royale", category:"multiplayer", plays:"2.9M", emoji:"🔫", color:"#ff4400", desc:"100-player 2D battle royale. Drop in, loot up, be the last one standing.", url:"https://zombsroyale.io/" },
  { id:"lordz", title:"Lordz.io", category:"multiplayer", plays:"1.1M", emoji:"⚔️", color:"#cc8800", desc:"Build an army, conquer territory, and defeat rival lords.", url:"https://lordz.io/" },

  // ===== CLICKER =====
  { id:"cookieclicker", title:"Cookie Clicker", category:"clicker", plays:"15M+", emoji:"🍪", color:"#cc8833", desc:"Click cookies, build an empire. The original idle clicker that started it all.", url:"https://orteil.dashnet.org/cookieclicker/" },
  { id:"adventurecapitalist", title:"AdVenture Capitalist", category:"clicker", plays:"3.1M", emoji:"💰", color:"#ffcc00", desc:"Start with a lemon stand, build a business empire. Idle clicker at its finest.", url:"https://www.kongregate.com/games/HyperHippoGames/adventure-capitalist" },
  { id:"clickerheroes", title:"Clicker Heroes", category:"clicker", plays:"2.2M", emoji:"⚔️", color:"#ff8800", desc:"Click to defeat monsters, hire heroes, and ascend to greater power.", url:"https://www.clickerheroes.com/" },
  { id:"idleminer", title:"Idle Miner", category:"clicker", plays:"1.3M", emoji:"⛏️", color:"#aaaaaa", desc:"Hire workers, automate your mine, and rake in gold while you idle.", url:"https://www.crazygames.com/game/idle-miner" },
  { id:"antimatter", title:"Antimatter Dimensions", category:"clicker", plays:"890K", emoji:"⚛️", color:"#8844ff", desc:"A deep incremental game about dimensions, infinity, and beyond.", url:"https://ivark.github.io/" },

  // ===== ADVENTURE =====
  { id:"fireboy2", title:"Fireboy & Watergirl 2", category:"adventure", plays:"2.8M", emoji:"💧", color:"#0088ff", desc:"Navigate the light temple with fire and water powers. Tricky co-op puzzles.", url:"https://www.coolmathgames.com/0-fireboy-and-watergirl-2" },
  { id:"dungeonquest", title:"Dungeon Quest", category:"adventure", plays:"1.1M", emoji:"🗡️", color:"#882200", desc:"Fight through dungeons, collect loot, defeat bosses.", url:"https://www.crazygames.com/game/dungeon-quest" },
  { id:"doodlejump", title:"Doodle Jump", category:"adventure", plays:"3.4M", emoji:"🟢", color:"#88ee44", desc:"Jump higher and higher on platforms, avoid monsters, reach the top.", url:"https://doodlejump.io/" },
  { id:"ageofwar", title:"Age of War", category:"adventure", plays:"2.1M", emoji:"🏰", color:"#884400", desc:"Evolve your civilization and destroy the enemy base. Epic strategy action.", url:"https://www.minijuegos.com/juego/age-of-war" },
  { id:"renegaderacing", title:"Learn to Fly", category:"adventure", plays:"1.4M", emoji:"🐧", color:"#88ccff", desc:"Help a penguin learn to fly using ramps, gliders, and rockets. Silly fun.", url:"https://www.coolmathgames.com/0-learn-to-fly" },
  { id:"hanger", title:"Hanger", category:"adventure", plays:"980K", emoji:"🕷️", color:"#cc4400", desc:"Swing through levels on a rope without losing your limbs. Brutally satisfying.", url:"https://www.coolmathgames.com/0-hanger" },

  // ===== CARD =====
  { id:"solitaire", title:"Solitaire", category:"card", plays:"6.2M", emoji:"🃏", color:"#ee4444", desc:"The classic card game. Stack, sort, and win. Endlessly relaxing.", url:"https://www.solitaire.org/" },
  { id:"hearthstone", title:"Hearthstone", category:"card", plays:"2.8M", emoji:"🔥", color:"#ffaa00", desc:"Collect cards, build decks, and duel opponents in this iconic card game.", url:"https://hearthstone.blizzard.com/" },
  { id:"explodingkittens", title:"Exploding Kittens", category:"card", plays:"1.2M", emoji:"💣", color:"#ff6699", desc:"Draw cards and avoid the exploding kitten. Hilarious, chaotic card game.", url:"https://www.explodingkittens.com/pages/play-online" },
  { id:"spades", title:"Spades", category:"card", plays:"1.5M", emoji:"♠️", color:"#222266", desc:"Bid, trick, win. The beloved partnership card game, now online.", url:"https://www.247spades.com/" },
  { id:"blackjack", title:"Blackjack", category:"card", plays:"3.1M", emoji:"🎴", color:"#00aa44", desc:"Beat the dealer to 21 without going bust. The casino classic.", url:"https://www.blackjackinfo.com/blackjack-basic-strategy-engine/" },

];

// =============================================
// ENGINE — no need to edit below this line
// =============================================
let currentCat = 'all';
let currentSearch = '';

function renderGames() {
  const grid = document.getElementById('gamesGrid');
  const noResults = document.getElementById('noResults');
  const title = document.getElementById('sectionTitle');
  if (!grid) return;

  const filtered = GAMES.filter(g => {
    const matchCat = currentCat === 'all' || g.category === currentCat;
    const matchSearch = g.title.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  if (title) {
    const labels = {
      all:'⚡ All Games', action:'⚔️ Action', arcade:'🕹️ Arcade',
      puzzle:'🧩 Puzzle', racing:'🏎️ Racing', sports:'🏀 Sports',
      multiplayer:'👥 .io Games', clicker:'👆 Clicker',
      adventure:'🗺️ Adventure', card:'🃏 Card Games'
    };
    title.textContent = currentSearch
      ? `🔍 Results for "${currentSearch}"`
      : (labels[currentCat] || '⚡ All Games');
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  grid.innerHTML = filtered.map(g => `
    <a class="game-card" href="${g.url || 'games/' + g.id + '.html'}">
      <div class="game-thumb" style="background:linear-gradient(135deg,${g.color}18,${g.color}38);">
        ${g.thumb
          ? `<img src="${g.thumb}" alt="${g.title}" style="width:100%;height:100%;object-fit:cover;position:absolute;top:0;left:0;" onerror="this.style.display='none'">`
          : `<span style="font-size:2.8rem">${g.emoji || '🎮'}</span>`
        }
      </div>
      <div class="game-info">
        <div class="game-title">${g.title}</div>
        <div class="game-meta">
          <span class="game-category">${g.category}</span>
          <span class="game-plays">▶ ${g.plays}</span>
        </div>
      </div>
    </a>
  `).join('');
}

function filterCat(cat, btn) {
  currentCat = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderGames();
}

function filterGames() {
  currentSearch = document.getElementById('searchInput')?.value || '';
  renderGames();
}

function toggleMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', renderGames);

// ===== GAMEDISTRIBUTION GAMES (Real thumbnails + guaranteed working) =====
// thumb: uses GD image CDN automatically
const GD_GAMES = [
  {
    id: "ageofzombies",
    title: "Age of Zombies",
    category: "action",
    plays: "1.2M",
    color: "#ff2200",
    desc: "Blast through waves of zombies across multiple time periods. Action-packed shooter fun!",
    gdId: "d82128fba97f4bac9afa5ae9e73ab362",
    width: 800, height: 600
  },
  {
    id: "tsunamibrainrots",
    title: "Tsunami Brainrots Online",
    category: "action",
    plays: "800K",
    color: "#00aaff",
    desc: "Survive the tsunami brainrot chaos in this wild online multiplayer game.",
    gdId: "305d2a5605784aaf8587ffefc765e5cf",
    width: 1280, height: 720
  },
  {
    id: "vortexball",
    title: "Vortex Ball",
    category: "arcade",
    plays: "600K",
    color: "#aa00ff",
    desc: "Guide a ball through a spinning vortex of obstacles. Simple controls, addictive gameplay.",
    gdId: "22c23c982349439294e9a3d0d55b7a76",
    width: 900, height: 600
  },
  {
    id: "mafiasniper",
    title: "Mafia Sniper",
    category: "action",
    plays: "1.5M",
    color: "#333333",
    desc: "Take out mafia targets with precision in this intense crime shooting game.",
    gdId: "5083a63adc7248d8b04dd72cde2eb78c",
    width: 1280, height: 720
  },
  {
    id: "soccerduel",
    title: "Soccer Duel",
    category: "sports",
    plays: "900K",
    color: "#44dd44",
    desc: "Face off in intense 1v1 soccer duels. Score more goals than your opponent to win!",
    gdId: "3c96c6a76dc94cedbe3d4bc519e0a7ce",
    width: 1600, height: 800
  }
];

// Merge GD games into main GAMES array with thumbnail support
GD_GAMES.forEach(g => {
  GAMES.unshift({
    ...g,
    thumb: `https://img.gamedistribution.com/${g.gdId}-512x512.jpg`,
    url: `games/${g.id}.html`
  });
});