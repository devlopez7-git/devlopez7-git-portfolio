document.addEventListener("DOMContentLoaded", () => {
  // Constantes globais para configurações básicas
  const TEMPO_MEMORIZAR_CARTAS = 5000 // Tempo em milissegundos para memorizar as cartas ( = 5 segundos)
  const NIVEL_INICIAL = 1 // Nível inicial do jogo
  const TAMANHO_TEXTO = "clamp(1rem, 2.5vw, 1.5rem)" // Tamanho responsivo do texto
  const TAMANHO_IMAGEM = "100%" // Tamanho das imagens nas cartas

  // Objeto de configuração central do jogo
  const CONFIG = {
    // Temas das cartas organizados por categoria
    themes: {
      animals: [
        { pair: [{ name: "dog", display: "./images/cao.jpg", type: "img" }, { name: "dog", display: "./images/cao.jpg", type: "img" }] },
        { pair: [{ name: "cat", display: "./images/gato.jpg", type: "img" }, { name: "cat", display: "./images/gato.jpg", type: "img" }] },
        { pair: [{ name: "rabbit", display: "./images/coelho.jpg", type: "img" }, { name: "rabbit", display: "./images/coelho.jpg", type: "img" }] },
        { pair: [{ name: "fox", display: "./images/raposa.jpg", type: "img" }, { name: "fox", display: "./images/raposa.jpg", type: "img" }] },
        { pair: [{ name: "bear", display: "./images/urso.jpg", type: "img" }, { name: "bear", display: "./images/urso.jpg", type: "img" }] },
        { pair: [{ name: "panda", display: "./images/panda.jpg", type: "img" }, { name: "panda", display: "./images/panda.jpg", type: "img" }] },
      ],
      fruits: [
        { pair: [{ name: "apple", display: "./images/maca.jpg", type: "img" }, { name: "apple", display: "./images/maca.jpg", type: "img" }] },
        { pair: [{ name: "banana", display: "./images/banana.jpg", type: "img" }, { name: "banana", display: "./images/banana.jpg", type: "img" }] },
        { pair: [{ name: "orange", display: "./images/laranja.jpg", type: "img" }, { name: "orange", display: "./images/laranja.jpg", type: "img" }] },
        { pair: [{ name: "grapes", display: "./images/uva.jpg", type: "img" }, { name: "grapes", display: "./images/uva.jpg", type: "img" }] },
        { pair: [{ name: "strawberry", display: "./images/morango.jpg", type: "img" }, { name: "strawberry", display: "./images/morango.jpg", type: "img" }] },
        { pair: [{ name: "watermelon", display: "./images/melancia.jpg", type: "img" }, { name: "watermelon", display: "./images/melancia.jpg", type: "img" }] },
        { pair: [{ name: "pineapple", display: "./images/abacaxi.jpg", type: "img" }, { name: "pineapple", display: "./images/abacaxi.jpg", type: "img" }] },
        { pair: [{ name: "peach", display: "./images/pessego.jpg", type: "img" }, { name: "peach", display: "./images/pessego.jpg", type: "img" }] },
      ],
      space: [
        { pair: [{ name: "rocket", display: "./images/foguete.jpg", type: "img" }, { name: "rocket", display: "./images/foguete.jpg", type: "img" }] },
        { pair: [{ name: "star", display: "./images/estrela.jpg", type: "img" }, { name: "star", display: "./images/estrela.jpg", type: "img" }] },
        { pair: [{ name: "moon", display: "./images/lua.jpg", type: "img" }, { name: "moon", display: "./images/lua.jpg", type: "img" }] },
        { pair: [{ name: "sun", display: "./images/sol.jpg", type: "img" }, { name: "sun", display: "./images/sol.jpg", type: "img" }] },
        { pair: [{ name: "earth", display: "./images/terra.jpg", type: "img" }, { name: "earth", display: "./images/terra.jpg", type: "img" }] },
        { pair: [{ name: "saturn", display: "./images/saturno.jpg", type: "img" }, { name: "saturn", display: "./images/saturno.jpg", type: "img" }] },
        { pair: [{ name: "comet", display: "./images/cometa.jpg", type: "img" }, { name: "comet", display: "./images/cometa.jpg", type: "img" }] },
        { pair: [{ name: "alien", display: "./images/alien.jpg", type: "img" }, { name: "alien", display: "./images/alien.jpg", type: "img" }] },
        { pair: [{ name: "ufo", display: "./images/ovni.jpg", type: "img" }, { name: "ufo", display: "./images/ovni.jpg", type: "img" }] },
        { pair: [{ name: "telescope", display: "./images/telescopio.jpg", type: "img" }, { name: "telescope", display: "./images/telescopio.jpg", type: "img" }] },
      ],
    },

    // Configurações de aparência
    appearance: { textSize: TAMANHO_TEXTO, imageSize: TAMANHO_IMAGEM },

    // Definições de dificuldade
    difficulty: {
      easy: { rows: 3, columns: 4, description: "Fácil (3x4)" },
      medium: { rows: 4, columns: 4, description: "Médio (4x4)" },
      hard: { rows: 4, columns: 5, description: "Difícil (4x5)" },
    },

    // Níveis do jogo
    levels: [
      { id: 1, name: "Nível 1", difficulty: "easy", theme: "animals", timeLimit: 60, requiredScore: 0 },
      { id: 2, name: "Nível 2", difficulty: "medium", theme: "fruits", timeLimit: 90, requiredScore: 0 },
      { id: 3, name: "Nível 3", difficulty: "hard", theme: "space", timeLimit: 120, requiredScore: 0 },
    ],

    // Cores disponíveis para as cartas
    cardColors: {
      green: { background: "var(--cor-fundo-opcao)", border: "var(--cor-border-bottom-card)" },
      blue: { background: "var(--cor-fundo-opcao-blue)", border: "var(--cor-border-bottom-card-blue)" },
      purple: { background: "var(--cor-fundo-opcao-purple)", border: "var(--cor-border-bottom-card-purple)" },
      orange: { background: "var(--cor-destaque)", border: "var(--cor-border-bottom-botao)" },
    },

    // Tempos das animações em milissegundos
    animationTimes: {
      flip: 300,
      check: 500,
      wrong: 500,
      celebrate: 500,
      memorize: TEMPO_MEMORIZAR_CARTAS,
    },

    // Sistema de pontuação
    scoring: {
      basePoints: 100,
      timeBonus: 10,
      wrongPenalty: 10,
      levelMultiplier: 0.2,
      perfectBonus: 500,
    },

    // Configurações padrão do jogo
    defaultSettings: {
      cardColor: "green",
      soundEffects: true,
      vibrationEffects: true,
      currentLevel: NIVEL_INICIAL,
    },

    // Mensagens exibidas ao jogador
    messages: {
      perfect: "Incrível! Você encontrou todos os pares sem erros!",
      excellent: "Excelente! Você completou o nível muito rápido!",
      good: "Muito bom! Você completou o nível!",
      timeUp: "Tempo esgotado! Tente novamente.",
      levelComplete: "Nível concluído! Continue assim!",
      gameComplete: "Parabéns! Você completou todos os níveis! Pontuação total: ",
    },

    // Configuração dos sons do jogo
    sounds: {
      flip: { url: "./sounds/card-flip.mp3", volume: 0.5 },
      match: { url: "./sounds/correto.mp3", volume: 0.5 },
      wrong: { url: "./sounds/incorreto.mp3", volume: 0.5 },
      win: { url: "./sounds/victory.mp3", volume: 0.5 },
      click: { url: "./sounds/click.mp3", volume: 0.5 },
    },

    // Padrões de vibração
    vibrations: {
      flip: 50,
      match: [100, 50, 100],
      wrong: [200, 100, 200],
      win: [100, 50, 100, 50, 200],
      click: 1,
    },
  }

  // Inicialização dos elementos de áudio
  const audioElements = {}
  Object.keys(CONFIG.sounds).forEach((soundType) => {
    audioElements[soundType] = new Audio(CONFIG.sounds[soundType].url)
    audioElements[soundType].preload = "auto" // Pré-carrega os sons
    audioElements[soundType].volume = CONFIG.sounds[soundType].volume || 1.0 // Define volume padrão
  })

  // Variáveis de estado do jogo
  let cards = [] // Array de todas as cartas no tabuleiro
  let flippedCards = [] // Cartas viradas atualmente
  let matchedPairs = 0 // Número de pares encontrados
  let isChecking = false // Indica se está verificando um par
  let attempts = 0 // Total de tentativas
  let wrongAttempts = 0 // Tentativas erradas
  let timerInterval // Intervalo do temporizador
  let timeLeft = 0 // Tempo restante no nível
  let gameStarted = false // Indica se o jogo começou
  let gameOver = false // Indica se o jogo terminou
  let currentLevel = null // Nível atual
  let score = 0 // Pontuação do nível atual
  let totalScore = 0 // Pontuação total acumulada
  let settings = { ...CONFIG.defaultSettings } // Configurações do usuário
  let memorizePhase = true // Fase inicial de memorização
  let isFirstGame = true // Indica se é o primeiro jogo
  let completedLevels = [] // Níveis concluídos
  let clickBlocked = false // Bloqueia cliques durante animações

  // Embaralha um array usando o algoritmo Fisher-Yates
  function shuffleArray(array) {
    const newArray = [...array]
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
        ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
    }
    return newArray
  }

  // Formata o tempo em minutos:segundos
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  // Calcula a pontuação do jogador
  function calculateScore({ pairs, timeLeft, wrongAttempts, levelMultiplier = 1, perfectGame = false }) {
    const basePoints = pairs * CONFIG.scoring.basePoints
    const timeBonus = timeLeft * CONFIG.scoring.timeBonus
    const wrongPenalty = wrongAttempts * CONFIG.scoring.wrongPenalty
    const perfectBonus = perfectGame ? CONFIG.scoring.perfectBonus : 0
    return Math.max(0, Math.floor((basePoints + timeBonus - wrongPenalty + perfectBonus) * levelMultiplier))
  }

  // Reproduz um som específico
  function playSound(soundType) {
    if (!settings.soundEffects) return
    try {
      const audio = audioElements[soundType]
      if (audio) {
        audio.currentTime = 0
        audio.play().catch((error) => console.log("Erro ao reproduzir som:", error))
      }
    } catch (error) {
      console.log("Erro ao reproduzir som:", error)
    }
  }

  // Ativa a vibração do dispositivo
  function vibrate(vibrationType) {
    if (!settings.vibrationEffects || !window.navigator.vibrate) return
    const pattern = CONFIG.vibrations[vibrationType]
    if (pattern) window.navigator.vibrate(pattern)
  }

  // Salva as configurações no localStorage
  function saveSettings() {
    localStorage.setItem("memoryGameSettings", JSON.stringify(settings))
  }

  // Carrega as configurações do localStorage
  function loadSettings() {
    const savedSettings = localStorage.getItem("memoryGameSettings")
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings)
        settings = {
          ...settings,
          soundEffects: parsed.soundEffects !== undefined ? parsed.soundEffects : settings.soundEffects,
          vibrationEffects: parsed.vibrationEffects !== undefined ? parsed.vibrationEffects : settings.vibrationEffects,
          cardColor: parsed.cardColor || settings.cardColor,
          currentLevel: isFirstGame ? NIVEL_INICIAL : parsed.currentLevel || settings.currentLevel,
        }
      } catch (e) {
        console.log("Erro ao carregar configurações, usando padrões:", e)
        settings = { ...CONFIG.defaultSettings }
      }
    } else {
      settings = { ...CONFIG.defaultSettings }
    }
  }

  // Salva o progresso do jogo no localStorage
  function saveProgress() {
    const progress = {
      currentLevel: Math.max(settings.currentLevel, currentLevel?.id || NIVEL_INICIAL),
      totalScore: totalScore,
      completedLevels: completedLevels,
    }
    localStorage.setItem("memoryGameProgress", JSON.stringify(progress))
  }

  // Carrega o progresso do jogo do localStorage
  function loadProgress() {
    const savedProgress = localStorage.getItem("memoryGameProgress")
    if (savedProgress) {
      try {
        const progress = JSON.parse(savedProgress)
        if (!isFirstGame) settings.currentLevel = progress.currentLevel || settings.currentLevel
        totalScore = progress.totalScore || 0
        completedLevels = progress.completedLevels || []
      } catch (e) {
        console.log("Erro ao carregar progresso, resetando:", e)
        totalScore = 0
        completedLevels = []
      }
    }
  }

  // Retorna o nível correspondente ao ID fornecido
  function getLevel(levelId) {
    return CONFIG.levels.find((level) => level.id === levelId) || CONFIG.levels[0]
  }

  // Verifica se existe um próximo nível
  function canAdvanceToNextLevel() {
    const nextLevelId = currentLevel.id + 1
    const nextLevel = CONFIG.levels.find((level) => level.id === nextLevelId)
    return nextLevel !== undefined
  }

  // Calcula a classificação por estrelas
  function getStarRating() {
    return Math.min(currentLevel.id, 3)
  }

  // Calcula a pontuação máxima possível no nível atual
  function getMaxPossibleScore() {
    const difficulty = CONFIG.difficulty[currentLevel.difficulty]
    const totalPairs = (difficulty.rows * difficulty.columns) / 2
    const levelMultiplier = 1 + (currentLevel.id - 1) * CONFIG.scoring.levelMultiplier
    return calculateScore({
      pairs: totalPairs,
      timeLeft: currentLevel.timeLimit,
      wrongAttempts: 0,
      levelMultiplier,
      perfectGame: true,
    })
  }

  // Exibe uma tela específica
  function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((screen) => screen.classList.remove("active"))
    const screen = document.getElementById(screenId)
    if (screen) screen.classList.add("active")
  }

  // Abre o modal de configurações
  function openSettingsModal() {
    const modal = document.getElementById("settings-modal")
    if (modal) modal.classList.add("active")
  }

  // Fecha o modal de configurações
  function closeSettingsModal() {
    const modal = document.getElementById("settings-modal")
    if (modal) modal.classList.remove("active")
  }

  // Carrega as configurações para a interface do usuário
  function loadSettingsToUI() {
    const colorOptions = document.querySelectorAll(".color-option")
    colorOptions.forEach((option) => {
      option.classList.remove("selected")
      if (option.dataset.color === settings.cardColor) option.classList.add("selected")
    })
    const soundEffectsCheckbox = document.getElementById("sound-effects")
    if (soundEffectsCheckbox) soundEffectsCheckbox.checked = settings.soundEffects
    const vibrationEffectsCheckbox = document.getElementById("vibration-effects")
    if (vibrationEffectsCheckbox) vibrationEffectsCheckbox.checked = settings.vibrationEffects
  }

  // Obtém as configurações da interface do usuário
  function getSettingsFromUI() {
    const colorOption = document.querySelector(".color-option.selected")
    settings.cardColor = colorOption ? colorOption.dataset.color : "green"
    const soundEffectsCheckbox = document.getElementById("sound-effects")
    settings.soundEffects = soundEffectsCheckbox ? soundEffectsCheckbox.checked : true
    const vibrationEffectsCheckbox = document.getElementById("vibration-effects")
    settings.vibrationEffects = vibrationEffectsCheckbox ? vibrationEffectsCheckbox.checked : true
    saveSettings()
  }

  // Atualiza a informação do nível atual na interface
  function updateLevelInfo(level) {
    const levelElement = document.getElementById("current-level")
    if (levelElement) levelElement.textContent = level
    else console.error("Elemento 'current-level' não encontrado")
  }

  // Atualiza o temporizador na interface
  function updateTimer() {
    const timerElement = document.getElementById("timer")
    if (timerElement) {
      timerElement.textContent = formatTime(timeLeft)
      timerElement.classList.toggle("time-alert", timeLeft <= 10) // Alerta visual nos últimos 10 segundos
    } else console.error("Elemento 'timer' não encontrado")
  }

  // Atualiza a pontuação na interface
  function updateScore() {
    const scoreElement = document.getElementById("score")
    if (scoreElement) scoreElement.textContent = score
    else console.error("Elemento 'score' não encontrado")
  }

  // Atualiza a informação de pares na interface
  function updatePairsInfo() {
    const foundElement = document.getElementById("pairs-found")
    const totalElement = document.getElementById("total-pairs")
    const totalPairs = cards.length / 2
    if (foundElement) foundElement.textContent = matchedPairs
    else console.error("Elemento 'pairs-found' não encontrado")
    if (totalElement) totalElement.textContent = totalPairs
    else console.error("Elemento 'total-pairs' não encontrado")
  }

  // Atualiza a barra de progresso na interface
  function updateProgressBar() {
    const progressFill = document.getElementById("progress-fill")
    const totalPairs = cards.length / 2
    const percentage = (matchedPairs / totalPairs) * 100
    if (progressFill) progressFill.style.width = `${percentage}%`
    else console.error("Elemento 'progress-fill' não encontrado")
  }

  // Atualiza a tela de resultados
  function updateResultScreen(success) {
    let title, message
    if (success) {
      if (wrongAttempts === 0) {
        title = "Perfeito!"
        message = CONFIG.messages.perfect
      } else if (timeLeft > currentLevel.timeLimit / 2) {
        title = "Excelente!"
        message = CONFIG.messages.excellent
      } else {
        title = "Muito Bom!"
        message = CONFIG.messages.good
      }
    } else {
      title = "Tempo Esgotado!"
      message = CONFIG.messages.timeUp
    }
    const titleElement = document.getElementById("result-title")
    if (titleElement) titleElement.textContent = title
    const messageElement = document.getElementById("result-message")
    if (messageElement) messageElement.textContent = message
    const timeElement = document.getElementById("final-time")
    if (timeElement) timeElement.textContent = formatTime(currentLevel.timeLimit - timeLeft)
    const movesElement = document.getElementById("final-moves")
    if (movesElement) movesElement.textContent = attempts
    const scoreElement = document.getElementById("final-score")
    if (scoreElement) scoreElement.textContent = score

    const starElements = document.querySelectorAll(".star")
    const stars = getStarRating()
    starElements.forEach((star, index) => star.classList.toggle("active", index < stars))

    const nextLevelButton = document.getElementById("next-level")
    if (nextLevelButton) {
      if (success && canAdvanceToNextLevel()) {
        nextLevelButton.removeAttribute("disabled")
        nextLevelButton.style.opacity = "1"
      } else {
        nextLevelButton.setAttribute("disabled", "disabled")
        nextLevelButton.style.opacity = "0.5"
      }
    }
  }

  // Exibe mensagem de conclusão do jogo
  function showGameCompleteMessage() {
    const titleElement = document.getElementById("result-title")
    const messageElement = document.getElementById("result-message")
    const nextLevelButton = document.getElementById("next-level")
    const scoreElement = document.getElementById("final-score")
    if (titleElement) titleElement.textContent = "Parabéns!"
    if (messageElement) messageElement.textContent = CONFIG.messages.gameComplete + totalScore
    if (scoreElement) scoreElement.textContent = totalScore

    const starElements = document.querySelectorAll(".star")
    starElements.forEach((star, index) => star.classList.toggle("active", index < 3))

    if (nextLevelButton) {
      nextLevelButton.textContent = "Reiniciar Jogo"
      nextLevelButton.style.display = "block"
      nextLevelButton.removeAttribute("disabled")
      nextLevelButton.style.opacity = "1"
      nextLevelButton.removeEventListener("click", nextLevel)
      nextLevelButton.addEventListener(
        "click",
        () => {
          settings.currentLevel = NIVEL_INICIAL
          saveSettings()
          totalScore = 0
          completedLevels = []
          saveProgress()
          playSound("click")
          vibrate("click")
          initGame(NIVEL_INICIAL)
        },
        { once: true },
      )
    }
    showScreen("result-screen")
  }

  // Inicializa um novo nível do jogo
  function initGame(levelId) {
    if (isFirstGame) {
      levelId = NIVEL_INICIAL
      isFirstGame = false
    }
    resetGameState()
    currentLevel = getLevel(levelId)
    timeLeft = currentLevel.timeLimit
    updateLevelInfo(currentLevel.id)
    updateTimer()
    updateScore()
    createCards()
    updatePairsInfo()
    updateProgressBar()
    showScreen("game-screen")
    memorizePhase = true
    showAllCards()
    setTimeout(() => {
      hideAllCards()
      memorizePhase = false
    }, CONFIG.animationTimes.memorize)
  }

  // Mostra todas as cartas durante a fase de memorização
  function showAllCards() {
    cards.forEach((card) => card.element.classList.add("flipped"))
  }

  // Esconde todas as cartas não combinadas após a memorização
  function hideAllCards() {
    cards.forEach((card) => {
      if (!card.matched) card.element.classList.remove("flipped")
    })
  }

  // Reseta o estado do jogo
  function resetGameState() {
    const gameBoard = document.getElementById("game-board")
    if (gameBoard) gameBoard.innerHTML = ""
    cards = []
    flippedCards = []
    matchedPairs = 0
    attempts = 0
    wrongAttempts = 0
    isChecking = false
    gameStarted = false
    gameOver = false
    score = 0
    memorizePhase = true
    clickBlocked = false
    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }
  }

  // Cria as cartas no tabuleiro
  function createCards() {
    const gameBoard = document.getElementById("game-board")
    if (!gameBoard) {
      console.error("Tabuleiro 'game-board' não encontrado")
      return
    }
    const difficultyName = currentLevel.difficulty
    const difficulty = CONFIG.difficulty[difficultyName]
    const themeName = currentLevel.theme
    const theme = CONFIG.themes[themeName]
    const totalPairs = (difficulty.rows * difficulty.columns) / 2

    if (theme.length < totalPairs) {
      console.error(`Tema '${themeName}' não tem pares suficientes (${theme.length} < ${totalPairs})`)
      return
    }

    const cardColor = CONFIG.cardColors[settings.cardColor] || CONFIG.cardColors.green
    gameBoard.style.gridTemplateColumns = `repeat(${difficulty.columns}, minmax(0, 1fr))`
    gameBoard.style.aspectRatio = null

    const selectedPairs = theme.slice(0, totalPairs)
    const cardPairs = []
    selectedPairs.forEach((pairObj) => {
      cardPairs.push(pairObj.pair[0])
      cardPairs.push(pairObj.pair[1])
    })
    const shuffledCards = shuffleArray(cardPairs)

    shuffledCards.forEach((card, index) => {
      const cardElement = document.createElement("div")
      cardElement.className = "card"
      cardElement.dataset.index = index
      cardElement.dataset.name = card.name

      const cardFront = document.createElement("div")
      cardFront.className = "card-face card-front"
      cardFront.style.backgroundColor = cardColor.background
      cardFront.style.borderColor = cardColor.border

      const cardBack = document.createElement("div")
      cardBack.className = "card-face card-back"

      if (card.type === "img") {
        const img = document.createElement("img")
        img.src = card.display
        img.alt = card.name
        img.onerror = () => console.error(`Erro ao carregar imagem: ${card.display}`)
        cardBack.appendChild(img)
      } else if (card.type === "text") {
        const span = document.createElement("span")
        span.className = "card-text"
        span.textContent = card.display
        cardBack.appendChild(span)
      }

      cardElement.appendChild(cardFront)
      cardElement.appendChild(cardBack)
      cardElement.addEventListener("click", flipCard)
      gameBoard.appendChild(cardElement)

      cards.push({
        element: cardElement,
        name: card.name,
        matched: false,
      })
    })
  }

  // Inicia o temporizador do jogo
  function startTimer() {
    if (timerInterval) return
    gameStarted = true
    timerInterval = setInterval(() => {
      timeLeft--
      updateTimer()
      if (timeLeft <= 0) endGame(false)
    }, 1000)
  }

  // Vira uma carta ao clicar
  function flipCard() {
    if (memorizePhase || isChecking || gameOver || clickBlocked) return
    const index = Number.parseInt(this.dataset.index)
    const card = cards[index]
    if (flippedCards.includes(index) || card.matched) return
    if (!gameStarted) startTimer()
    this.classList.add("flipped")
    flippedCards.push(index)
    playSound("flip")
    vibrate("flip")
    if (flippedCards.length === 2) {
      attempts++
      checkForMatch()
    }
  }

  // Verifica se as duas cartas viradas formam um par
  function checkForMatch() {
    isChecking = true
    clickBlocked = true
    const [firstIndex, secondIndex] = flippedCards
    const firstCard = cards[firstIndex]
    const secondCard = cards[secondIndex]
    if (!firstCard.name || !secondCard.name) {
      console.error("Nome da carta inválido:", firstCard, secondCard)
      flippedCards = []
      isChecking = false
      clickBlocked = false
      return
    }
    const levelMultiplier = 1 + (currentLevel.id - 1) * CONFIG.scoring.levelMultiplier

    if (firstCard.name === secondCard.name) {
      setTimeout(() => {
        firstCard.element.classList.add("matched")
        secondCard.element.classList.add("matched")
        playSound("match")
        vibrate("match")
        firstCard.matched = true
        secondCard.matched = true
        flippedCards = []
        matchedPairs++
        score += Math.floor(CONFIG.scoring.basePoints * levelMultiplier)
        updateScore()
        updatePairsInfo()
        updateProgressBar()
        isChecking = false
        clickBlocked = false
        if (matchedPairs === cards.length / 2) endGame(true)
      }, CONFIG.animationTimes.check)
    } else {
      wrongAttempts++
      setTimeout(() => {
        firstCard.element.classList.add("wrong")
        secondCard.element.classList.add("wrong")
        playSound("wrong")
        vibrate("wrong")
        score = Math.max(0, score - CONFIG.scoring.wrongPenalty)
        updateScore()
        setTimeout(() => {
          firstCard.element.classList.remove("flipped", "wrong")
          secondCard.element.classList.remove("flipped", "wrong")
          flippedCards = []
          isChecking = false
          clickBlocked = false
        }, CONFIG.animationTimes.wrong)
      }, CONFIG.animationTimes.flip)
    }
  }

  // Finaliza o jogo
  function endGame(success) {
    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }
    gameOver = true
    if (success) {
      if (!completedLevels.includes(currentLevel.id)) {
        completedLevels.push(currentLevel.id)
      }
      const levelMultiplier = 1 + (currentLevel.id - 1) * CONFIG.scoring.levelMultiplier
      score = calculateScore({
        pairs: matchedPairs,
        timeLeft: timeLeft,
        wrongAttempts: wrongAttempts,
        levelMultiplier: levelMultiplier,
        perfectGame: wrongAttempts === 0,
      })
      totalScore += score
      if (currentLevel.id > settings.currentLevel) {
        settings.currentLevel = currentLevel.id
        saveSettings()
      }
      saveProgress()
      playSound("win")
      vibrate("win")
      updateResultScreen(true)
      if (currentLevel.id === CONFIG.levels.length) {
        showGameCompleteMessage()
      } else {
        showScreen("result-screen")
      }
    } else {
      updateResultScreen(false)
      showScreen("result-screen")
    }
  }

  // Avança para o próximo nível
  function nextLevel() {
    const nextLevelId = currentLevel.id + 1
    if (nextLevelId <= CONFIG.levels.length) {
      initGame(nextLevelId)
    }
  }

  // Reinicia o nível atual
  function restartLevel() {
    resetGameState()
    timeLeft = currentLevel.timeLimit
    updateLevelInfo(currentLevel.id)
    updateTimer()
    updateScore()
    createCards()
    updatePairsInfo()
    updateProgressBar()
    showScreen("game-screen")
    memorizePhase = true
    showAllCards()
    setTimeout(() => {
      hideAllCards()
      memorizePhase = false
    }, CONFIG.animationTimes.memorize)
  }

  // Retorna ao menu principal
  function returnToMenu() {
    showScreen("start-screen")
  }

  // Carrega configurações e progresso ao iniciar
  loadSettings()
  loadProgress()

  // Event listeners para interação com a interface
  document.getElementById("start-game").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    initGame(settings.currentLevel)
  })

  document.getElementById("open-settings").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    loadSettingsToUI()
    openSettingsModal()
  })

  document.getElementById("restart-game").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    restartLevel()
  })

  document.getElementById("back-to-menu").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    returnToMenu()
  })

  document.getElementById("next-level").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    nextLevel()
  })

  document.getElementById("replay-level").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    restartLevel()
  })

  document.getElementById("result-menu").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    returnToMenu()
  })

  document.getElementById("close-settings").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    closeSettingsModal()
  })

  document.getElementById("save-settings").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    getSettingsFromUI()
    closeSettingsModal()
  })

  document.getElementById("reset-settings").addEventListener("click", () => {
    playSound("click")
    vibrate("click")
    settings = { ...CONFIG.defaultSettings }
    saveSettings()
    loadSettingsToUI()
  })

  document.querySelectorAll(".color-option").forEach((option) => {
    option.addEventListener("click", () => {
      playSound("click")
      vibrate("click")
      document.querySelectorAll(".color-option").forEach((opt) => opt.classList.remove("selected"))
      option.classList.add("selected")
    })
  })
})