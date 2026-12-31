
/* ==========================================
   PUCHKI NEW YEAR 2027
   COMPLETE MAIN JAVASCRIPT
   WITHOUT PHOTO / MEMORY SECTION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       MAIN ELEMENTS
    ====================================== */

    const welcome = document.getElementById("welcome");
    const game = document.getElementById("game");
    const feelings = document.getElementById("feelings");

    const startBtn = document.getElementById("startBtn");
    const gameContainer = document.getElementById("gameContainer");

    const loveLetter = document.getElementById("loveLetter");
    const replyText = document.getElementById("replyText");
    const replyBtn = document.getElementById("replyBtn");


    /* ======================================
       SECTION NAVIGATION
    ====================================== */

    function showSection(section) {

        document.querySelectorAll(".section").forEach(item => {
            item.classList.remove("active");
        });

        section.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    /* ======================================
       START BUTTON
    ====================================== */

    startBtn.addEventListener("click", () => {
        showSection(game);
    });


    /* ======================================
       FIREWORKS ANIMATION
    ====================================== */

    function setupFireworks(canvasId, section) {

        const canvas = document.getElementById(canvasId);

        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        let particles = [];
        let animationRunning = false;

        function resizeCanvas() {
            canvas.width = section.clientWidth;
            canvas.height = section.clientHeight;
        }

        resizeCanvas();

        window.addEventListener("resize", resizeCanvas);

        function createFirework(x, y) {

            const colors = [
                "#ff70c5",
                "#ffd1eb",
                "#ffffff",
                "#ff9bce",
                "#ffdc70"
            ];

            for (let i = 0; i < 45; i++) {

                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 5 + 2;

                particles.push({
                    x: x,
                    y: y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 1,
                    size: Math.random() * 3 + 1,
                    color: colors[
                        Math.floor(Math.random() * colors.length)
                    ]
                });
            }

            if (!animationRunning) {
                animationRunning = true;
                animate();
            }
        }

        function animate() {

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = particles.length - 1; i >= 0; i--) {

                const p = particles[i];

                p.x += p.vx;
                p.y += p.vy;

                p.vy += 0.035;
                p.alpha -= 0.012;

                ctx.globalAlpha = Math.max(0, p.alpha);
                ctx.fillStyle = p.color;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                if (p.alpha <= 0) {
                    particles.splice(i, 1);
                }
            }

            ctx.globalAlpha = 1;

            if (particles.length > 0) {

                requestAnimationFrame(animate);

            } else {

                animationRunning = false;

                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        section.addEventListener("pointerdown", event => {

            if (!section.classList.contains("active")) return;

            const rect = canvas.getBoundingClientRect();

            createFirework(
                event.clientX - rect.left,
                event.clientY - rect.top
            );
        });
    }

    setupFireworks("fireworks", welcome);
    setupFireworks("finalFireworks", feelings);


    /* ======================================
       GAME VARIABLES
    ====================================== */

    let attempts = 0;
    let heartFound = false;

    const giftMessages = [

        "Toke sotti khub valo basi re.. Puchkii.. 📌❤️‍🩹",

        "Cho na abar sob notun kore suru kori bochor ta.. 🙏🥺",

        "Ami chesta korchi ar tuio amai sudhriye de..Time laguk.. 😭🙏"

    ];


    /* ======================================
       GAME HTML
    ====================================== */

    const gameBox = document.createElement("div");

    gameBox.className = "game-box";

    gameBox.innerHTML = `
        <h2>Find My Hidden Heart ❤️‍🩹</h2>

        <p>
            6 ta card er moddhe amar heart lukiye ache.
            Khunje ber korte parbe?
        </p>

        <p id="attemptCounter">
            Attempts: 0 / 3
        </p>

        <div class="emoji-grid" id="emojiGrid"></div>

        <p id="gameMessage">
            Choose a card and find my heart 💗
        </p>

        <button class="action-button"
                id="playAgainBtn"
                style="display:none;">

            Play Again 🔄

        </button>
    `;

    gameContainer.appendChild(gameBox);

    const emojiGrid = document.getElementById("emojiGrid");
    const attemptCounter = document.getElementById("attemptCounter");
    const gameMessage = document.getElementById("gameMessage");
    const playAgainBtn = document.getElementById("playAgainBtn");


    /* ======================================
       CREATE GAME
    ====================================== */

    function createGame() {

        attempts = 0;
        heartFound = false;

        const heartPosition = Math.floor(Math.random() * 6);

        attemptCounter.textContent = "Attempts: 0 / 3";

        gameMessage.textContent =
            "Choose a card and find my heart 💗";

        playAgainBtn.style.display = "none";

        emojiGrid.innerHTML = "";

        for (let i = 0; i < 6; i++) {

            const card = document.createElement("button");

            card.className = "emoji-card";
            card.textContent = "❓";

            card.addEventListener("click", () => {

                if (
                    heartFound ||
                    attempts >= 3 ||
                    card.disabled
                ) {
                    return;
                }

                attempts++;

                attemptCounter.textContent =
                    `Attempts: ${attempts} / 3`;

                card.disabled = true;

                if (i === heartPosition) {

                    heartFound = true;

                    card.textContent = "❤️‍🩹";
                    card.classList.add("heart-found");

                    emojiGrid.querySelectorAll(".emoji-card")
                        .forEach(other => {
                            other.disabled = true;
                        });

                    gameMessage.textContent =
                        "Yayyy! You found my heart! 🥹❤️‍🩹";

                    createGifts();

                } else {

                    card.textContent = "🌸";
                    card.classList.add("wrong-card");

                    if (attempts === 3) {

                        gameMessage.textContent =
                            "Oops! Abar try koro Puchkii! 💗";

                        playAgainBtn.style.display = "inline-block";

                    } else {

                        gameMessage.textContent =
                            "Not this one! Try again Puchkii 🥺";
                    }
                }
            });

            emojiGrid.appendChild(card);
        }
    }


    /* ======================================
       PLAY AGAIN
    ====================================== */

    playAgainBtn.addEventListener("click", () => {
        createGame();
    });

    createGame();


    /* ======================================
       GIFT SECTION
    ====================================== */

    function createGifts() {

        if (document.getElementById("giftList")) return;

        const giftList = document.createElement("div");

        giftList.className = "gift-list";
        giftList.id = "giftList";

        giftList.innerHTML = `
            <h2>Open Your Surprise 🎁</h2>

            <p>
                Tomar jonno amar 3 te special surprise ache ❤️
            </p>

            <div id="giftCards"></div>

            <p id="giftInstruction">
                Prothome first gift ta open koro 💗
            </p>

            <button class="action-button"
                    id="continueBtn"
                    style="display:none;">

                Continue To My Feelings 💌

            </button>
        `;

        gameContainer.appendChild(giftList);

        const giftCards = document.getElementById("giftCards");

        const giftInstruction =
            document.getElementById("giftInstruction");

        const continueBtn =
            document.getElementById("continueBtn");

        let openedGifts = 0;

        giftMessages.forEach((message, index) => {

            const gift = document.createElement("button");

            gift.className = "gift-card";

            gift.innerHTML = index === 0
                ? "🎁 Open Your Surprise"
                : "🔒 Locked Surprise";

            gift.disabled = index !== 0;

            gift.addEventListener("click", () => {

                if (gift.disabled) return;

                gift.disabled = true;

                gift.classList.add("gift-opened");

                openedGifts++;

                gift.innerHTML = `
                    <span class="gift-emoji">💝</span>

                    <span class="gift-message">
                        ${message}
                    </span>

                    <span class="gift-heart">
                        ❤️‍🩹
                    </span>
                `;

                if (index === 0) {

                    giftCards.querySelectorAll(".gift-card")
                        .forEach((otherGift, otherIndex) => {

                            if (otherIndex > 0) {

                                otherGift.disabled = false;

                                otherGift.innerHTML =
                                    "🎁 Open Your Surprise";
                            }
                        });

                    giftInstruction.textContent =
                        "Ebar baki duto surprise o open kore dekho Puchkii 🥹❤️‍🩹";

                } else {

                    giftInstruction.textContent =
                        "Aro ekta surprise open holo Puchkii ❤️";
                }

                if (openedGifts === 3) {

                    giftInstruction.textContent =
                        "Tomar jonno amar sob surprise ekhane chilo 🥹❤️‍🩹";

                    continueBtn.style.display = "inline-block";
                }
            });

            giftCards.appendChild(gift);
        });

        continueBtn.addEventListener("click", () => {
            showSection(feelings);
        });
    }


    /* ======================================
       FINAL FEELINGS
    ====================================== */

    loveLetter.innerHTML = `
        My Puchki ❤️‍🩹

        <br><br>

       Bochorer shurutei kharap kichu korte chai na... Tai shon, kichu kotha bolbo...

Dekh Puchkii... Ami jani, ami ki korechi. But sotti bolte, amar kono kharap intention chilo na... Ma kasam 🙂

Tui police, ami chor. Tui jei shasti dibi, ami matha pete nebo. But please, somoy lagleo amake dure kore dis na... 🙏

Amar jonno tui onek kichui sojjo korechis. Ami toke khub kosto diyechi, but sotti bolchi, ami kokhono toke kosto dite chai na re... 🤧

Ami sotti nijeke shodhranor khub chesta korchi. Amar sathe sathe tui-o amake shudhre de na re... 🙏😖

Bolbo na, bolbo na kore onek kichu bole fellam. Jai hok, sorry re... Bad de.

Joto somoy lage laguk, but chol na, notun bochor ta notun intention, notun bhabna ar notun mindset niye shuru kori dujon mile.

Please... Abar-o bolchi, somoy laguk, but haat ta charis na. ❤️‍🩹

Jei situation-e achi, ma kasam, fete pore haate chole asbe kothay jacchi! Taka-poisha sesh hoye jabe bolei taka bachacchi. Kaj shuru korchi, ekta notun kajer plan-o baniye niyechi. Ota 15th January theke shuru korbo. Eta keu jane na, Alamgir, Aktib, Samim keu na... Sudhu tui janis.

Jai hok...

Notun bochor ta khub bhalo bhabe katash. Rate chhade jawa bondho kor ar thikthak khawa-dawa shuru kor. Mone nei, biye-te mehendi poriye dite hobe... 😁🫢

Pet betha hole kintu sabdhane thakbi. Beshi ulto-palto khawa bondho kor ar nijer jotno nibi. Puchkii amar... 🫠📌😁

Notun bochor ta sudhu tor jonno... ❤️‍🩹😇✨



        <br><br>

        Happy New Year 2027, Puchkii! 🥹❤️‍🩹
    `;
/* ======================================
   TANUSREE REPLY - FORMSPREE
====================================== */

replyBtn.addEventListener("click", async () => {

    const reply = replyText.value.trim();

    if (!reply) {
        alert("Age tomar moner kotha lekho Puchkii ❤️");
        return;
    }

    replyBtn.disabled = true;
    replyBtn.textContent = "Sending... 💗";

    const formData = new FormData();
    formData.append("message", reply);
    formData.append("_subject", "Puchkii sent a reply ❤️");

    try {
        const response = await fetch(
            "https://formspree.io/f/moewbyvy",
            {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (response.ok) {
            alert("Tomar reply Bittu-r kache chole geche ❤️‍🩹");
            replyText.value = "";
        } else {
            alert("Reply pathano jayni. Abar try koro.");
        }

    } catch (error) {
        alert("Internet connection check kore abar try koro.");
    }

    replyBtn.disabled = false;
    replyBtn.textContent = "Send My Reply ❤️";
});
  
    });