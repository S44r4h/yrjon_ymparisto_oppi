'use strict';

/* Pelin asetukset */
const COLUMNS = 4;
const ROWS = 4;
const TOTAL_PIECES = COLUMNS * ROWS;
const IMAGE_URL = '../kuvat/suomen_kartta.png';
const SCORES_URL = '';
const MAX_SCORE = 20;
const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

const QUIZ_QUESTIONS = [
    { question: 'Mikä on Suomen pääkaupunki?', options: ['Helsinki', 'Turku', 'Tampere'], correctAnswer: 0 },
    { question: 'Minkä maiden kanssa Suomella on maaraja?', options: ['Ruotsi, Norja ja Venäjä', 'Ruotsi, Viro ja Norja', 'Norja, Venäjä ja Viro'], correctAnswer: 0 },
    { question: 'Missä Suomen maakunnassa sijaitsee kaupunki Turku?', options: ['Uusimaa', 'Varsinais-Suomi', 'Satakunta'], correctAnswer: 1 },
    { question: 'Mikä on Suomen suurin järvi?', options: ['Päijänne', 'Inarijärvi', 'Saimaa'], correctAnswer: 2 }
];

/* Pelin muuttujat */
let originalImageWidth = 400;
let originalImageHeight = 500;
let boardWidth = 400;
let boardHeight = 500;
let trayPieceWidth = 80;
let trayPieceHeight = 100;
let score = 0;
let quizScore = 0;
let currentQuestionIndex = 0;
let gamePhase = 'puzzle';
let boardState = Array(TOTAL_PIECES).fill(null);
let leftPieces = [];
let rightPieces = [];
let selectedPieceId = null;
let hoveredPieceId = null;
let magnifierActive = false;
let magnifierOpenedAt = 0;
let resizeTimer;

/* HTML-elementit */
const gameLayout = document.querySelector('.game-layout');
const gameArea = document.querySelector('.game-area');
const boardElement = document.getElementById('board');
const leftTray = document.getElementById('leftTray');
const rightTray = document.getElementById('rightTray');
const scoreElement = document.getElementById('scoreValue');
const messageBox = document.getElementById('victoryMessage');
const magnifier = document.getElementById('magnifier');
const restartButton = document.getElementById('restartBtn');
const fullscreenButton = document.getElementById('fullscreenBtn');
const instructions = document.querySelector('.instructions');
const backLink = document.getElementById('sidebarBackLink');

/* Ruudunlukijan ilmoitukset */
const announcement = document.createElement('div');
announcement.className = 'visually-hidden';
announcement.setAttribute('role', 'status');
announcement.setAttribute('aria-live', 'polite');
document.body.appendChild(announcement);

function announce(text) {
    announcement.textContent = '';
    setTimeout(() => { announcement.textContent = text; }, 30);
}

function isMobile() {
    return window.innerWidth <= MOBILE_BREAKPOINT;
}

function isTouch() {
    return window.matchMedia('(pointer: coarse)').matches;
}

function formatScore(value) {
    return String(value).replace('.', ',');
}

function updateScore() {
    scoreElement.textContent = `Pisteet: ${formatScore(score + quizScore)} / ${MAX_SCORE}`;
}

function clearSelection() {
    selectedPieceId = null;
    document.querySelectorAll('.piece.selected').forEach(piece => {
        piece.classList.remove('selected');
        piece.style.outline = '';
        piece.setAttribute('aria-pressed', 'false');
    });
}

function hideMagnifier() {
    magnifier.classList.add('hidden');
}

function syncInstructions() {
    instructions.open = window.innerWidth > TABLET_BREAKPOINT;
}

/* Laskee laudan ja palojen koot käytettävissä olevan tilan mukaan */
function calculateDimensions() {
    const gap = parseFloat(getComputedStyle(gameArea).gap) || 0;
    const areaWidth = gameArea.clientWidth;
    let scale;

    if (isMobile()) {
        scale = Math.min(
            Math.max(1, areaWidth - 4) / originalImageWidth,
            window.innerHeight * 0.55 / originalImageHeight
        );
    } else {
        const layoutGap = parseFloat(getComputedStyle(gameLayout).gap) || 0;
        const sidebarWidth = window.innerWidth > TABLET_BREAKPOINT
            ? document.querySelector('.sidebar').getBoundingClientRect().width + layoutGap
            : 0;
        const width = Math.max(1, Math.min(areaWidth, gameLayout.clientWidth - sidebarWidth));
        const height = Math.max(120, window.innerHeight - (window.innerWidth <= TABLET_BREAKPOINT ? 170 : 90));
        const aspect = originalImageWidth / originalImageHeight;
        const widthScale = Math.max(1, width - 2 * gap - 56) /
            (originalImageWidth + 4 * (originalImageHeight / ROWS * aspect));
        scale = Math.min(height / originalImageHeight, widthScale);
    }

    boardWidth = Math.max(COLUMNS, Math.floor(originalImageWidth * scale / COLUMNS) * COLUMNS);
    boardHeight = Math.max(ROWS, Math.floor(originalImageHeight * scale / ROWS) * ROWS);

    if (isMobile()) {
        trayPieceWidth = Math.floor(boardWidth / COLUMNS * 0.85);
        trayPieceHeight = Math.floor(boardHeight / ROWS * 0.85);
        leftTray.style.width = '100%';
        leftTray.style.height = `${trayPieceHeight + 22}px`;
        rightTray.style.width = '';
        rightTray.style.height = '';
    } else {
        const trayHeight = boardHeight + 9;
        trayPieceHeight = Math.max(1, (trayHeight - 40) / ROWS);
        trayPieceWidth = trayPieceHeight * boardWidth / boardHeight;
        const trayWidth = Math.round(trayPieceWidth * 2 + 28);
        [leftTray, rightTray].forEach(tray => {
            tray.style.width = `${trayWidth}px`;
            tray.style.height = `${trayHeight}px`;
        });
    }
}

/* Aloittaa uuden pelin ja sekoittaa palat */
function startGame() {
    score = 0;
    quizScore = 0;
    currentQuestionIndex = 0;
    gamePhase = 'puzzle';
    boardState = Array(TOTAL_PIECES).fill(null);
    clearSelection();
    hoveredPieceId = null;
    magnifierActive = false;
    hideMagnifier();

    const pieces = Array.from({ length: TOTAL_PIECES }, (_, index) => index);
    for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }
    leftPieces = pieces.slice(0, 8);
    rightPieces = pieces.slice(8);
    boardElement.classList.remove('completed');
    messageBox.classList.add('hidden');
    messageBox.removeAttribute('role');
    messageBox.removeAttribute('aria-modal');
    calculateDimensions();
    updateView();
    announce('Uusi peli aloitettu. Valitse pala ja sen jälkeen ruutu.');
}

/* Suurentaa palan */
function showMagnifier(id) {
    const zoom = 2.2;
    const width = boardWidth * zoom / COLUMNS;
    const height = boardHeight * zoom / ROWS;
    const row = Math.floor(id / COLUMNS);
    const col = id % COLUMNS;
    magnifier.style.width = `${width}px`;
    magnifier.style.height = `${height}px`;
    magnifier.style.backgroundImage = `url("${IMAGE_URL}")`;
    magnifier.style.backgroundSize = `${boardWidth * zoom}px ${boardHeight * zoom}px`;
    magnifier.style.backgroundPosition = `${-col * width}px ${-row * height}px`;
    magnifier.classList.remove('hidden');
    magnifierOpenedAt = Date.now();
}

/* Valitsee palan hiirellä, kosketuksella tai näppäimistöllä */
function selectPiece(id) {
    if (gamePhase !== 'puzzle') return;
    if (selectedPieceId === id) {
        clearSelection();
        announce('Palan valinta peruttu.');
        return;
    }
    clearSelection();
    selectedPieceId = id;
    const piece = document.querySelector(`.piece[data-piece-id="${id}"]`);
    if (piece) {
        piece.classList.add('selected');
        piece.style.outline = '3px solid var(--copper)';
        piece.setAttribute('aria-pressed', 'true');
    }
    announce(`Pala ${id + 1} valittu. Valitse pelilaudan ruutu.`);
}

/* Luo palan. Laudalla pala on lukittu, laatikossa valittava painike */
function createPiece(id, onBoard, justLocked = false) {
    const width = onBoard ? boardWidth / COLUMNS : trayPieceWidth;
    const height = onBoard ? boardHeight / ROWS : trayPieceHeight;
    const row = Math.floor(id / COLUMNS);
    const col = id % COLUMNS;
    const piece = document.createElement(onBoard ? 'div' : 'button');
    piece.className = 'piece';
    piece.dataset.pieceId = id;
    piece.style.width = `${width}px`;
    piece.style.height = `${height}px`;
    piece.style.backgroundImage = `url("${IMAGE_URL}")`;
    piece.style.backgroundSize = `${width * COLUMNS}px ${height * ROWS}px`;
    piece.style.backgroundPosition = `${-col * width}px ${-row * height}px`;

    if (onBoard) {
        piece.classList.add('locked');
        piece.setAttribute('aria-hidden', 'true');
        if (!justLocked) piece.style.animation = 'none';
        return piece;
    }

    piece.type = 'button';
    piece.style.padding = '0';
    piece.style.backgroundColor = 'transparent';
    piece.setAttribute('aria-label', `Palapelin pala ${id + 1}`);
    piece.setAttribute('aria-pressed', selectedPieceId === id ? 'true' : 'false');
    piece.draggable = !isMobile() && !isTouch();

    piece.addEventListener('mouseenter', () => {
        hoveredPieceId = id;
        if (magnifierActive) showMagnifier(id);
    });
    piece.addEventListener('mouseleave', () => {
        hoveredPieceId = null;
        if (!isMobile() && !isTouch()) hideMagnifier();
    });

/*Pitkä painallus avaa suurennuslasin kosketusnäytöllä */
    let pressTimer;
    let longPress = false;
    let startX = 0;
    let startY = 0;
    piece.addEventListener('contextmenu', event => event.preventDefault());
    piece.addEventListener('touchstart', event => {
        longPress = false;
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
        clearTimeout(pressTimer);
        pressTimer = setTimeout(() => {
            longPress = true;
            showMagnifier(id);
        }, 350);
    }, { passive: true });
    piece.addEventListener('touchmove', event => {
        const touch = event.touches[0];
        if (Math.abs(touch.clientX - startX) > 10 || Math.abs(touch.clientY - startY) > 10) {
            clearTimeout(pressTimer);
        }
    }, { passive: true });
    piece.addEventListener('touchend', () => clearTimeout(pressTimer));
    piece.addEventListener('touchcancel', () => clearTimeout(pressTimer));

    piece.addEventListener('click', () => {
        if (longPress) {
            longPress = false;
            return;
        }
        hideMagnifier();
        selectPiece(id);
    });
    piece.addEventListener('dragstart', event => {
        selectedPieceId = id;
        event.dataTransfer.setData('text/plain', String(id));
        hideMagnifier();
        setTimeout(() => piece.classList.add('dragging'), 0);
    });
    piece.addEventListener('dragend', () => {
        piece.classList.remove('dragging');
        clearSelection();
    });
    return piece;
}

/* Päivittää pelilaudan, palalaatikot ja pisteet */
function updateView(changedSquare = null, scoreChange = 0, focusInfo = null) {
    
    if (isMobile() && rightPieces.length) {
        leftPieces.push(...rightPieces.splice(0));
    } else if (!isMobile() && rightPieces.length === 0 && leftPieces.length > 8) {
        const half = Math.ceil(leftPieces.length / 2);
        rightPieces.push(...leftPieces.splice(half));
    }

    boardElement.innerHTML = '';
    boardState.forEach((id, index) => {
        const square = document.createElement(id === null ? 'button' : 'div');
        square.className = 'square';
        square.dataset.squareIndex = index;
        square.style.width = `${boardWidth / COLUMNS}px`;
        square.style.height = `${boardHeight / ROWS}px`;

        if (id === null) {
            square.type = 'button';
            square.style.padding = '0';
            square.style.backgroundColor = 'transparent';
            square.setAttribute('aria-label', `Tyhjä ruutu ${index + 1}`);
            square.addEventListener('dragover', event => {
                event.preventDefault();
                square.classList.add('drop-target');
            });
            square.addEventListener('dragleave', () => square.classList.remove('drop-target'));
            square.addEventListener('drop', event => {
                event.preventDefault();
                square.classList.remove('drop-target');
                const idFromDrag = Number(event.dataTransfer.getData('text/plain'));
                if (Number.isInteger(idFromDrag) && idFromDrag >= 0 && idFromDrag < TOTAL_PIECES &&
                    (leftPieces.includes(idFromDrag) || rightPieces.includes(idFromDrag))) {
                    selectedPieceId = idFromDrag;
                    placePiece(index);
                }
            });
            square.addEventListener('click', () => {
                if (selectedPieceId === null) announce('Valitse ensin pala.');
                else placePiece(index);
            });
        } else {
            square.setAttribute('aria-label', `Ruutu ${index + 1}, valmis`);
            square.appendChild(createPiece(id, true, index === changedSquare && scoreChange > 0));
        }

        if (index === changedSquare && scoreChange !== 0) {
            const notification = document.createElement('span');
            notification.className = `score-notification ${scoreChange > 0 ? 'score-plus' : 'score-minus'}`;
            notification.textContent = scoreChange > 0 ? '+1' : '-0,5';
            notification.setAttribute('aria-hidden', 'true');
            square.appendChild(notification);
        }
        boardElement.appendChild(square);
    });

    leftTray.innerHTML = '';
    rightTray.innerHTML = '';
    leftPieces.forEach(id => leftTray.appendChild(createPiece(id, false)));
    rightPieces.forEach(id => rightTray.appendChild(createPiece(id, false)));
    if (selectedPieceId !== null) {
        const piece = document.querySelector(`.piece[data-piece-id="${selectedPieceId}"]`);
        if (piece) {
            piece.classList.add('selected');
            piece.style.outline = '3px solid var(--copper)';
        }
    }
    updateScore();

    if (gamePhase === 'puzzle' && boardState.every((id, index) => id === index)) {
        gamePhase = 'quiz-intro';
        boardElement.classList.add('completed');
        showPuzzleCompleted();
    } else if (focusInfo) {
        const selector = focusInfo.kind === 'piece'
            ? `.piece[data-piece-id="${focusInfo.id}"]`
            : `.square[data-square-index="${focusInfo.id}"]`;
        const target = document.querySelector(selector);
        if (target && target.matches('button')) target.focus();
    }
}

/* Tarkistaa, osuiko pala oikeaan ruutuun, laskee pisteet */
function placePiece(squareIndex) {
    if (gamePhase !== 'puzzle' || selectedPieceId === null || boardState[squareIndex] !== null) return;
    const id = selectedPieceId;
    const correct = id === squareIndex;
    if (correct) {
        const tray = leftPieces.includes(id) ? leftPieces : rightPieces;
        const position = tray.indexOf(id);
        if (position === -1) return;
        tray.splice(position, 1);
        boardState[squareIndex] = id;
        score += 1;
        clearSelection();
        const nextSquare = boardState.findIndex(value => value === null);
        updateView(squareIndex, 1, { kind: 'square', id: nextSquare });
        announce(`Oikein! Yksi piste. Ruutu ${squareIndex + 1} valmis.`);
    } else {
        score = Math.max(0, score - 0.5);
        clearSelection();
        updateView(squareIndex, -0.5, { kind: 'piece', id });
        announce('Väärä ruutu. Puoli pistettä vähennetty.');
    }
}

/* Näyttää pelin ilmoitukset dialogina, siirtää kohdistuksen sinne */
function showDialog(title, focusSelector) {
    messageBox.setAttribute('role', 'dialog');
    messageBox.setAttribute('aria-modal', 'true');
    messageBox.setAttribute('aria-label', title);
    messageBox.classList.remove('hidden');
    (messageBox.querySelector(focusSelector) || messageBox).focus();
}

/* Palapelin valmistuttua avataan tietovisan aloitus */
function showPuzzleCompleted() {
    let feedback = '🗺️ Kartta tuli valmiiksi! Ensi kerralla vähemmän harhaheittoja.';
    if (score === 16) feedback = '🏆 Täydellistä! Kokosit Suomen kartan täysin virheettömästi!';
    else if (score >= 12) feedback = '🎉 Hienoa työtä! Tunnet Suomen kartan erinomaisesti!';
    else if (score >= 7) feedback = '👍 Hyvä suoritus! Kartta on koossa.';
    messageBox.innerHTML = `
        <div class="victory-text">${feedback}</div>
        <div class="quiz-intro">Vielä muutama kysymys Suomen maantiedosta!</div>
        <button id="quizContinueBtn" class="quiz-next" type="button">Jatka</button>
    `;
    messageBox.querySelector('#quizContinueBtn').addEventListener('click', startQuiz);
    showDialog('Palapeli valmis', '#quizContinueBtn');
}

/* Aloittaa neljän kysymyksen tietovisan */
function startQuiz() {
    gamePhase = 'quiz';
    quizScore = 0;
    currentQuestionIndex = 0;
    showQuestion();
}

/* Näyttää yhden kysymyksen ja kolme vastausvaihtoehtoa */
function showQuestion() {
    const question = QUIZ_QUESTIONS[currentQuestionIndex];
    const number = currentQuestionIndex + 1;
    messageBox.innerHTML = `
        <div class="quiz-progress">Kysymys ${number} / ${QUIZ_QUESTIONS.length}</div>
        <div id="quizQuestionText" class="quiz-question"></div>
        <div class="quiz-options" role="group" aria-labelledby="quizQuestionText"></div>
        <div class="quiz-feedback hidden" role="status" aria-live="polite"></div>
        <button id="quizNextBtn" class="quiz-next hidden" type="button">${number === QUIZ_QUESTIONS.length ? 'Näytä lopputulos' : 'Seuraava kysymys'}</button>
    `;
    messageBox.querySelector('#quizQuestionText').textContent = question.question;
    const options = messageBox.querySelector('.quiz-options');
    question.options.forEach((text, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'quiz-option';
        button.textContent = text;
        button.addEventListener('click', () => checkAnswer(index));
        options.appendChild(button);
    });
    messageBox.querySelector('#quizNextBtn').addEventListener('click', nextQuestion);
    showDialog(`Tietovisa, kysymys ${number}`, '.quiz-option');
}

/* Tarkistaa vastauksen ja näyttää palautteen ennen jatkamista */
function checkAnswer(answerIndex) {
    if (gamePhase !== 'quiz') return;
    const question = QUIZ_QUESTIONS[currentQuestionIndex];
    const buttons = [...messageBox.querySelectorAll('.quiz-option')];
    if (buttons[answerIndex].disabled) return;
    buttons.forEach(button => { button.disabled = true; });
    buttons[question.correctAnswer].classList.add('quiz-correct');
    const feedback = messageBox.querySelector('.quiz-feedback');
    if (answerIndex === question.correctAnswer) {
        quizScore++;
        feedback.textContent = '✅ Oikein! +1 piste.';
    } else {
        buttons[answerIndex].classList.add('quiz-incorrect');
        feedback.textContent = `❌ Väärin! Oikea vastaus on ${question.options[question.correctAnswer]}.`;
    }
    updateScore();
    feedback.classList.remove('hidden');
    const next = messageBox.querySelector('#quizNextBtn');
    next.classList.remove('hidden');
    next.focus();
}

/* Siirtyy seuraavaan kysymykseen tai lopputulokseen */
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < QUIZ_QUESTIONS.length) showQuestion();
    else showFinalResults();
}

/* Näyttää yhteispisteet, tallentaa ne tulossivua varten */
function showFinalResults() {
    gamePhase = 'completed';
    const total = score + quizScore;
    let feedback = '🗺️ Hyvä yritys! Pelaamalla uudelleen voit oppia lisää Suomesta.';
    if (total === MAX_SCORE) feedback = '🏆 Täydellistä! Suoritit koko pelin virheettömästi!';
    else if (total >= 16) feedback = '🎉 Erinomaista! Tunnet Suomen maantiedettä todella hyvin!';
    else if (total >= 12) feedback = '👍 Hienoa työtä! Suomen maantiede on hyvin hallussa.';
    messageBox.innerHTML = `
        <div class="victory-score">Yhteispisteet: ${formatScore(total)} / ${MAX_SCORE}</div>
        <div class="victory-text">Palapeli: ${formatScore(score)} / ${TOTAL_PIECES}<br>Tietovisa: ${quizScore} / ${QUIZ_QUESTIONS.length}</div>
        <div class="victory-text">${feedback}</div>
        <button id="restartGameBtn" type="button">Pelaa uudelleen</button>
        <a href="${SCORES_URL || 'pistesivu.html'}" class="victory-scores-link">Näytä tulokset</a>
        <a href="${backLink.getAttribute('href')}" class="back-link victory-back-link">← Takaisin peleihin</a>
    `;
    messageBox.querySelector('#restartGameBtn').addEventListener('click', startGame);
    sessionStorage.setItem('loppuPisteetSusanna', total);
    showDialog('Pelin lopputulos', '#restartGameBtn');
}

/* Painikkeet ja muut tapahtumat */
restartButton.addEventListener('click', startGame);
fullscreenButton.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => alert('Selain esti koko näytön tilan.'));
});
document.addEventListener('fullscreenchange', () => {
    fullscreenButton.textContent = document.fullscreenElement ? 'Poistu koko näytöstä' : 'Koko näyttö';
});

/* Ikkunan koon muuttuessa lasketaan palojen mitat uudelleen */
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        const active = document.activeElement;
        let focusInfo = null;
        if (active?.dataset.pieceId !== undefined) focusInfo = { kind: 'piece', id: Number(active.dataset.pieceId) };
        else if (active?.dataset.squareIndex !== undefined) focusInfo = { kind: 'square', id: Number(active.dataset.squareIndex) };
        calculateDimensions();
        syncInstructions();
        if (gamePhase === 'puzzle') updateView(null, 0, focusInfo);
    }, 100);
});

/* Z suurentaa hiiren alla olevan palan. Esc peruu palan valinnan */
window.addEventListener('keydown', event => {
    if (event.key.toLowerCase() === 'z' && hoveredPieceId !== null) {
        magnifierActive = true;
        showMagnifier(hoveredPieceId);
    }
    if (event.key === 'Escape' && selectedPieceId !== null) {
        clearSelection();
        announce('Palan valinta peruttu.');
    }

    if (event.key === 'Tab' && !messageBox.classList.contains('hidden')) {
        const focusables = [...messageBox.querySelectorAll('button:not(:disabled):not(.hidden), a[href]')];
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === messageBox || !messageBox.contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !messageBox.contains(document.activeElement))) {
            event.preventDefault();
            first.focus();
        }
    }
});
window.addEventListener('keyup', event => {
    if (event.key.toLowerCase() === 'z') {
        magnifierActive = false;
        hideMagnifier();
    }
});
window.addEventListener('blur', () => {
    magnifierActive = false;
    hideMagnifier();
});
document.addEventListener('click', event => {
    if (window.innerWidth <= TABLET_BREAKPOINT && !instructions.contains(event.target)) instructions.open = false;
    if ((isMobile() || isTouch()) && Date.now() - magnifierOpenedAt > 500) hideMagnifier();
});

/* Ladataan karttakuva ennen pelin aloittamista */
function initializeGame() {
    syncInstructions();
    const image = new Image();
    image.onload = () => {
        originalImageWidth = image.naturalWidth;
        originalImageHeight = image.naturalHeight;
        calculateDimensions();
        startGame();
    };
    image.onerror = () => alert('Kuvaa "suomen_kartta.png" ei löytynyt!');
    image.src = IMAGE_URL;
}

initializeGame();