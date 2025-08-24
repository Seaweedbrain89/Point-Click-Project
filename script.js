// Referências aos elementos HTML principais do jogo
const gameContainer = document.getElementById('game-container');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const playerNameDisplay = document.getElementById('player-name');
const highScoresList = document.getElementById('high-scores-list');
const gameEndMessage = document.getElementById('game-end-message');
const finalScoreDisplay = document.getElementById('final-score');
const playAgainButton = document.getElementById('play-again-button');
const restartButton = document.getElementById('restart-button');
const backToMenuButton = document.getElementById('back-to-menu-button');

// Referências aos novos elementos do menu
const startMenu = document.getElementById('start-menu');
const gameArea = document.getElementById('game-area');
const startButton = document.getElementById('start-button');
const optionsButton = document.getElementById('options-button');
const instructionsButton = document.getElementById('instructions-button');
const instructionsModal = document.getElementById('instructions-modal');
const closeInstructionsButton = document.querySelector('.close-instructions-button');
const optionsModal = document.getElementById('options-modal');
const closeOptionsButton = document.querySelector('.close-options-button');

// Elementos do modal de opções
const difficultyRadios = document.querySelectorAll('input[name="difficulty"]');
const characterRadios = document.querySelectorAll('input[name="character"]');
const saveOptionsButton = document.getElementById('save-options-button');
const clearScoresButton = document.getElementById('clear-scores-button');
const colorblindModeToggle = document.getElementById('colorblind-mode-toggle');
const customCharacterWarning = document.getElementById('custom-character-warning');
const muteMusicToggle = document.getElementById('mute-music-toggle'); // Referência ao novo toggle de música


// Novos elementos para a contagem regressiva
const countdownOverlay = document.getElementById('countdown-overlay');
const countdownNumber = document.getElementById('countdown-number');


// Variáveis de estado do jogo
let score = 0;
let timeLeft = 10;
let timer;
let gameActive = false;
let playerName;
let currentDifficulty = localStorage.getItem('difficulty') || 'medium';
let isColorblindModeActive = localStorage.getItem('colorblindMode') === 'true';
let currentSelectedCharacter = localStorage.getItem('selectedCharacter') || 'fairy';
let isMusicMuted = localStorage.getItem('isMusicMuted') === 'true'; // Nova variável de estado
let buttonWidth = 50;
let buttonHeight = 50;

// Emojis e URL do personagem "Teacher"
const fairyEmoji = '🧚‍♀️';
const ghostEmoji = '👻';
const teacherCharacterImageUrl = "https://i.imgur.com/Dper8W6.png"; 


// --- Configuração da Música de Fundo com Tone.js (Vibe AGITADA) ---
let leadSynth = null;
let bassSynth = null;
let drumSnare = null;
let musicPart = null;
let bassPart = null;
let snarePart = null;

async function startMusic() {
    if (isMusicMuted) { // Não inicia a música se estiver mutado
        console.log("Música mutada. Não iniciando.");
        return;
    }
    if (typeof Tone === 'undefined') {
        console.warn("Tone.js não está carregado. A música não tocará.");
        return; 
    }
    if (Tone.context.state !== 'running') {
        try {
            await Tone.start();
        } catch (e) {
            console.error("Falha ao iniciar o contexto de áudio do Tone.js:", e);
            return;
        }
    }

    if (!leadSynth) {
        leadSynth = new Tone.Synth({
            oscillator: { type: 'sawtooth' },
            envelope: { attack: 0.001, decay: 0.1, sustain: 0.05, release: 0.1 }
        }).toDestination();
    }
    if (!bassSynth) {
        bassSynth = new Tone.Synth({
            oscillator: { type: 'triangle' },
            envelope: { attack: 0.01, decay: 0.1, sustain: 0.05, release: 0.05 }
        }).toDestination();
    }
    if (!drumSnare) {
        drumSnare = new Tone.NoiseSynth({
            envelope: { attack: 0.001, decay: 0.08, sustain: 0.0, release: 0.05 }
        }).toDestination();
    }

    if (musicPart) musicPart.dispose();
    if (bassPart) bassPart.dispose();
    if (snarePart) snarePart.dispose();
    
    musicPart = new Tone.Part((time, note) => {
        leadSynth.triggerAttackRelease(note.note, note.duration, time, note.velocity);
    }, [
        { time: "0:0", note: "C5", duration: "16n", velocity: 0.8 }, { time: "0:0:2", note: "D5", duration: "16n", velocity: 0.8 },
        { time: "0:1", note: "E5", duration: "16n", velocity: 0.8 }, { time: "0:1:2", note: "F5", duration: "16n", velocity: 0.8 },
        { time: "0:2", note: "G5", duration: "16n", velocity: 0.8 }, { time: "0:2:2", note: "F5", duration: "16n", velocity: 0.8 },
        { time: "0:3", note: "E5", duration: "16n", velocity: 0.8 }, { time: "0:3:2", note: "D5", duration: "16n", velocity: 0.8 },

        { time: "1:0", note: "C5", duration: "16n", velocity: 0.8 }, { time: "1:0:2", note: "D5", duration: "16n", velocity: 0.8 },
        { time: "1:1", note: "E5", duration: "16n", velocity: 0.8 }, { time: "1:1:2", note: "F5", duration: "16n", velocity: 0.8 },
        { time: "1:2", note: "G5", duration: "16n", velocity: 0.8 }, { time: "1:2:2", note: "A5", duration: "16n", velocity: 0.8 },
        { time: "1:3", note: "G5", duration: "16n", velocity: 0.8 }, { time: "1:3:2", note: "F5", duration: "16n", velocity: 0.8 },

        { time: "2:0", note: "Bb4", duration: "16n", velocity: 0.8 }, { time: "2:0:2", note: "C5", duration: "16n", velocity: 0.8 },
        { time: "2:1", note: "D5", duration: "16n", velocity: 0.8 }, { time: "2:1:2", note: "Eb5", duration: "16n", velocity: 0.8 },
        { time: "2:2", note: "F5", duration: "16n", velocity: 0.8 }, { time: "2:2:2", note: "Eb5", duration: "16n", velocity: 0.8 },
        { time: "2:3", note: "D5", duration: "16n", velocity: 0.8 }, { time: "2:3:2", note: "C5", duration: "16n", velocity: 0.8 },
        
        { time: "3:0", note: "Bb4", duration: "16n", velocity: 0.8 }, { time: "3:0:2", note: "C5", duration: "16n", velocity: 0.8 },
        { time: "3:1", note: "D5", duration: "16n", velocity: 0.8 }, { time: "3:1:2", note: "Eb5", duration: "16n", velocity: 0.8 },
        { time: "3:2", note: "F5", duration: "16n", velocity: 0.8 }, { time: "3:2:2", note: "G5", duration: "16n", velocity: 0.8 },
        { time: "3:3", note: "F5", duration: "16n", velocity: 0.8 }, { time: "3:3:2", note: "Eb5", duration: "16n", velocity: 0.8 },
    ]).start(0);

    bassPart = new Tone.Part((time, note) => {
        bassSynth.triggerAttackRelease(note.note, note.duration, time, note.velocity);
    }, [
        { time: "0:0", note: "C2", duration: "8n", velocity: 0.6 }, { time: "0:2", note: "C2", duration: "8n", velocity: 0.6 },
        { time: "1:0", note: "C2", duration: "8n", velocity: 0.6 }, { time: "1:2", note: "C2", duration: "8n", velocity: 0.6 },
        { time: "2:0", note: "G1", duration: "8n", velocity: 0.6 }, { time: "2:2", note: "G1", duration: "8n", velocity: 0.6 },
        { time: "3:0", note: "G1", duration: "8n", velocity: 0.6 }, { time: "3:2", note: "G1", duration: "8n", velocity: 0.6 },
    ]).start(0);

    snarePart = new Tone.Part((time) => {
        drumSnare.triggerAttackRelease("16n", time, 0.4);
    }, [
        "0:0:1", "0:0:3", "0:1:1", "0:1:3", "0:2:1", "0:2:3", "0:3:1", "0:3:3",
        "1:0:1", "1:0:3", "1:1:1", "1:1:3", "1:2:1", "1:2:3", "1:3:1", "1:3:3",
        "2:0:1", "2:0:3", "2:1:1", "2:1:3", "2:2:1", "2:2:3", "2:3:1", "2:3:3",
        "3:0:1", "3:0:3", "3:1:1", "3:1:3", "3:2:1", "3:2:3", "3:3:1", "3:3:3",
    ]).start(0);


    Tone.Transport.bpm.value = 240;
    Tone.Transport.loop = true;
    Tone.Transport.loopEnd = "4m";

    if (Tone.Transport.state !== 'started') {
        Tone.Transport.start();
    }
}

function stopMusic() {
    if (typeof Tone === 'undefined') { 
        return; 
    }
    if (Tone.Transport.state === 'started') {
        Tone.Transport.stop();
    }
    if (musicPart) { musicPart.dispose(); musicPart = null; }
    if (bassPart) { bassPart.dispose(); bassPart = null; }
    if (snarePart) { snarePart.dispose(); snarePart = null; }
    if (leadSynth) { leadSynth.dispose(); leadSynth = null; }
    if (bassSynth) { bassSynth.dispose(); bassSynth = null; }
    if (drumSnare) { drumSnare.dispose(); drumSnare = null; }
}
// ---------------------------------------------------

// --- Lógica de Placar (High Scores) ---
function getHighScores() {
    const scores = JSON.parse(localStorage.getItem('highScores')) || [];
    return scores;
}

function saveScore(newScore) {
    let scores = getHighScores();
    scores = scores.filter(s => s.name !== newScore.name);
    scores = scores.filter(s => s.score !== newScore.score);
    scores.push(newScore);
    scores.sort((a, b) => b.score - a.score); 
    scores.splice(3);
    localStorage.setItem('highScores', JSON.stringify(scores));
}

function displayHighScores() {
    const scores = getHighScores();
    if (highScoresList) {
        highScoresList.innerHTML = scores.map(s => `
            <li>${s.name}: ${s.score}</li>
        `).join('');
    }
}

function clearScores() {
    localStorage.removeItem('highScores');
    displayHighScores();
    alert("O placar foi zerado!");
}
// ----------------------------------------

// --- Funções de Gerenciamento de UI (interface do usuário) ---
function showElement(element) {
    if (element) {
        element.style.display = 'flex'; 
    }
}

function hideElement(element) {
    if (element) {
        element.style.display = 'none';
    }
}

function showStartMenu() {
    stopMusic(); // Garante que a música para ao voltar para o menu
    hideElement(gameArea);
    hideElement(countdownOverlay);
    hideElement(optionsModal);
    hideElement(instructionsModal);
    showElement(startMenu);
    displayHighScores();
    // A música NÃO DEVE iniciar aqui no menu principal
}

function showGameArea() {
    hideElement(startMenu);
    showElement(gameArea); 
}

// Aplica as configurações de dificuldade (tamanho do botão)
function applyDifficultySettings() {
    if (currentSelectedCharacter === 'teacher') {
        // Tamanho maior para o personagem "Teacher"
        buttonWidth = 70; 
        buttonHeight = 70;
    } else {
        // Tamanhos baseados na dificuldade para os outros personagens
        switch (currentDifficulty) {
            case 'easy':
                buttonWidth = 60;
                buttonHeight = 60;
                break;
            case 'medium':
                buttonWidth = 50;
                buttonHeight = 50;
                break;
            case 'hard':
                buttonWidth = 40;
                buttonHeight = 40;
                break;
            default:
                buttonWidth = 50;
                buttonHeight = 50;
        }
    }
}

// Retorna uma cor de fundo aleatória ou uma cor para daltonismo (apenas para emojis)
function getCharacterBackgroundColor() {
    // Se o personagem "Teacher" estiver selecionado, o container não tem cor de fundo dinâmica.
    if (currentSelectedCharacter === 'teacher') {
        return 'transparent'; 
    }
    if (isColorblindModeActive) {
        return '#007BFF'; // Azul de alto contraste
    } else {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }
}

// Carrega as opções salvas e define o estado dos rádios e do checkbox
function loadOptions() {
    currentDifficulty = localStorage.getItem('difficulty') || 'medium';
    isColorblindModeActive = localStorage.getItem('colorblindMode') === 'true';
    currentSelectedCharacter = localStorage.getItem('selectedCharacter') || 'fairy';
    isMusicMuted = localStorage.getItem('isMusicMuted') === 'true'; // Carrega o estado do mudo

    difficultyRadios.forEach(radio => {
        if (radio.value === currentDifficulty) {
            radio.checked = true;
        }
    });

    characterRadios.forEach(radio => {
        if (radio.value === currentSelectedCharacter) {
            radio.checked = true;
        }
    });

    if (colorblindModeToggle) {
        colorblindModeToggle.checked = isColorblindModeActive;
    }
    
    // Define o estado do toggle de música
    if (muteMusicToggle) {
        muteMusicToggle.checked = isMusicMuted;
    }


    // Gerencia a visibilidade da mensagem de aviso
    if (customCharacterWarning) {
        if (currentSelectedCharacter === 'teacher') {
            showElement(customCharacterWarning);
        } else {
            hideElement(customCharacterWarning);
        }
    }
    
    // Desativa/ativa o modo daltonismo se o personagem for "Teacher"
    if (colorblindModeToggle) {
        colorblindModeToggle.disabled = (currentSelectedCharacter === 'teacher');
    }
}
// -----------------------------------------------------------

// --- Lógica Principal do Jogo ---
function promptForName() {
    let name = '';
    let isNameTaken = false;
    const scores = getHighScores();

    do {
        name = prompt("Qual é o seu nome?");
        if (!name) { 
            alert("O nome não pode ser vazio.");
            continue;
        }
        isNameTaken = scores.some(s => s.name.toLowerCase() === name.toLowerCase());
        if (isNameTaken) {
            alert("Esse nome já está no placar! Por favor, escolha outro.");
        }
    } while (isNameTaken || !name);

    playerName = name;
    if (playerNameDisplay) {
        playerNameDisplay.textContent = playerName;
    }
}

function startGame() {
    if (gameActive) return;
    gameActive = true;
    score = 0;
    timeLeft = 10;
    if (scoreDisplay) scoreDisplay.textContent = score;
    if (timeDisplay) timeDisplay.textContent = timeLeft;
    
    if (gameContainer) {
        gameContainer.style.pointerEvents = 'auto';
        gameContainer.style.opacity = 1;
    }
    hideElement(gameEndMessage);
    
    applyDifficultySettings(); // Aplica as configurações ANTES de criar o primeiro botão
    // A música agora só inicia se não estiver mutada
    if (!isMusicMuted) {
        startMusic();
    }

    timer = setInterval(() => {
        timeLeft--;
        if (timeDisplay) timeDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            gameActive = false;
            if (gameContainer) {
                gameContainer.style.pointerEvents = 'none';
                gameContainer.style.opacity = 0.5;
            }
            stopMusic(); // Música para quando o tempo acaba
            saveScore({ name: playerName, score: score });
            displayHighScores();
            if (finalScoreDisplay) finalScoreDisplay.textContent = score;
            showElement(gameEndMessage);
        }
    }, 1000);

    createAndMoveButton();
}

function startCountdown() {
    showGameArea();
    hideElement(gameEndMessage);
    showElement(countdownOverlay);
    let count = 3;
    if (countdownNumber) {
        countdownNumber.textContent = count;
    }

    const countdownTimer = setInterval(() => {
        count--;
        if (countdownNumber) {
            countdownNumber.textContent = count;
        }

        if (count <= 0) {
            clearInterval(countdownTimer);
            hideElement(countdownOverlay);
            startGame(); // O jogo começa APÓS a contagem
        }
    }, 1000);
}

function createAndMoveButton() {
    const existingCharacterContainer = document.querySelector('.game-character');
    if (existingCharacterContainer) {
        existingCharacterContainer.remove();
    }

    const characterContainer = document.createElement('div');
    characterContainer.className = 'game-character';
    
    // Define o tamanho do container do personagem com base na dificuldade
    characterContainer.style.width = `${buttonWidth}px`;
    characterContainer.style.height = `${buttonHeight}px`;

    // Lógica condicional para o tipo de personagem (emoji ou imagem)
    if (currentSelectedCharacter === 'teacher') {
        characterContainer.style.backgroundColor = 'transparent'; // Sem cor de fundo para imagem
        const characterImage = document.createElement('img');
        characterImage.src = teacherCharacterImageUrl;
        characterImage.alt = "Personagem Teacher";
        characterContainer.appendChild(characterImage);
    } else {
        characterContainer.style.backgroundColor = getCharacterBackgroundColor(); // Com cor de fundo dinâmica
        const emojiSpan = document.createElement('span');
        emojiSpan.textContent = (currentSelectedCharacter === 'fairy') ? fairyEmoji : ghostEmoji;
        characterContainer.appendChild(emojiSpan);
    }

    if (!gameContainer) {
        console.error("gameContainer não encontrado. Não é possível criar o botão.");
        return;
    }
    const gameContainerWidth = gameContainer.offsetWidth;
    const gameContainerHeight = gameContainer.offsetHeight;
    
    const maxX = gameContainerWidth - buttonWidth;
    const maxY = gameContainerHeight - buttonHeight;
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    characterContainer.style.left = randomX + 'px';
    characterContainer.style.top = randomY + 'px';

    characterContainer.addEventListener('mouseenter', () => {
        score++;
        if (scoreDisplay) scoreDisplay.textContent = score;
        createAndMoveButton();
    });

    gameContainer.appendChild(characterContainer);
}
// -----------------------------------------------------------

// --- Event Listeners (Ouvintes de Eventos) ---
if (startButton) {
    startButton.addEventListener('click', async () => {
        // Tenta iniciar o AudioContext com o gesto do usuário APENAS se a música não estiver mutada
        if (!isMusicMuted && typeof Tone !== 'undefined' && Tone.context.state !== 'running') {
            try {
                await Tone.start();
            } catch (e) {
                console.error("Falha ao retomar AudioContext no clique do botão 'Começar':", e);
            }
        }
        promptForName();
        startCountdown();
    });
}

if (optionsButton) {
    optionsButton.addEventListener('click', () => {
        loadOptions(); // Carrega as opções ao abrir o modal
        showElement(optionsModal);
    });
}

if (closeOptionsButton) {
    closeOptionsButton.addEventListener('click', () => {
        hideElement(optionsModal);
    });
}

if (saveOptionsButton) {
    saveOptionsButton.addEventListener('click', () => {
        // Salva a dificuldade
        const selectedDifficulty = document.querySelector('input[name="difficulty"]:checked').value;
        currentDifficulty = selectedDifficulty;
        localStorage.setItem('difficulty', currentDifficulty);
        
        // Salva o personagem selecionado
        const selectedCharacter = document.querySelector('input[name="character"]:checked').value;
        currentSelectedCharacter = selectedCharacter;
        localStorage.setItem('selectedCharacter', currentSelectedCharacter);

        // Salva o modo daltonismo (se não for personagem "Teacher")
        isColorblindModeActive = (currentSelectedCharacter !== 'teacher') && colorblindModeToggle.checked;
        localStorage.setItem('colorblindMode', isColorblindModeActive);

        // Salva o estado do mudo
        isMusicMuted = muteMusicToggle.checked;
        localStorage.setItem('isMusicMuted', isMusicMuted);

        applyDifficultySettings(); // Aplica imediatamente as novas configurações
        loadOptions(); // Recarrega opções para atualizar o estado do checkbox
        hideElement(optionsModal);
        
        // Aplica o estado da música imediatamente após salvar as opções
        if (isMusicMuted) {
            stopMusic();
        } else {
            // Se a música não está mutada, e o jogo NÃO está ativo,
            // podemos tentar iniciar a música (para tocar no menu se a opção for salva).
            // No entanto, como o requisito é NÃO TOCAR NO MENU, removemos a chamada aqui.
        }
    });
}

if (clearScoresButton) {
    clearScoresButton.addEventListener('click', () => {
        if (confirm("Tem certeza que deseja zerar o placar de pontuações?")) {
            clearScores();
            hideElement(optionsModal);
        }
    });
}

// Event listener para mudança nos botões de rádio do personagem
characterRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        if (radio.value === 'teacher' && customCharacterWarning) {
            showElement(customCharacterWarning);
            if (colorblindModeToggle) {
                colorblindModeToggle.disabled = true; // Desativa o toggle
                colorblindModeToggle.checked = false; // Garante que está desmarcado
            }
        } else {
            hideElement(customCharacterWarning);
            if (colorblindModeToggle) {
                colorblindModeToggle.disabled = false; // Ativa o toggle
            }
        }
    });
});


if (closeInstructionsButton) {
    closeInstructionsButton.addEventListener('click', () => {
        hideElement(instructionsModal);
    });
}

if (instructionsButton) {
    instructionsButton.addEventListener('click', () => {
        showElement(instructionsModal);
    });
}

if (playAgainButton) {
    playAgainButton.addEventListener('click', () => {
        startCountdown();
    });
}

if (restartButton) {
    restartButton.addEventListener('click', () => {
        promptForName();
        startCountdown();
    });
}

if (backToMenuButton) {
    backToMenuButton.addEventListener('click', () => {
        showStartMenu();
    });
}


// --- Inicialização do Jogo ---
loadOptions();
showStartMenu();
