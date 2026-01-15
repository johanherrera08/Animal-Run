kaplay({
    width: 1280,
    height: 720,
    background: [0,0,0], 
});
loadSprite("dinosaur", "sprites/dinosaur.png"); 
loadSprite("cactus", "sprites/cactus.png");
loadSprite("bird", "sprites/bird.png");
loadSprite("crocodile", "sprites/crocodile.png");
loadSprite("hippo", "sprites/hippo.png");
loadSprite("shark", "sprites/shark.png");
loadSprite("snake", "sprites/snake.png");
loadSprite("tropfish", "sprites/tropfish.png");
loadSound("jump", "sounds/jump_sound.wav");
loadSound("coin_sound", "sounds/coin.wav"); 
loadSound("powerup_sound", "sounds/powerup.wav");
loadSound("bg_music", "sounds/music.wav"); 
loadSprite("clock", "sprites/clock.png"); 
loadSprite("cloud", "sprites/cloud.png");
loadSprite("sun", "sprites/sun.png");
function randColor() {
    return rgb(rand(200, 255), rand(200, 255), rand(0, 255));
}

// =========================================================
// --- SYSTEM: SAVE DATA & SKINS ---
// =========================================================

const SKINS = [
    { id: "dinosaur", name: "Dinosaur", price: 0, color: [255, 255, 255], opacity: 1 },
    { id: "crocodile", name: "Crocodile", price: 100, color: [255, 255, 255], opacity: 1 },
    { id: "hippo", name: "Hippo", price: 200, color: [255, 255, 255], opacity: 1 },
    { id: "shark", name: "Shark", price: 300, color: [255, 255, 255], opacity: 1 },
    { id: "snake", name: "Snake", price: 400, color: [255, 255, 255], opacity: 1 },
    { id: "tropfish", name: "Tropical Fish", price: 500, color: [255, 255, 255], opacity: 1 },
];

const SAVE_KEY = "dino_game_v12_clean"; 
let gameData = JSON.parse(localStorage.getItem(SAVE_KEY)) || {
    coins: 0,
    unlocked: ["dinosaur"],
    equipped: "dinosaur",
    highScore: 0 
};

if (typeof gameData.highScore === 'undefined') {
    gameData.highScore = 0;
}

function saveData() {
    localStorage.setItem(SAVE_KEY, JSON.stringify(gameData));
}

function getSkinConfig() {
    return SKINS.find(s => s.id === gameData.equipped) || SKINS[0];
}

// =========================================================
// --- CONTENT: QUESTIONS ---
// =========================================================
const questions = [
    { q: "5 x 5 = ?", options: ["20", "25", "30", "10"], correct: 1 },
    { q: "100 - 20 = ?", options: ["90", "80", "70", "120"], correct: 1 },
    { q: "Half of 50?", options: ["20", "30", "25", "15"], correct: 2 },
    { q: "12 + 12 = ?", options: ["24", "22", "144", "20"], correct: 0 },
    { q: "3 x 9 = ?", options: ["21", "24", "27", "30"], correct: 2 },
    { q: "10 + 10 + 10 = ?", options: ["20", "30", "40", "100"], correct: 1 },
    { q: "Which is an even number?", options: ["7", "13", "22", "9"], correct: 2 },
    { q: "What do bees make?", options: ["Milk", "Honey", "Jam", "Silk"], correct: 1 },
    { q: "The Red Planet is...?", options: ["Mars", "Venus", "Jupiter", "Sun"], correct: 0 },
    { q: "Water freezes into...?", options: ["Steam", "Ice", "Gas", "Fog"], correct: 1 },
];

// =========================================================
// --- GRAPHICS: DYNAMIC BACKGROUND SYSTEM ---
// =========================================================

function drawTheme(type = "desert", isMenu = false) {
    destroyAll("bg_layer"); 

    const groundSpeed = isMenu ? 100 : 480; 

    if (type === "desert") {
        add([ rect(width(), height()), pos(0,0), color(100, 180, 255), fixed(), z(-100), "bg_layer" ]); 
        add([ rect(width(), height()*0.6), pos(0, height()*0.4), color(255, 220, 180), opacity(0.6), fixed(), z(-99), "bg_layer" ]); 
        add([ circle(120), pos(width() - 150, 150), color(255, 255, 200), opacity(0.4), fixed(), z(-91), "bg_layer" ]); 
        add([ circle(70), pos(width() - 150, 150), color(255, 240, 150), fixed(), z(-90), "bg_layer" ]); 

        loop(5, () => {
            add([
                rect(rand(100, 200), rand(40, 80), { radius: 30 }), pos(width(), rand(20, 150)),
                color(255, 250, 240), opacity(0.7), move(LEFT, rand(20, 40)), z(-80), offscreen({ destroy: true }), "bg_layer"
            ]);
        });

        add([ 
            polygon([vec2(0, 500), vec2(200, 400), vec2(500, 480), vec2(900, 350), vec2(width(), 450), vec2(width(), height()), vec2(0, height())]), 
            color(180, 140, 100), opacity(0.8), fixed(), z(-70), "bg_layer" 
        ]); 
        
        add([ rect(width(), 64), pos(0, height() - 64), color(190, 150, 110), area(), body({ isStatic: true }), z(-60), "ground", "bg_layer" ]);

        loop(0.1, () => {
            const size = rand(3, 8);
            const shade = rand(130, 170);
            add([
                rect(size, size, {radius: 2}), pos(width(), height() - rand(10, 60)),
                color(shade, shade-30, shade-50), move(LEFT, groundSpeed), z(-59), offscreen({ destroy: true }), "scenery", "bg_layer"
            ]);
        });

    } else if (type === "space") {
        add([ rect(width(), height()), pos(0,0), color(20, 20, 40), fixed(), z(-100), "bg_layer" ]); 
        add([ circle(100), pos(width() - 200, 200), color(100, 100, 200), opacity(0.8), fixed(), z(-91), "bg_layer" ]); 

        loop(0.2, () => {
            add([
                circle(rand(1, 3)), pos(width(), rand(0, 400)),
                color(255, 255, 255), move(LEFT, rand(10, 20)), z(-80), offscreen({ destroy: true }), "bg_layer"
            ]);
        });

        add([ rect(width(), 64), pos(0, height() - 64), color(80, 80, 90), area(), body({ isStatic: true }), z(-60), "ground", "bg_layer" ]);

        loop(0.1, () => {
            const size = rand(3, 8);
            const shade = rand(100, 120);
            add([
                circle(size), pos(width(), height() - rand(10, 60)),
                color(shade, shade, shade), move(LEFT, groundSpeed), z(-59), offscreen({ destroy: true }), "scenery", "bg_layer"
            ]);
        });
    }
}

// =========================================================
// --- SCENE: MAIN MENU ---
// =========================================================
scene("menu", () => {
    drawTheme("desert", true); 

    add([ text("Animal Run", { size: 72, font: "monospace" }), pos(center().x + 5, 125), anchor("center"), color(0, 0, 0, 0.5) ]);
    add([ text("Animal Run", { size: 72, font: "monospace" }), pos(center().x, 120), anchor("center"), color(255, 255, 255), outline(4, color(0,0,0)) ]);

    // Coins UI
    add([ rect(200, 50, {radius: 10}), pos(width()-220, 20), color(0,0,0), opacity(0.5) ]);
    add([ circle(15), pos(width()-190, 45), color(255, 215, 0) ]);
    add([ text(gameData.coins + " Coins", { size: 24 }), pos(width()-160, 32), color(255, 255, 255) ]);

    // High Score UI
    add([ rect(250, 70, {radius: 10}), pos(20, 20), color(0,0,0), opacity(0.5) ]);
    add([ text("High Score", { size: 18 }), pos(145, 35), anchor("center"), color(200, 200, 200) ]);
    add([ text(gameData.highScore, { size: 32 }), pos(145, 65), anchor("center"), color(255, 215, 0) ]);

    // --- RESET BUTTON ---
    const resetBtn = add([
        rect(100, 30, { radius: 5 }), pos(145, 100), anchor("center"), area(), color(200, 50, 50), "button"
    ]);
    add([ text("RESET", { size: 16 }), pos(145, 100), anchor("center"), color(255, 255, 255) ]);
    
    resetBtn.onClick(() => {
        gameData.highScore = 0;
        saveData();
        go("menu");
    });
    resetBtn.onHover(() => setCursor("pointer"));
    resetBtn.onHoverEnd(() => setCursor("default"));

    // Main Menu Box
    add([
        rect(400, 380, { radius: 20 }), pos(center().x, 420), anchor("center"),
        color(255, 245, 230), opacity(0.9), outline(4, color(100, 70, 40))
    ]);

    function createMenuBtn(txt, p, destination) {
        const btn = add([
            rect(280, 60, { radius: 10 }), pos(p), area(), anchor("center"), color(160, 120, 80), "button"
        ]);
        add([ text(txt, { size: 28 }), pos(p), anchor("center"), color(255, 255, 255) ]);
        btn.onClick(() => go(destination));
        btn.onHover(() => { btn.scale = vec2(1.1); btn.color = rgb(180, 140, 100); setCursor("pointer"); });
        btn.onHoverEnd(() => { btn.scale = vec2(1); btn.color = rgb(160, 120, 80); setCursor("default"); });
    }

    createMenuBtn("START RUN", vec2(center().x, 320), "game");
    createMenuBtn("SHOP", vec2(center().x, 400), "shop");
    createMenuBtn("HOW TO PLAY", vec2(center().x, 480), "howtoplay");
    createMenuBtn("CREDITS", vec2(center().x, 560), "credits");
});

// =========================================================
// --- SCENE: SHOP ---
// =========================================================
scene("shop", () => {
    drawTheme("desert", true);
    add([ text("ITEM SHOP", { size: 60 }), pos(center().x, 60), anchor("center"), outline(4, color(0,0,0)) ]);

    add([ rect(200, 50, {radius: 10}), pos(width()-220, 20), color(0,0,0), opacity(0.5) ]);
    add([ circle(15), pos(width()-190, 45), color(255, 215, 0), outline(1, color(0,0,0)) ]);
    add([ text(gameData.coins + " Coins", { size: 24 }), pos(width()-160, 32), color(255, 255, 255) ]);

    const startX = center().x - 330;
    const startY = 180;
    const spacingX = 220;
    const spacingY = 160;
    let col = 0;
    let row = 0;

    SKINS.forEach((skin) => {
        const x = startX + (col * spacingX);
        const y = startY + (row * spacingY);
        const isEquipped = gameData.equipped === skin.id;
        const isUnlocked = gameData.unlocked.includes(skin.id);
        
        add([
            rect(200, 140, {radius: 10}), pos(x, y), anchor("center"),
            color(isEquipped ? rgb(100, 255, 100) : rgb(255, 245, 230)), 
            outline(4, color(100, 70, 40))
        ]);

        const bean = add([
            sprite(skin.id), pos(x, y - 20), anchor("center"), scale(0.25),
            color(skin.color[0], skin.color[1], skin.color[2]), opacity(skin.opacity)
        ]);
        
        if(skin.id === "rgb") {
            bean.onUpdate(() => {
                const t = time() * 2;
                bean.color = rgb(wave(100,255,t), wave(100,255,t+2), wave(100,255,t+4));
            });
        }
        if(skin.id === "magma") {
             add([ circle(10), pos(x+10, y-10), color(255,50,0), opacity(0.6) ]);
        }

        add([ text(skin.name, {size: 18}), pos(x, y - 55), anchor("center"), color(0,0,0) ]);

        let btnText = "$" + skin.price;
        let btnColor = rgb(180, 180, 180); 

        if (isEquipped) { btnText = "USED"; btnColor = rgb(60, 180, 60); } 
        else if (isUnlocked) { btnText = "EQUIP"; btnColor = rgb(60, 100, 220); } 
        else if (gameData.coins >= skin.price) { btnColor = rgb(220, 180, 60); }

        const btn = add([ rect(140, 30, {radius: 5}), pos(x, y + 40), anchor("center"), area(), color(btnColor) ]);
        add([ text(btnText, {size: 16}), pos(x, y + 40), anchor("center"), color(255,255,255) ]);

        btn.onClick(() => {
            if (isEquipped) return; 
            if (isUnlocked) {
                gameData.equipped = skin.id;
                saveData();
                go("shop"); 
            } else {
                if (gameData.coins >= skin.price) {
                    gameData.coins -= skin.price;
                    gameData.unlocked.push(skin.id);
                    gameData.equipped = skin.id; 
                    saveData();
                    shake(5);
                    go("shop");
                } else {
                    shake(5); 
                }
            }
        });

        col++;
        if(col > 3) { col = 0; row++; }
    });

    const backBtn = add([ rect(200, 50, {radius:10}), pos(center().x, 670), anchor("center"), area(), color(160, 120, 80) ]);
    add([ text("BACK", {size: 24}), pos(center().x, 670), anchor("center"), color(255,255,255) ]);
    backBtn.onClick(() => go("menu"));
});

// =========================================================
// --- SCENE: GAME ---
// =========================================================
scene("game", ({ score, timeRemaining } = { score: 0, timeRemaining: 90 }) => {
    setGravity(2500); 
if (!window.musicPlaying) {
        play("bg_music", { loop: true, volume: 0.2 });
        window.musicPlaying = true;
    }
    let currentScore = score;
    let timeLeft = timeRemaining; 
    let baseSpeed = 500; 
    let gameSpeed = baseSpeed; 
    let isInvincible = false; 
    let boostTimer = 0; 
    
    let currentTheme = "desert";
    drawTheme("desert", false); 
    
    const skinConfig = getSkinConfig();

    const player = add([
        sprite(gameData.equipped), pos(80, height() - 55), area(), body(), scale(0.2), anchor("center"),
        color(skinConfig.color[0], skinConfig.color[1], skinConfig.color[2]), opacity(skinConfig.opacity),
        z(10) 
    ]);

    player.onUpdate(() => {
        if (gameData.equipped === "rgb") {
            const t = time() * 10;
            player.color = rgb(wave(100, 255, t), wave(100, 255, t + 2), wave(100, 255, t + 4));
        }
        if (gameData.equipped === "magma") {
            if (rand() < 0.3) {
                add([
                    circle(rand(3,8)),
                    pos(player.pos.x - 20, player.pos.y + rand(-10, 20)),
                    color(255, rand(50,150), 0),
                    move(LEFT, 200),
                    opacity(1),
                    "particle",
                    { rotSpeed: 0 }
                ]);
            }
        }
    });

    let jumps = 0;
    onKeyPress("space", () => {
        if (player.isGrounded()) { 
            play("jump", { volume: 0.1 }); 
            player.jump(1050); 
            jumps = 1; 
        } 
        else if (jumps < 2) { 
            play("jump", { volume: 0.1 }); 
            player.jump(800); 
            jumps++; 
        }
    });

    add([ rect(width(), 80), pos(0,0), color(0,0,0), opacity(0.3), z(20) ]); 

    add([ text("Time:", { size: 24 }), pos(20, 20), color(255, 255, 255), z(21) ]);
    const timerLabel = add([ text(timeLeft.toFixed(0), { size: 24 }), pos(100, 20), color(255, 255, 255), z(21) ]);
    add([ text("Score:", { size: 24 }), pos(160, 20), color(255, 255, 255), z(21) ]);
    const scoreLabel = add([ text(currentScore, { size: 24 }), pos(260, 20), color(255, 255, 255), z(21) ]);

    add([ circle(15), pos(width() - 150, 40), color(255, 215, 0), outline(2, color(0,0,0)), z(21) ]);
    const walletLabel = add([ text(gameData.coins, { size: 30 }), pos(width() - 120, 25), color(255, 215, 0), z(21) ]);
    
    const boostLabel = add([ text("", { size: 40, font: "monospace" }), pos(center().x, 100), anchor("center"), color(255, 215, 0), outline(2, color(0,0,0)), z(21) ]);
    const boostTimeLabel = add([ text("", { size: 30, font: "monospace" }), pos(center().x, 150), anchor("center"), color(255, 255, 255), outline(2, color(0,0,0)), z(21) ]);

    onUpdate(() => {
        timeLeft -= dt();
        timerLabel.text = timeLeft.toFixed(0);
        if (timeLeft <= 0) go("gameover", { score: currentScore });

        const phase = Math.floor(currentScore / 50) % 2; 
        const targetTheme = phase === 0 ? "desert" : "space";
        
        if (currentTheme !== targetTheme) {
            currentTheme = targetTheme;
            drawTheme(currentTheme, false); 
        }

        if (boostTimer > 0) {
            boostTimer -= dt();
            isInvincible = true;
            gameSpeed = 1600; 
            boostLabel.text = "HYPER SPEED!!";
            boostTimeLabel.text = boostTimer.toFixed(2);
            shake(2); 

            const t = time() * 20; 
            player.color = rgb(wave(100, 255, t), wave(100, 255, t + 2), wave(100, 255, t + 4));

            if (rand() < 0.5) add([ rect(rand(50, 200), 4), pos(width(), rand(0, height())), color(255, 255, 200), move(LEFT, 2500), opacity(0.5), "speedline" ]);
        } else {
            isInvincible = false;
            boostLabel.text = ""; 
            boostTimeLabel.text = "";

            if (gameData.equipped !== "rgb") {
                 player.color = rgb(skinConfig.color[0], skinConfig.color[1], skinConfig.color[2]);
            }

            let targetSpeed = baseSpeed + (currentScore * 8); 
            if (targetSpeed > 1200) targetSpeed = 1200; 
            gameSpeed = targetSpeed;
        }
    });

    onUpdate("scenery", (s) => { s.move(-gameSpeed + 480, 0); }); 
    onUpdate("speedline", (s) => { if(s.pos.x < -200) destroy(s); });
    onUpdate("particle", (p) => { 
        if (!p.exists()) return; 
        p.opacity -= dt() * 1.5; 
        if(p.angle !== undefined) p.angle += p.rotSpeed || 0;
        if(p.opacity<=0) destroy(p); 
    });

    onUpdate("obstacle", (o) => {
        if (!o.exists()) return; 
        if (!o.is("meteor")) o.move(-gameSpeed, 0);
        if (o.pos.x < -100) destroy(o);

        // --- SCORE LOGIC HERE ---
        // Score ONLY increases when passing an obstacle
        if (!o.passed && o.pos.x < player.pos.x) {
            o.passed = true;
            currentScore += 1;
            scoreLabel.text = currentScore;
            add([ text("+1", { size: 24, font: "monospace" }), pos(player.pos.x, player.pos.y - 60), move(UP, 100), opacity(1), color(255, 255, 0), "msg", z(15) ]);
        }
    });

    const movers = ["coin", "clock", "luckyblock", "potion", "portal"];
    movers.forEach(tag => {
        onUpdate(tag, (x) => {
            if (!x.exists()) return; 
            x.move(-gameSpeed, 0);
            if (x.pos.x < -100) destroy(x);
        });
    });

    function spawnWave() {
        const gap = rand(0.9, 1.8);
        wait(gap, () => {
            const roll = rand();
            if (roll < 0.6) {
                const type = rand();
                if (type < 0.5) addCactus("small");
                else if (type < 0.8) addCactus("large");
                else { addCactus("small"); wait(0.3, () => addCactus("small")); }
            } else {
                const type = rand();
                if (type < 0.5) addBird("low");
                else addBird("high");
            }
            if (rand() < 0.15) wait(0.6, () => addCactus("small"));
            spawnWave(); 
        });
    }
    spawnWave();

    loop(3, () => { if (rand() < 0.5) spawnMeteor(); });
    loop(1.5, () => {
        const r = rand();
        if (r < 0.35) spawnCoin();        
        else if (r < 0.45) spawnClock(); 
        else if (r < 0.55) spawnLuckyBlock(); 
        else if (r < 0.60) spawnMysteryPotion();
        else if (r < 0.65) spawnPortal(); 
    });

    function addCactus(size) {
        if (size === "small") add([ sprite("cactus"), scale(0.15), area(), pos(width(), height() - 64), anchor("botleft"), "obstacle", { passed: false } ]);
        else add([ sprite("cactus"), scale(0.15), area(), pos(width(), height() - 64), anchor("botleft"), "obstacle", { passed: false } ]);
    }
    function addBird(heightLevel) {
        const yPos = heightLevel === "low" ? height() - 200 : height() - 300;
        add([ sprite("bird"), scale(0.15), area(), pos(width(), yPos), anchor("botleft"), "obstacle", { passed: false } ]);
    }
    function spawnMeteor() {
        const meteor = add([ circle(20), color(255, 69, 0), area(), pos(rand(width()/2, width()), -50), anchor("center"), move(vec2(-1, 2), 300), "obstacle", "meteor" ]);
        meteor.onUpdate(() => {
            if (!meteor.exists()) return;
            if (rand() < 0.5) add([ circle(5), pos(meteor.pos), color(200, 200, 200), move(UP, 50), opacity(0.5), "particle" ]);
            if (meteor.pos.y > height()) destroy(meteor);
        });
    }

    function spawnCoin() {
        const startY = height() - rand(150, 300);
        const c = add([ circle(15), color(255, 215, 0), area(), pos(width(), startY), anchor("center"), scale(1), "coin", { startY: startY } ]);
        const aura = c.add([ circle(25), color(255, 220, 100), opacity(0.5), z(-1), anchor("center"), scale(1) ]);
        
        c.onUpdate(() => { 
            if(!c.exists()) return;
            c.pos.y = c.startY + Math.sin(time() * 5) * 20;
            c.scale.x = Math.sin(time() * 8); 
            aura.scale = vec2(1 + Math.sin(time() * 10) * 0.2);
            if(rand() < 0.2) add([ rect(4,4), pos(c.pos.x, c.pos.y), color(255,255,200), move(rand(0,360), 30), opacity(1), "particle", { rotSpeed: 10 } ]);
        });
    }

    function spawnClock() {
        const startY = height() - rand(200, 300);
        const clk = add([ rect(30, 30), color(0, 150, 255), area(), pos(width(), startY), anchor("center"), "clock", { startY: startY } ]);
        const aura = clk.add([ circle(35), color(100, 200, 255), opacity(0.4), anchor("center"), z(-1) ]);

        clk.onUpdate(() => {
            if(!clk.exists()) return;
            clk.pos.y = clk.startY + Math.sin(time() * 3) * 30; 
            clk.angle = Math.sin(time() * 2) * 20;
            aura.opacity = 0.4 + Math.sin(time() * 5) * 0.2;
            if(rand() < 0.15) add([ circle(3), pos(clk.pos.x, clk.pos.y), color(200, 230, 255), move(RIGHT, 20), opacity(0.8), "particle" ]);
        })
    }

    function spawnLuckyBlock() {
        const startY = height() - 250;
        const lb = add([ rect(50, 50, {radius: 5}), color(255, 215, 0), area(), pos(width(), startY), anchor("center"), "luckyblock", { startY: startY } ]);
        lb.add([ text("?", {size: 30}), anchor("center"), color(0,0,0)]);
        const aura = lb.add([ circle(45), color(255, 255, 255), opacity(0.5), anchor("center"), z(-1), scale(1) ]);

        lb.onUpdate(() => {
            if(!lb.exists()) return;
            lb.pos.y = lb.startY + Math.sin(time() * 4) * 40; 
            const t = time() * 10;
            aura.color = rgb(wave(100,255,t), wave(100,255,t+2), wave(100,255,t+4));
            aura.scale = vec2(1 + Math.sin(time()*10)*0.1);
            if(rand() < 0.3) add([ rect(6,6), pos(lb.pos.x, lb.pos.y), color(randColor()), anchor("center"), move(rand(0, 360), 60), rotate(rand(0,360)), opacity(1), "particle", { rotSpeed: rand(5,10) } ]);
        });
    }

    function spawnMysteryPotion() {
        const startY = height() - rand(180, 280);
        const p = add([ rect(30, 40, { radius: 5 }), color(138, 43, 226), area(), pos(width(), startY), anchor("center"), "potion", { startY: startY } ]);
        const aura = p.add([ circle(30), color(180, 100, 255), opacity(0.4), anchor("center"), z(-1), scale(1) ]);

        p.onUpdate(() => {
             if(!p.exists()) return;
             p.pos.y = p.startY + Math.sin(time() * 6) * 15;
             aura.scale = vec2(1 + Math.sin(time()*5)*0.1);
             if(rand() < 0.2) add([ circle(rand(2,5)), pos(p.pos.x + rand(-10,10), p.pos.y), color(220, 150, 255), move(UP, rand(50,100)), opacity(0.8), "particle" ]);
        });
    }

    // --- BONUS GOLD PORTAL ---
    function spawnPortal() {
        const startY = height() - 220;
        const p = add([ 
            rect(40, 60), color(0, 255, 255), area(), pos(width(), startY), anchor("center"), "portal", { startY: startY } 
        ]);
        p.add([ circle(40), color(0, 200, 255), opacity(0.4), anchor("center"), z(-1) ]);
        p.onUpdate(() => {
             if(!p.exists()) return;
             p.pos.y = p.startY + Math.sin(time() * 4) * 10;
             p.angle += dt() * 100;
        });
    }

    onUpdate("msg", (m) => { m.opacity -= dt(); if(m.opacity<=0) destroy(m); });

    player.onCollide("obstacle", () => {
        if (isInvincible) return; 
        shake(20);
        wait(0.2, () => go("quiz", { score: currentScore, timeRemaining: timeLeft }));
    });
    
    // --- COIN LOGIC (NO SCORE INCREASE) ---
    player.onCollide("coin", (c) => { 
        destroy(c);
        play("coin_sound");
        gameData.coins += 1;
        saveData(); 
        walletLabel.text = gameData.coins;
        // removed score increase here
        add([ text("+1 Coin", { size: 20 }), pos(c.pos), move(UP, 100), opacity(1), "msg", color(255, 215, 0), z(15) ]);
    });

    player.onCollide("clock", (c) => { destroy(c); timeLeft += 10; add([ text("+10s", { size: 20, color: rgb(0,0,255) }), pos(c.pos), move(UP, 100), opacity(1), "msg", z(15) ]); });
    player.onCollide("luckyblock", (b) => { destroy(b); play("powerup_sound"); boostTimer += 5; });
    player.onCollide("potion", (p) => {
        destroy(p); 
        play("powerup_sound");
        if (rand() < 0.5) {
            player.scale = vec2(0.4); 
            add([ text("GIANT MODE!", { size: 40 }), pos(center()), anchor("center"), move(UP, 100), opacity(1), "msg", z(15) ]);
        } else {
            player.scale = vec2(0.5); 
            add([ text("Tiny Mode!", { size: 20 }), pos(center()), anchor("center"), move(UP, 100), opacity(1), "msg", z(15) ]);
        }
    });

    // --- PORTAL COLLISIONS ---
    player.onCollide("portal", (p) => {
        destroy(p);
        go("bonus", { oldScore: currentScore, oldTime: timeLeft });
    });
});

// =========================================================
// --- SCENE: BONUS ROOM (GOLD ROOM) ---
// =========================================================
scene("bonus", ({ oldScore, oldTime }) => {
    setGravity(1600); 

    add([ rect(width(), height()), pos(0,0), color(255, 215, 0), fixed() ]); 
    add([ rect(width(), height()), pos(0,0), color(255, 255, 255), opacity(0.2), fixed() ]); 
    
    loop(0.2, () => {
        add([ 
            rect(5,5), pos(rand(0, width()), rand(0, height())), 
            color(255, 255, 200), opacity(0.8), lifespan(1), 
            move(DOWN, 50), rotate(rand(0, 90)) 
        ]);
    });

    add([ text("BONUS ROUND!", { size: 60, font: "monospace" }), pos(center().x, 100), anchor("center"), color(255, 255, 255), outline(4, color(200, 150, 0)) ]);
    add([ text("Use ARROW KEYS to move!", { size: 24 }), pos(center().x, 160), anchor("center"), color(100, 80, 0) ]);

    let bonusTime = 10;
    const timeText = add([ text(bonusTime, { size: 80 }), pos(center().x, 600), anchor("center"), color(255, 255, 255), outline(4, color(0,0,0)) ]);

    const skinConfig = getSkinConfig();
    const player = add([
        sprite(gameData.equipped), pos(center().x, height() - 200), area(), body(), scale(0.2), anchor("center"),
        color(skinConfig.color[0], skinConfig.color[1], skinConfig.color[2]), opacity(skinConfig.opacity),
    ]);

    add([ rect(width(), 40), pos(0, height()-40), area(), body({isStatic: true}), color(200, 160, 0) ]);
    add([ rect(10, height()), pos(-10, 0), area(), body({isStatic: true}) ]);
    add([ rect(10, height()), pos(width(), 0), area(), body({isStatic: true}) ]);

    const SPEED = 500;
    onKeyDown("left", () => { player.move(-SPEED, 0); });
    onKeyDown("right", () => { player.move(SPEED, 0); });
    onKeyPress("space", () => { if (player.isGrounded()) player.jump(900); });
    onKeyPress("up", () => { if (player.isGrounded()) player.jump(900); });

    loop(0.15, () => {
        add([
            circle(18), pos(rand(50, width()-50), -50), 
            color(255, 220, 50), outline(2, color(200, 150, 0)),
            area(), move(DOWN, rand(300, 500)), 
            anchor("center"), "gold_coin"
        ]);
    });

    player.onCollide("gold_coin", (c) => {
    destroy(c);
    play("coin_sound");
    gameData.coins += 2; 
    saveData();
    add([ 
        text("+2", {size: 20}), 
        pos(c.pos), 
        move(UP, 200), 
        lifespan(0.5), 
        opacity(1), 
        color(255, 255, 255) 
    ]); 
}); 

    onUpdate(() => {
        bonusTime -= dt();
        timeText.text = Math.ceil(bonusTime);
        if (bonusTime <= 0) {
            go("game", { score: oldScore, timeRemaining: oldTime });
        }
    });
});

scene("quiz", ({ score, timeRemaining }) => {
    drawTheme("desert", true); 
    add([
        rect(width() - 100, height() - 100, { radius: 20 }), pos(center()), anchor("center"),
        color(255, 245, 230), opacity(0.95), outline(4, color(100, 70, 40))
    ]);

    const qData = questions[Math.floor(Math.random() * questions.length)];
    
    add([ text("Oh no! Answer to REVIVE!", { size: 36 }), pos(center().x, 120), anchor("center"), color(220, 50, 50) ]);
    add([ text(qData.q, { size: 50 }), pos(center().x, 220), anchor("center"), color(0, 0, 0) ]);

    const gridStartX = center().x - 220;
    const gridStartY = 380;
    const gridSpacingX = 440;
    const gridSpacingY = 150;
    const buttonColors = [ rgb(220, 60, 60), rgb(60, 100, 220), rgb(60, 200, 60), rgb(220, 200, 60) ];

    qData.options.forEach((option, index) => {
        const col = index % 2; const row = Math.floor(index / 2);
        const posX = gridStartX + (col * gridSpacingX);
        const posY = gridStartY + (row * gridSpacingY);
        const btn = add([
            rect(400, 100, { radius: 15 }), pos(posX, posY), anchor("center"), area(), color(buttonColors[index]), outline(4, color(255,255,255)), "quizBtn"
        ]);
        add([ text(option, { size: 40 }), pos(posX, posY), anchor("center"), color(255, 255, 255), outline(2, color(0,0,0)) ]);
        btn.onClick(() => {
            if (index === qData.correct) go("game", { score: score, timeRemaining: timeRemaining }); 
            else go("gameover", { score: score }); 
        });
        btn.onHover(() => { btn.scale = vec2(1.05); setCursor("pointer"); });
        btn.onHoverEnd(() => { btn.scale = vec2(1.0); setCursor("default"); });
    });
});

scene("howtoplay", () => {
    drawTheme("desert", true);
    add([
        rect(900, 600, { radius: 20 }), pos(center()), anchor("center"),
        color(255, 245, 230), opacity(0.95), outline(4, color(100, 70, 40))
    ]);
    add([ text("How to Play", { size: 50, font: "monospace" }), pos(center().x, 120), anchor("center"), color(0,0,0) ]);
    const steps = 
        "1. SPACE to Jump. Double tap for Double Jump.\n\n" +
        "2. Collect COINS to buy SKINS in the Shop.\n\n" +
        "3. JUMP over obstacles to get +1 Score.\n\n" +
        "4. Find the PORTAL to enter the GOLD ROOM!\n\n" +
        "5. If you crash, answer a question to REVIVE!";
    add([ text(steps, { size: 28, align: "left", width: 800 }), pos(center().x, 350), anchor("center"), color(0,0,0) ]);
    const btn = add([ rect(200, 60, {radius:10}), pos(center().x, 600), anchor("center"), area(), color(160, 120, 80) ]);
    add([ text("Back", {size: 24}), pos(center().x, 600), anchor("center"), color(255,255,255) ]);
    btn.onClick(() => go("menu"));
});

scene("credits", () => {
    drawTheme("desert", true);
    add([
        rect(800, 500, { radius: 20 }), pos(center()), anchor("center"),
        color(255, 245, 230), opacity(0.95), outline(4, color(100, 70, 40))
    ]);
    add([ text("Credits", { size: 50, font: "monospace" }), pos(center().x, 180), anchor("center"), color(0,0,0) ]);
    add([ text("Created by: Johan\n\nUnit 14 Assignment B\n\nPowered by Kaplay", { size: 30, align: "center" }), pos(center().x, 350), anchor("center"), color(0,0,0) ]);
    const btn = add([ rect(200, 60, {radius:10}), pos(center().x, 550), anchor("center"), area(), color(160, 120, 80) ]);
    add([ text("Back", {size: 24}), pos(center().x, 550), anchor("center"), color(255,255,255) ]);
    btn.onClick(() => go("menu"));
});

// --- SCENE: GAME OVER (WITH CONFETTI) ---
scene("gameover", ({ score }) => {
    drawTheme("desert", true);
    add([rect(width(), height()), color(0,0,0), opacity(0.7)]);
    
    add([text("GAME OVER", { size: 60 }), pos(center().x, 180), anchor("center"), color(255, 255, 255)]);
    
    // Check High Score
    if (score > gameData.highScore) {
        gameData.highScore = score;
        saveData();
        // New High Score Message
        add([
            text("Congratulations you got a new high score!", { size: 32 }), 
            pos(center().x, 240), 
            anchor("center"), 
            color(0, 255, 100) 
        ]);

        // --- CONFETTI EXPLOSION ---
        for(let i = 0; i < 100; i++) {
            const vel = Vec2.fromAngle(rand(0, 360)).scale(rand(300, 800)); // Burst velocity
            const c = add([
                rect(rand(6, 12), rand(6, 12)),
                pos(center()),
                color(randColor()),
                opacity(1),
                lifespan(3), // Disappear after 3 seconds
                anchor("center"),
                rotate(rand(0,360))
            ]);
            
            // Manual Physics for confetti
            c.onUpdate(() => {
                vel.y += 800 * dt(); // Gravity
                c.pos = c.pos.add(vel.scale(dt()));
                c.angle += 100 * dt(); // Spin
            });
        }

    } else {
        // Standard Score display if not high score
        add([
            text("High Score: " + gameData.highScore, { size: 32 }), 
            pos(center().x, 240), 
            anchor("center"), 
            color(200, 200, 200) 
        ]);
    }

    add([text("Final Score: " + score, { size: 48 }), pos(center().x, 320), anchor("center"), color(255, 255, 255)]);
    add([text("Total Coins: " + gameData.coins, { size: 30 }), pos(center().x, 380), anchor("center"), color(255, 215, 0)]);

    const btn = add([rect(240, 60, {radius: 10}), pos(center().x, 480), anchor("center"), area(), color(255, 255, 255)]);
    add([text("Play Again", { size: 24 }), pos(center().x, 480), anchor("center"), color(0,0,0)]);
    btn.onClick(() => go("menu"));
});

go("menu");
