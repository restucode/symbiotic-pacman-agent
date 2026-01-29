const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');
const nameInput = document.getElementById('playerName');
const powerIndicator = document.getElementById('powerUpIndicator');
const charSelect = document.getElementById('charSelect');
const fileInput = document.getElementById('customImgInput');
const fileStatus = document.getElementById('fileStatus');

const COLOR_BASE = '#c0fd5c';
const COLOR_BLUE_GHOST = '#33FFFF';

const maps = [
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,3,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,3,1],
        [1,0,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,0,1,0,1,1,4,1,1,0,1,0,1,1,0,1],
        [1,0,0,0,0,1,0,0,9,9,9,0,0,1,0,0,0,0,1],
        [1,1,1,1,0,1,1,1,9,9,9,1,1,1,0,1,1,1,1],
        [1,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,1],
        [1,0,1,1,0,1,0,1,1,0,1,1,0,1,0,1,1,0,1],
        [1,3,0,0,0,0,0,5,0,0,0,0,0,0,0,0,0,3,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ],
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,3,0,0,1,0,0,0,0,0,0,0,1,0,0,3,1],
        [1,0,1,0,1,0,1,1,4,1,1,0,1,0,1,0,1],
        [1,0,1,0,0,0,1,9,9,9,1,0,0,0,1,0,1],
        [1,0,1,1,1,0,1,9,9,9,1,0,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,0,1,1,0,1,0,1,0,1,1,0,1,1,1],
        [1,0,0,0,0,0,0,0,5,0,0,0,0,0,0,0,1],
        [1,3,0,0,0,0,0,0,0,0,0,0,0,0,0,3,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ],
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,3,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,3,1],
        [1,0,1,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1],
        [1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],
        [1,0,1,0,1,1,0,1,1,1,4,1,1,1,0,1,1,0,1,0,1],
        [1,0,0,0,1,0,0,1,9,9,9,9,9,1,0,0,1,0,0,0,1],
        [1,1,1,0,1,0,0,1,9,9,9,9,9,1,0,0,1,0,1,1,1],
        [1,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,0,0,0,0,5,0,0,0,0,1,1,1,1,0,1],
        [1,3,0,0,0,0,0,1,1,0,1,0,1,1,0,0,0,0,0,3,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ],
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,0,1,0,1,1,1,1,0,1],
        [1,0,1,3,0,1,0,4,0,1,0,3,1,0,1],
        [1,0,1,0,9,9,9,9,9,9,9,0,1,0,1],
        [1,0,1,0,1,1,1,1,1,1,1,0,1,0,1],
        [1,0,0,0,0,0,0,5,0,0,0,0,0,0,1],
        [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1],
        [1,0,0,0,1,0,0,0,0,0,1,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ],
    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,3,0,0,0,0,0,0,4,0,0,0,0,0,0,3,1],
        [1,0,1,1,1,1,0,1,9,1,0,1,1,1,1,0,1],
        [1,0,1,0,0,0,0,1,9,1,0,0,0,0,1,0,1],
        [1,0,1,0,1,0,0,0,0,0,0,0,1,0,1,0,1],
        [1,0,1,0,1,1,1,0,1,0,1,1,1,0,1,0,1],
        [1,0,0,0,0,0,0,0,5,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,1,0,1,0,1,1,1,1,1,0,1],
        [1,3,0,0,0,0,0,0,0,0,0,0,0,0,0,3,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ]
];

let gameState = {
    running: false,
    score: 0,
    map: [],
    tileSize: 30,
    cols: 0,
    rows: 0,
    player: null,
    ghosts: [],
    customImg: null,
    preloadedImgs: {},
    powerTimer: 0,
    doorPos: {x: 0, y: 0}
};

function preloadImages() {
    const imageFiles = ['image_0.png', 'image_1.png', 'image_2.png', 'image_3.png', 'image_4.png'];
    imageFiles.forEach(file => {
        const img = new Image();
        img.src = file;
        gameState.preloadedImgs[file] = img;
    });
}
preloadImages();

charSelect.addEventListener('change', (e) => {
    fileStatus.classList.add('hidden');
    if (e.target.value === 'custom') {
        fileInput.click();
    }
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const img = new Image();
            img.onload = () => {
                gameState.customImg = img;
                fileStatus.innerText = "Custom Image Loaded!";
                fileStatus.classList.remove('hidden');
            }
            img.src = event.target.result;
        }
        reader.readAsDataURL(file);
    }
});

nameInput.addEventListener('input', () => {
    startBtn.disabled = nameInput.value.trim() === "";
});

startBtn.addEventListener('click', startGame);

function startGame() {
    const mapId = parseInt(document.getElementById('mapSelect').value);
    const diff = document.getElementById('difficulty').value;
    const enemyCount = parseInt(document.getElementById('enemyCount').value);

    gameState.map = JSON.parse(JSON.stringify(maps[mapId]));
    gameState.rows = gameState.map.length;
    gameState.cols = gameState.map[0].length;
    gameState.score = 0;
    gameState.powerTimer = 0;
    
    document.getElementById('menu-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
    document.getElementById('displayPlayerName').innerText = document.getElementById('playerName').value;
    powerIndicator.classList.add('hidden');

    resizeCanvas();

    let ghostSpawns = [];
    let playerSpawn = {x: 1, y: 1};

    for(let r=0; r<gameState.rows; r++) {
        for(let c=0; c<gameState.cols; c++) {
            if(gameState.map[r][c] === 9) ghostSpawns.push({x: c, y: r});
            if(gameState.map[r][c] === 5) {
                playerSpawn = {x: c, y: r};
                gameState.map[r][c] = 2;
            }
            if(gameState.map[r][c] === 4) {
                gameState.doorPos = {x: c, y: r};
            }
        }
    }

    const pSpeed = 2.5; 
    gameState.player = new Pacman(playerSpawn.x, playerSpawn.y, pSpeed);

    let gSpeed = diff === 'easy' ? 1.5 : (diff === 'medium' ? 2.0 : 2.4);
    
    gameState.ghosts = [];
    for(let i=0; i<enemyCount; i++) {
        let spawn = ghostSpawns[i % ghostSpawns.length] || {x:1, y:1};
        let color = ['#FF3333', '#FF99CC', '#33FFFF', '#FFCC33', '#9933FF', '#FFFFFF', '#00FF00', '#FF00FF'][i % 8];
        gameState.ghosts.push(new Ghost(spawn.x, spawn.y, color, gSpeed, diff));
    }

    gameState.running = true;
    requestAnimationFrame(gameLoop);
}

function resizeCanvas() {
    const maxWidth = window.innerWidth - 40;
    const maxHeight = window.innerHeight - 200;
    const tileW = Math.floor(maxWidth / gameState.cols);
    const tileH = Math.floor(maxHeight / gameState.rows);
    gameState.tileSize = Math.min(tileW, tileH, 40);
    canvas.width = gameState.cols * gameState.tileSize;
    canvas.height = gameState.rows * gameState.tileSize;
}

class Entity {
    constructor(x, y, speed) {
        this.x = x * gameState.tileSize + gameState.tileSize/2;
        this.y = y * gameState.tileSize + gameState.tileSize/2;
        this.gridX = x;
        this.gridY = y;
        this.speed = speed;
        this.dir = {x: 0, y: 0};
        this.nextDir = {x: 0, y: 0};
    }

    update() {
        const ts = gameState.tileSize;
        const centerX = (this.gridX * ts) + ts/2;
        const centerY = (this.gridY * ts) + ts/2;
        const dist = Math.sqrt((this.x - centerX)**2 + (this.y - centerY)**2);

        if (dist < this.speed) {
            this.x = centerX;
            this.y = centerY;
            
            if (this.nextDir.x !== 0 || this.nextDir.y !== 0) {
                if (!this.isWall(this.gridX + this.nextDir.x, this.gridY + this.nextDir.y)) {
                    this.dir = {...this.nextDir};
                    this.nextDir = {x:0, y:0};
                }
            }
            if (this.isWall(this.gridX + this.dir.x, this.gridY + this.dir.y)) {
                this.dir = {x:0, y:0};
            }
        }

        this.x += this.dir.x * this.speed;
        this.y += this.dir.y * this.speed;
        this.gridX = Math.floor(this.x / ts);
        this.gridY = Math.floor(this.y / ts);
        
        if(this.gridX < 0) { this.x = canvas.width - ts/2; }
        if(this.gridX >= gameState.cols) { this.x = ts/2; }
    }

    isWall(gx, gy) {
        if (gx < 0 || gx >= gameState.cols || gy < 0 || gy >= gameState.rows) return true;
        const tile = gameState.map[gy][gx];
        if (this instanceof Pacman && tile === 4) return true;
        return tile === 1;
    }
}

class Pacman extends Entity {
    constructor(x, y, speed) {
        super(x, y, speed);
    }
    update() {
        super.update();
        const tile = gameState.map[this.gridY][this.gridX];
        if(tile === 0 || tile === 3) {
            gameState.map[this.gridY][this.gridX] = 2; 
            if(tile === 0) gameState.score += 10;
            if(tile === 3) {
                gameState.score += 50;
                activatePower();
            }
            document.getElementById('scoreVal').innerText = gameState.score;
            checkWin();
        }
    }
}

class Ghost extends Entity {
    constructor(x, y, color, speed, difficulty) {
        super(x, y, speed);
        this.color = color;
        this.normalColor = color;
        this.difficulty = difficulty;
        this.isScared = false;
        this.isEaten = false; 
        this.dir = {x: 0, y: 0}; 
        this.nextDir = {x: 0, y: 0};
    }

    update() {
        const ts = gameState.tileSize;
        const centerX = (this.gridX * ts) + ts/2;
        const centerY = (this.gridY * ts) + ts/2;
        const dist = Math.sqrt((this.x - centerX)**2 + (this.y - centerY)**2);

        if (dist < this.speed || (this.dir.x === 0 && this.dir.y === 0)) {
            this.x = centerX;
            this.y = centerY;
            this.chooseDirection();
        }

        let currentSpeed = this.isScared ? this.speed * 0.7 : this.speed;
        this.x += this.dir.x * currentSpeed;
        this.y += this.dir.y * currentSpeed;
        
        this.gridX = Math.floor(this.x / ts);
        this.gridY = Math.floor(this.y / ts);
    }

    chooseDirection() {
        if (gameState.map[this.gridY][this.gridX] === 9) {
            const door = gameState.doorPos;
            if (this.gridX < door.x) {
                this.dir = {x: 1, y: 0};
                return;
            } else if (this.gridX > door.x) {
                this.dir = {x: -1, y: 0};
                return;
            } else {
                this.dir = {x: 0, y: -1};
                return;
            }
        }

        const dirs = [{x:0, y:-1}, {x:0, y:1}, {x:-1, y:0}, {x:1, y:0}];
        
        let validMoves = dirs.filter(d => {
            if (this.isWall(this.gridX + d.x, this.gridY + d.y)) return false;
            if (d.x === -this.dir.x && d.y === -this.dir.y) return false;
            return true;
        });

        if (validMoves.length === 0) {
            validMoves = dirs.filter(d => !this.isWall(this.gridX + d.x, this.gridY + d.y));
        }
        
        if (validMoves.length === 0) return;

        let target = gameState.player;
        let bestDir = validMoves[0];

        if (this.isScared) {
            validMoves.sort((a, b) => {
                const distA = getDist(this.gridX + a.x, this.gridY + a.y, target.gridX, target.gridY);
                const distB = getDist(this.gridX + b.x, this.gridY + b.y, target.gridX, target.gridY);
                return distB - distA; 
            });
            bestDir = validMoves[0];
        } else {
            if (this.difficulty === 'easy') {
                bestDir = validMoves[Math.floor(Math.random() * validMoves.length)];
            } else if (this.difficulty === 'medium') {
                if (Math.random() > 0.3) {
                    bestDir = getBestDir(this, validMoves, target);
                } else {
                    bestDir = validMoves[Math.floor(Math.random() * validMoves.length)];
                }
            } else {
                bestDir = getBestDir(this, validMoves, target);
            }
        }
        
        this.dir = bestDir || {x:0, y:0};
    }
}

function getDist(x1, y1, x2, y2) {
    return Math.sqrt((x1-x2)**2 + (y1-y2)**2);
}

function getBestDir(ghost, moves, target) {
    return moves.sort((a, b) => {
        const distA = getDist(ghost.gridX + a.x, ghost.gridY + a.y, target.gridX, target.gridY);
        const distB = getDist(ghost.gridX + b.x, ghost.gridY + b.y, target.gridX, target.gridY);
        return distA - distB; 
    })[0];
}

function activatePower() {
    gameState.powerTimer = 300; 
    powerIndicator.classList.remove('hidden');
    gameState.ghosts.forEach(g => {
        g.isScared = true;
        g.isEaten = false; 
    });
}

function checkWin() {
    let dots = false;
    for(let r=0; r<gameState.rows; r++) {
        for(let c=0; c<gameState.cols; c++) {
            if(gameState.map[r][c] === 0 || gameState.map[r][c] === 3) dots = true;
        }
    }
    if(!dots) {
        gameState.running = false;
        alert("MISSION COMPLETE!");
        gameOver();
    }
}

function gameLoop() {
    if(!gameState.running) return;

    if(gameState.powerTimer > 0) {
        gameState.powerTimer--;
        if(gameState.powerTimer === 0) {
            powerIndicator.classList.add('hidden');
            gameState.ghosts.forEach(g => {
                g.isScared = false;
                g.isEaten = false;
            });
        }
    }

    gameState.player.update();
    
    gameState.ghosts.forEach(g => {
        g.update(); 
        const dist = Math.sqrt((g.x - gameState.player.x)**2 + (g.y - gameState.player.y)**2);
        if(dist < gameState.tileSize * 0.8) {
            if(g.isScared) {
                if (!g.isEaten) {
                    gameState.score += 200;
                    document.getElementById('scoreVal').innerText = gameState.score;
                    g.isEaten = true;
                }
            } else {
                gameOver();
            }
        }
    });

    draw();
    requestAnimationFrame(gameLoop);
}

function draw() {
    ctx.fillStyle = "#050507"; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const ts = gameState.tileSize;

    for(let r=0; r<gameState.rows; r++) {
        for(let c=0; c<gameState.cols; c++) {
            const tile = gameState.map[r][c];
            const x = c * ts;
            const y = r * ts;

            if(tile === 1) {
                ctx.strokeStyle = COLOR_BASE; ctx.lineWidth = 2; ctx.strokeRect(x+4, y+4, ts-8, ts-8);
            } else if (tile === 4) {
                ctx.strokeStyle = "#444"; ctx.strokeRect(x, y+ts/2, ts, 2);
            } else if (tile === 0) {
                ctx.fillStyle = COLOR_BASE; ctx.beginPath(); ctx.arc(x+ts/2, y+ts/2, ts/10, 0, Math.PI*2); ctx.fill();
            } else if (tile === 3) {
                ctx.fillStyle = "#FFFF00"; ctx.shadowBlur = 10; ctx.shadowColor = "yellow";
                ctx.beginPath(); ctx.arc(x+ts/2, y+ts/2, ts/4, 0, Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
            }
        }
    }

    const p = gameState.player;
    ctx.save();
    ctx.translate(p.x, p.y);
    let angle = 0;
    if(p.dir.x === 1) angle = 0;
    if(p.dir.x === -1) angle = Math.PI;
    if(p.dir.y === -1) angle = -Math.PI/2;
    if(p.dir.y === 1) angle = Math.PI/2;
    ctx.rotate(angle);

    const charValue = charSelect.value;
    if (charValue === 'custom' && gameState.customImg) {
        ctx.drawImage(gameState.customImg, -ts/2, -ts/2, ts, ts);
    } else if (charValue.startsWith('img:')) {
        const imgName = charValue.split(':')[1];
        const imgObj = gameState.preloadedImgs[imgName];
        if (imgObj && imgObj.complete) {
             ctx.drawImage(imgObj, -ts/2, -ts/2, ts, ts);
        } else {
            drawFallbackPacman(ts);
        }
    } else {
        drawFallbackPacman(ts, charValue);
    }
    ctx.restore();

    gameState.ghosts.forEach(g => {
        ctx.save(); 
        if (g.isEaten) {
            ctx.globalAlpha = 0.2; 
        } else if (g.isScared) {
            ctx.globalAlpha = 0.6;
        }

        const color = g.isScared ? COLOR_BLUE_GHOST : g.normalColor;
        ctx.fillStyle = color;
        ctx.shadowBlur = g.isScared ? 15 : 0;
        ctx.shadowColor = color;
        
        const gx = g.x - ts/2;
        const gy = g.y - ts/2;

        ctx.beginPath();
        ctx.arc(gx + ts/2, gy + ts/2, ts/2 - 2, Math.PI, 0);
        ctx.lineTo(gx + ts, gy + ts);
        ctx.lineTo(gx, gy + ts);
        ctx.fill();

        if(!g.isScared) {
            ctx.fillStyle = "white";
            ctx.beginPath(); 
            ctx.arc(gx + ts/3, gy + ts/2.5, ts/6, 0, Math.PI*2);
            ctx.arc(gx + ts*2/3, gy + ts/2.5, ts/6, 0, Math.PI*2);
            ctx.fill();
            ctx.fillStyle = "black";
            ctx.beginPath();
            ctx.arc(gx + ts/3 + g.dir.x*2, gy + ts/2.5 + g.dir.y*2, ts/10, 0, Math.PI*2);
            ctx.arc(gx + ts*2/3 + g.dir.x*2, gy + ts/2.5 + g.dir.y*2, ts/10, 0, Math.PI*2);
            ctx.fill();
        } else {
            ctx.strokeStyle = "#000"; ctx.lineWidth = 2; ctx.beginPath();
            ctx.moveTo(gx+ts/4, gy+ts/2); ctx.lineTo(gx+ts*0.75, gy+ts/2); ctx.stroke();
        }
        ctx.shadowBlur = 0;
        ctx.restore();
    });
}

function drawFallbackPacman(ts, color = COLOR_BASE) {
     ctx.fillStyle = color;
     ctx.beginPath();
     const mouth = Math.abs(Math.sin(Date.now()/100)) * 0.25 * Math.PI;
     ctx.arc(0, 0, ts/2 - 2, mouth, Math.PI * 2 - mouth);
     ctx.lineTo(0,0);
     ctx.shadowBlur = 10; ctx.shadowColor = ctx.fillStyle;
     ctx.fill();
}

document.addEventListener('keydown', e => {
    if(!gameState.running) return;
    if(e.key === "ArrowUp") gameState.player.nextDir = {x: 0, y: -1};
    if(e.key === "ArrowDown") gameState.player.nextDir = {x: 0, y: 1};
    if(e.key === "ArrowLeft") gameState.player.nextDir = {x: -1, y: 0};
    if(e.key === "ArrowRight") gameState.player.nextDir = {x: 1, y: 0};
    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)) e.preventDefault();
});

window.handleMobileInput = function(dir) {
    if(!gameState.running) return;
    const map = { 'up': {x:0,y:-1}, 'down': {x:0,y:1}, 'left': {x:-1,y:0}, 'right': {x:1,y:0} };
    gameState.player.nextDir = map[dir];
};

function gameOver() {
    gameState.running = false;
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('game-over-screen').classList.add('active');
    document.getElementById('finalScore').innerText = gameState.score;

    const diff = document.getElementById('difficulty').value;
    const ghostCount = document.getElementById('enemyCount').value;
    const mapSelect = document.getElementById('mapSelect');
    const mapName = mapSelect.options[mapSelect.selectedIndex].text;
    const charSelect = document.getElementById('charSelect');
    const charName = charSelect.options[charSelect.selectedIndex].text;

    document.getElementById('endDiff').innerText = diff.toUpperCase();
    document.getElementById('endMap').innerText = mapName;
    document.getElementById('endChar').innerText = charName;
    document.getElementById('endGhosts').innerText = ghostCount;

    document.getElementById('shareBtn').onclick = () => {
        const pName = document.getElementById('playerName').value;
        const text = `I scored ${gameState.score} in Neon Pacman!\n\n` +
                     `📊 Stats:\n` +
                     `• Map: ${mapName}\n` +
                     `• Diff: ${diff.toUpperCase()}\n` +
                     `• Char: ${charName}\n` +
                     `• Ghosts: ${ghostCount}\n\n` +
                     `Can you beat me? #NeonPacman`;
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
    };
}

window.addEventListener('resize', () => { if(gameState.running) resizeCanvas(); });