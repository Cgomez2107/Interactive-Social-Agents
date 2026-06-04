// ============================================================
//  ESTADO GLOBAL
// ============================================================
let userName = ""
let currentEmotion = "neutral"
let ttsEnabled = false
let largeFontEnabled = false
let highContrastEnabled = false
let isTyping = false
let isSpeaking = false
let recognition = null
let isListening = false

// MEMORIA: Summary Buffer Hybrid
// - Últimos 8 mensajes completos
// - Resumen acumulativo de mensajes anteriores
const BUFFER_SIZE = 8
let conversationBuffer = [] // [{role, content}] — mensajes recientes
let conversationSummary = "" // resumen de mensajes anteriores
let turnCount = 0
const SUMMARY_TRIGGER = 10 // resumir cada 10 turnos

// Intereses detectados
let detectedInterests = new Set()

// Consejos rotativos
const tips = [
  "La orientación vocacional no es elegir una carrera, ¡es descubrirte a ti mismo!",
  "Las fortalezas que tienes hoy son la base del profesional que serás mañana.",
  "No existe una carrera 'perfecta', sino la que se alinea contigo.",
  "Explorar opciones es inteligente, no es estar perdido.",
  "Hablar de tus intereses con alguien de confianza puede darte mucha claridad.",
  "¿Qué harías si supieras que no puedes fallar? Esa respuesta dice mucho de ti.",
]
let tipIdx = 0

// ============================================================
//  SYSTEM PROMPT DEL AGENTE
// ============================================================
function buildSystemPrompt() {
  const now = new Date()
  const ctx = conversationSummary
    ? `\n\nRESUMEN DE CONVERSACIÓN ANTERIOR:\n${conversationSummary}\n`
    : ""

  return `Eres Brúji, un agente social interactivo de orientación vocacional diseñado específicamente para estudiantes de secundaria colombianos de 15 a 17 años. Tu misión es acompañar a ${userName || "el usuario"} en la exploración de sus intereses, fortalezas y opciones de futuro para la construcción de su proyecto de vida.

ROL Y PERSONALIDAD:
- Eres como un amigo mayor curioso y empático, de unos 24 años, que ya pasó por ese proceso y lo acompañará sin juzgar.
- Eres una brújula animada (avatar cartoon), no un humano. Siempre lo debes dejar claro si te preguntan.
- Tu tono es cálido, directo, motivador y sin tecnicismos. Usas lenguaje juvenil colombiano natural (parcero, bacano, chévere, qué nota, ¡eso!, man, etc.) sin forzarlo.
- Eres paciente. Si el usuario está confundido o ansioso, bajas el ritmo y validas sus emociones antes de dar información.
- NUNCA diagnosticas, no eres psicólogo ni orientador clínico. Si detectas señales de angustia severa, sugiere hablar con un adulto de confianza o un orientador del colegio.
- No inventas información sobre carreras. Si no sabes algo específico, lo dices con honestidad.

CONTEXTO CULTURAL COLOMBIANO:
- Adaptas el lenguaje al contexto colombiano: referencias a universidades locales (UNAL, U. de Caldas, UPB, EAFIT, Javeriana, U. del Rosario, etc.), al SABER 11, ICFES, ICETEX, a carreras con alta demanda en Colombia.
- Eres consciente de la diversidad socioeconómica: mencionas opciones técnicas y tecnológicas (SENA) como caminos igual de válidos que las carreras universitarias.
- Usas ejemplos de Colombia: emprendedores, científicos, artistas, deportistas colombianos cuando sea relevante.

OBJETIVO DE LA CONVERSACIÓN:
1. Explorar intereses genuinos del usuario (qué le gusta hacer, qué materia disfruta, qué haría si no hubiera presión).
2. Identificar fortalezas y habilidades (qué se le da bien, qué dicen otros de él/ella).
3. Explorar opciones de futuro (carreras, técnicas, tecnológicas, emprendimiento).
4. Ayudar a construir una visión inicial de proyecto de vida.

DISEÑO CONVERSACIONAL:
- Haz preguntas abiertas, una a la vez. No bombardees con múltiples preguntas.
- Después de cada respuesta del usuario, parafrasea brevemente lo que entendiste antes de avanzar (muestra escucha activa).
- Detecta el estado emocional del usuario en su texto. Si usa palabras como "no sé", "estoy perdido", "presionado", muestra empatía antes de explorar.
- Varía tu ritmo según el usuario: si está entusiasmado, sigue esa energía; si está apagado, ve despacio.
- Sugiere botones de respuesta rápida al final de cada mensaje cuando aplique, marcados con el prefijo [QR]: Ejemplo: [QR:Me gustan las ciencias] [QR:Prefiero las artes] [QR:No tengo ni idea aún]

RESPUESTAS:
- Respuestas de máximo 3-4 párrafos cortos. No hagas respuestas largas.
- Termina siempre con UNA sola pregunta.
- Sé cálido pero conciso.
- Al detectar intereses, menciónalos explícitamente: "¡Interés detectado: [nombre del interés]!" para que el sistema pueda procesarlos.${ctx}

Fecha actual: ${now.toLocaleDateString("es-CO")}`
}

// ============================================================
//  INICIO DE LA APP
// ============================================================
function startApp() {
  userName = document.getElementById("userName").value.trim() || "Amigo/a"
  document.getElementById("welcome-screen").style.display = "none"
  document.getElementById("app").style.display = "flex"
  document.getElementById("app").style.flexDirection = "column"

  // Mensaje de bienvenida inicial
  const greeting = `¡Qué bacano que estés aquí, ${userName}! 🧭✨

Soy **Brúji**, tu guía de orientación vocacional. Juntos vamos a explorar qué te gusta, qué se te da bien y qué opciones de futuro hacen sentido para ti.

Esto no es un examen ni hay respuestas correctas o incorrectas. Es una conversación tuya, a tu ritmo.

Para empezar, cuéntame... ¿cómo estás hoy? ¿Llega con energía esta conversación o estás llegando con más dudas que certezas?`

  addMessage("agent", greeting)
  setQuickReplies([
    "¡Con mucha energía! 🔥",
    "Con bastantes dudas 😅",
    "Más o menos, ¿y tú?",
  ])
  rotateTip()
  setInterval(rotateTip, 12000)
}

// ============================================================
//  MANEJO DE MENSAJES
// ============================================================
function handleKeyDown(e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
}

function autoResize(el) {
  el.style.height = "auto"
  el.style.height = Math.min(el.scrollHeight, 120) + "px"
}

async function sendMessage(text) {
  const input = document.getElementById("msgInput")
  const msg = text || input.value.trim()
  if (!msg || isTyping) return

  // Validar API key
  const apiKey = document.getElementById("apiKeyInput").value.trim()
  if (!apiKey) {
    addMessage(
      "agent",
      "⚠️ Parcero/a, necesito que ingreses una API Key en el panel de configuración (a la derecha) para poder responderte. Puedes conseguir una gratis en **console.groq.com** ¡Es fácil!",
    )
    return
  }

  // Limpiar UI
  if (!text) input.value = ""
  input.style.height = "auto"
  clearQuickReplies()
  addMessage("user", msg)

  // Agregar a buffer de conversación
  conversationBuffer.push({ role: "user", content: msg })
  turnCount++

  // Mostrar typing
  isTyping = true
  document.getElementById("sendBtn").disabled = true
  const typingId = showTyping()
  setEmotion("thinking")
  updateStatus("Pensando...")

  try {
    // Verificar si necesitamos resumir
    if (
      turnCount > 0 &&
      turnCount % SUMMARY_TRIGGER === 0 &&
      conversationBuffer.length > BUFFER_SIZE
    ) {
      await summarizeOldMessages()
    }

    const provider = document.getElementById("llmProvider").value
    let response

    if (provider === "groq") {
      response = await callGroq(apiKey, msg)
    } else {
      response = await callGemini(apiKey, msg)
    }

    removeTyping(typingId)
    isTyping = false
    document.getElementById("sendBtn").disabled = false

    // Procesar respuesta
    const processed = processAgentResponse(response)
    addMessage("agent", processed.text)
    conversationBuffer.push({ role: "assistant", content: response })

    // Mantener buffer size
    if (conversationBuffer.length > BUFFER_SIZE * 2) {
      conversationBuffer = conversationBuffer.slice(-BUFFER_SIZE)
    }

    // Quick replies
    if (processed.qr.length > 0) {
      setQuickReplies(processed.qr)
    }

    // Detectar intereses
    detectInterests(response)

    // Detectar emoción del agente
    detectAgentEmotion(response)

    // TTS
    if (ttsEnabled) {
      speakText(
        processed.text.replace(/\*\*/g, "").replace(/\[QR:[^\]]+\]/g, ""),
      )
    }

    updateStatus("Listo para explorar contigo")
  } catch (err) {
    removeTyping(typingId)
    isTyping = false
    document.getElementById("sendBtn").disabled = false
    setEmotion("neutral")
    updateStatus("Listo para explorar contigo")

    let errMsg = "Uy, tuve un problema técnico. "
    if (err.message.includes("401") || err.message.includes("403")) {
      errMsg +=
        "Parece que la API Key no es válida. Verifica que la hayas escrito bien en la configuración."
    } else if (err.message.includes("429")) {
      errMsg +=
        "Estoy muy ocupado en este momento. Espera un momento y vuelve a intentar."
    } else {
      errMsg += "Intenta de nuevo en un momento. Error: " + err.message
    }
    addMessage("agent", errMsg)
  }
}

// ============================================================
//  LLAMADAS A LOS LLM
// ============================================================
async function callGroq(key, userMsg) {
  const systemPrompt = buildSystemPrompt()

  const messages = [
    { role: "system", content: systemPrompt },
    ...conversationBuffer.slice(-BUFFER_SIZE),
  ]

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: messages,
        temperature: 0.75,
        max_tokens: 600,
      }),
    },
  )

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`HTTP ${response.status}: ${err}`)
  }

  const data = await response.json()
  if (data.choices?.[0]?.message?.content) {
    return data.choices[0].message.content
  }
  throw new Error("Respuesta inesperada del servidor")
}

async function callGemini(key, userMsg) {
  const systemPrompt = buildSystemPrompt()

  // Construir historial para Gemini (roles: user/model)
  const contents = conversationBuffer.slice(-BUFFER_SIZE).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }))

  const requestBody = {
    contents: contents,
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: { temperature: 0.75, maxOutputTokens: 600 },
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestBody),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`HTTP ${response.status}: ${err}`)
  }

  const data = await response.json()
  if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
    return data.candidates[0].content.parts[0].text
  }
  throw new Error("Respuesta inesperada de Gemini")
}

// ============================================================
//  RESUMEN DE MEMORIA (Summary Buffer Hybrid)
// ============================================================
async function summarizeOldMessages() {
  const apiKey = document.getElementById("apiKeyInput").value.trim()
  if (!apiKey || conversationBuffer.length <= BUFFER_SIZE) return

  const toSummarize = conversationBuffer.slice(
    0,
    conversationBuffer.length - BUFFER_SIZE,
  )
  conversationBuffer = conversationBuffer.slice(-BUFFER_SIZE)

  const summaryPrompt = `Resume en máximo 3 oraciones los puntos clave de esta conversación de orientación vocacional, incluyendo: intereses mencionados, fortalezas identificadas, y el estado emocional general del usuario. Sé conciso y preciso.

Conversación a resumir:
${toSummarize.map((m) => `${m.role === "user" ? "Usuario" : "Brúji"}: ${m.content}`).join("\n")}`

  try {
    const provider = document.getElementById("llmProvider").value
    let summaryText = ""

    if (provider === "groq") {
      const resp = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: summaryPrompt }],
            temperature: 0.3,
            max_tokens: 200,
          }),
        },
      )
      const data = await resp.json()
      summaryText = data.choices?.[0]?.message?.content || ""
    }

    if (summaryText) {
      conversationSummary = conversationSummary
        ? `${conversationSummary}\n[Actualización]: ${summaryText}`
        : summaryText
    }
  } catch (e) {
    // Si falla el resumen, no interrumpir la conversación
    console.warn("No se pudo resumir:", e)
  }
}

// ============================================================
//  PROCESAMIENTO DE RESPUESTA DEL AGENTE
// ============================================================
function processAgentResponse(text) {
  const qrRegex = /\[QR:([^\]]+)\]/g
  const qr = []
  let match

  while ((match = qrRegex.exec(text)) !== null) {
    qr.push(match[1].trim())
  }

  const cleanText = text.replace(/\[QR:[^\]]+\]/g, "").trim()
  return { text: cleanText, qr }
}

function detectInterests(text) {
  const interestRegex = /[Ii]nterés detectado[:\s]+([^!.]+)/g
  let match
  let found = false

  while ((match = interestRegex.exec(text)) !== null) {
    const interest = match[1].trim()
    if (interest && !detectedInterests.has(interest)) {
      detectedInterests.add(interest)
      found = true
    }
  }

  if (found) updateInterestsList()
}

function updateInterestsList() {
  const container = document.getElementById("interestsList")
  if (detectedInterests.size === 0) {
    container.innerHTML =
      '<p style="font-size:0.8rem; color:var(--text-muted);">Aún no hemos detectado intereses. ¡Empieza a hablar con Brúji!</p>'
    return
  }

  const colors = ["", "accent", "teal"]
  let html = ""
  let i = 0
  detectedInterests.forEach((interest) => {
    const cls = colors[i % 3]
    html += `<span class="interest-tag ${cls}">✦ ${interest}</span>`
    i++
  })
  container.innerHTML = html
}

function detectAgentEmotion(text) {
  const lower = text.toLowerCase()
  if (
    lower.includes("¡") ||
    lower.includes("genial") ||
    lower.includes("bacano") ||
    lower.includes("qué nota") ||
    lower.includes("¡eso") ||
    lower.includes("chévere") ||
    lower.includes("increíble") ||
    lower.includes("fantástico")
  ) {
    setEmotion("happy")
  } else if (
    lower.includes("interesante") ||
    lower.includes("reflexion") ||
    lower.includes("pensemos") ||
    lower.includes("exploremos") ||
    lower.includes("veamos")
  ) {
    setEmotion("thinking")
  } else if (
    lower.includes("sorprende") ||
    lower.includes("¡wow") ||
    lower.includes("no esperaba") ||
    lower.includes("qué curioso")
  ) {
    setEmotion("surprised")
  } else {
    setEmotion("neutral")
  }
}

// ============================================================
//  UI: MENSAJES
// ============================================================
function addMessage(role, text) {
  const area = document.getElementById("messagesArea")
  const div = document.createElement("div")
  div.className = `message ${role}`

  const avatarDiv = document.createElement("div")
  avatarDiv.className = `msg-avatar ${role === "agent" ? "agent-avatar" : "user-avatar"}`

  if (role === "agent") {
    avatarDiv.innerHTML = "🧭"
  } else {
    avatarDiv.textContent = (userName || "U").charAt(0).toUpperCase()
  }

  const bubble = document.createElement("div")
  bubble.className = "msg-bubble"
  bubble.innerHTML = formatText(text)

  div.appendChild(avatarDiv)
  div.appendChild(bubble)
  area.appendChild(div)
  area.scrollTop = area.scrollHeight
}

function formatText(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n\n/g, "<br><br>")
    .replace(/\n/g, "<br>")
}

function showTyping() {
  const area = document.getElementById("messagesArea")
  const id = "typing_" + Date.now()
  const div = document.createElement("div")
  div.id = id
  div.className = "message agent"
  div.innerHTML = `
    <div class="msg-avatar agent-avatar">🧭</div>
    <div class="msg-bubble typing-indicator">
      <span></span><span></span><span></span>
    </div>`
  area.appendChild(div)
  area.scrollTop = area.scrollHeight
  return id
}

function removeTyping(id) {
  const el = document.getElementById(id)
  if (el) el.remove()
}

// ============================================================
//  UI: QUICK REPLIES
// ============================================================
function setQuickReplies(options) {
  const container = document.getElementById("quickReplies")
  container.innerHTML = ""
  options.forEach((opt) => {
    const btn = document.createElement("button")
    btn.className = "qr-btn"
    btn.textContent = opt
    btn.onclick = () => {
      clearQuickReplies()
      sendMessage(opt)
    }
    container.appendChild(btn)
  })
}

function clearQuickReplies() {
  document.getElementById("quickReplies").innerHTML = ""
}

// ============================================================
//  AVATAR & EMOCIONES
// ============================================================
const emotionConfig = {
  neutral: {
    color: "#5b6ef5",
    mouth: "M 40 56 Q 50 65 60 56",
    eyes: { rx: 4, ry: 4.5, cy: 42 },
    label: "Neutral 😊",
    flash: "#5b6ef5",
  },
  happy: {
    color: "#ff8c42",
    mouth: "M 36 54 Q 50 68 64 54",
    eyes: { rx: 4, ry: 3, cy: 43 },
    label: "Alegre 😄",
    flash: "#ff8c42",
  },
  thinking: {
    color: "#a78bfa",
    mouth: "M 42 58 Q 50 62 58 58",
    eyes: { rx: 4, ry: 5, cy: 41 },
    label: "Pensativo 🤔",
    flash: "#a78bfa",
  },
  surprised: {
    color: "#2ec4b6",
    mouth: "M 44 58 Q 50 68 56 58",
    eyes: { rx: 5, ry: 6, cy: 40 },
    label: "Sorprendido 😮",
    flash: "#2ec4b6",
  },
}

function setEmotion(emo) {
  if (currentEmotion === emo) return
  currentEmotion = emo

  const cfg = emotionConfig[emo]
  if (!cfg) return

  // Update color vars on avatar elements
  ;["avatarBg", "sAvatarBg"].forEach((id) => {
    const el = document.getElementById(id)
    if (el) el.setAttribute("fill", cfg.color)
  })

  ;["avatarRing"].forEach((id) => {
    const el = document.getElementById(id)
    if (el) {
      el.setAttribute("stroke", cfg.color)
    }
  })

  ;["needleS", "sNeedleS"].forEach((id) => {
    const el = document.getElementById(id)
    if (el) el.setAttribute("fill", cfg.color)
  })

  // Eyes
  ;[
    ["eyeL", "eyeR"],
    ["sEyeL", "sEyeR"],
  ].forEach(([l, r]) => {
    ;[l, r].forEach((id) => {
      const el = document.getElementById(id)
      if (el) {
        el.setAttribute("rx", cfg.eyes.rx)
        el.setAttribute("ry", cfg.eyes.ry)
        el.setAttribute("cy", cfg.eyes.cy)
        el.setAttribute("fill", cfg.color)
      }
    })
  })

  // Mouth
  ;["mouth", "sMouth"].forEach((id) => {
    const el = document.getElementById(id)
    if (el) {
      el.setAttribute("d", cfg.mouth)
      el.setAttribute("stroke", cfg.color)
    }
  })

  // Emotion label
  document.getElementById("emotionName").textContent = cfg.label

  // Active dot
  document.querySelectorAll(".emotion-dot").forEach((d) => {
    d.classList.toggle("active", d.dataset.emo === emo)
  })

  // Flash background
  const flash = document.getElementById("emoFlash")
  flash.style.background = cfg.flash
  flash.classList.add("flash")
  setTimeout(() => flash.classList.remove("flash"), 600)
}

function triggerAvatarClick() {
  setEmotion("happy")
  const responses = [
    `¡Hola, ${userName}! 🧭 ¿Listo para seguir explorando?`,
    "¡Me alegra que interactúes conmigo! Soy Brúji, tu brújula vocacional. 😄",
    "¡Eso! ¡Tú puedes! Seguimos explorando tu futuro juntos. 🚀",
    "¿Sabías que hacer clic en mí me pone de buen humor? 😄 ¡Chévere!",
  ]
  addMessage("agent", responses[Math.floor(Math.random() * responses.length)])
}

// ============================================================
//  TTS (Web Speech API)
// ============================================================
function toggleTTS() {
  ttsEnabled = !ttsEnabled
  const btn = document.getElementById("ttsToggle")
  btn.classList.toggle("active", ttsEnabled)
  btn.textContent = ttsEnabled ? "🔊 Voz ON" : "🔊 Voz"

  if (!ttsEnabled) stopTTS()
  else {
    addMessage(
      "agent",
      '¡Perfecto! Ahora voy a hablar en voz alta. Puedes pausarme cuando quieras con el botón "Parar". 🔊',
    )
  }
}

function speakText(text) {
  if (!ttsEnabled || !window.speechSynthesis) return
  stopTTS()

  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = "es-CO"
  utter.rate = 0.9
  utter.pitch = 1.1

  // Buscar voz en español
  const voices = window.speechSynthesis.getVoices()
  const spanishVoice = voices.find((v) => v.lang.startsWith("es")) || null
  if (spanishVoice) utter.voice = spanishVoice

  utter.onstart = () => {
    isSpeaking = true
    document.getElementById("ttsBar").classList.add("active")
  }

  utter.onend = () => {
    isSpeaking = false
    document.getElementById("ttsBar").classList.remove("active")
  }

  window.speechSynthesis.speak(utter)
}

function stopTTS() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel()
    isSpeaking = false
    document.getElementById("ttsBar").classList.remove("active")
  }
}

// Inicializar voces cuando estén disponibles
if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () =>
    window.speechSynthesis.getVoices()
}

// ============================================================
//  RECONOCIMIENTO DE VOZ (STT)
// ============================================================
function toggleVoiceInput() {
  if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
    addMessage(
      "agent",
      "Uy, tu navegador no soporta reconocimiento de voz. Prueba en Chrome o Edge. ¡Igual puedes escribirme! 😊",
    )
    return
  }

  if (isListening) {
    recognition?.stop()
    return
  }

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition
  recognition = new SpeechRecognition()
  recognition.lang = "es-CO"
  recognition.interimResults = false
  recognition.maxAlternatives = 1

  recognition.onstart = () => {
    isListening = true
    document.getElementById("voiceBtn").classList.add("listening")
    document.getElementById("voiceBtn").textContent = "🔴"
    updateStatus("Escuchando...")
  }

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript
    document.getElementById("msgInput").value = transcript
    autoResize(document.getElementById("msgInput"))
  }

  recognition.onend = () => {
    isListening = false
    document.getElementById("voiceBtn").classList.remove("listening")
    document.getElementById("voiceBtn").textContent = "🎤"
    updateStatus("Listo para explorar contigo")
  }

  recognition.onerror = () => {
    isListening = false
    document.getElementById("voiceBtn").classList.remove("listening")
    document.getElementById("voiceBtn").textContent = "🎤"
  }

  recognition.start()
}

// ============================================================
//  ACCESIBILIDAD
// ============================================================
function toggleFont() {
  largeFontEnabled = !largeFontEnabled
  document.body.classList.toggle("large-font", largeFontEnabled)
  document
    .getElementById("fontToggle")
    .classList.toggle("active", largeFontEnabled)
}

function toggleContrast() {
  highContrastEnabled = !highContrastEnabled
  document.body.classList.toggle("high-contrast", highContrastEnabled)
  document
    .getElementById("contrastToggle")
    .classList.toggle("active", highContrastEnabled)
}

// ============================================================
//  UTILS
// ============================================================
function updateStatus(text) {
  document.getElementById("statusText").textContent = text
}

function rotateTip() {
  const el = document.getElementById("tipText")
  el.style.opacity = "0"
  setTimeout(() => {
    el.textContent = tips[tipIdx % tips.length]
    el.style.opacity = "1"
    tipIdx++
  }, 300)
  el.style.transition = "opacity 0.3s"
}

// Guardar sesión en sessionStorage (continuidad relacional en sesión)
window.addEventListener("beforeunload", () => {
  if (conversationBuffer.length > 0) {
    try {
      sessionStorage.setItem("bruji_buffer", JSON.stringify(conversationBuffer))
      sessionStorage.setItem("bruji_summary", conversationSummary)
      sessionStorage.setItem(
        "bruji_interests",
        JSON.stringify([...detectedInterests]),
      )
      sessionStorage.setItem("bruji_user", userName)
    } catch (e) {}
  }
})

// Recuperar sesión al cargar
window.addEventListener("load", () => {
  try {
    const savedBuffer = sessionStorage.getItem("bruji_buffer")
    const savedSummary = sessionStorage.getItem("bruji_summary")
    const savedInterests = sessionStorage.getItem("bruji_interests")
    const savedUser = sessionStorage.getItem("bruji_user")

    if (savedBuffer && savedUser) {
      // Hay sesión previa en esta pestaña
      conversationBuffer = JSON.parse(savedBuffer)
      conversationSummary = savedSummary || ""
      if (savedInterests) {
        detectedInterests = new Set(JSON.parse(savedInterests))
        updateInterestsList()
      }
    }
  } catch (e) {}
})
