# 🧭 Brúji: Agente Social Interactivo de Orientación Vocacional

> Un asistente de IA conversacional diseñado específicamente para estudiantes de secundaria colombianos (15-17 años) que explores sus intereses, fortalezas y proyecto de vida.

## 📋 Descripción del Proyecto

**Brúji** es un Agente Social Interactivo (SIA) que acompaña a adolescentes colombianos en el proceso de orientación vocacional. Mediante conversación natural, detección emocional y una interfaz intuitiva, el agente ayuda a explorar intereses genuinos, identificar fortalezas y construir una visión inicial del futuro.

El proyecto está desarrollado completamente en **HTML, CSS y JavaScript puro**, sin dependencias externas ni instalación requerida. Se ejecuta directamente en el navegador y consume modelos de lenguaje de Groq o Google Gemini a través de sus APIs.

### 🎯 Características Principales

✅ **Conversación Natural en Español Colombiano** - Sistema prompt adaptado al contexto cultural  
✅ **Avatar Emocional Dinámico** - Brújula animada que expresa 4 estados: Neutral, Alegre, Pensativo, Sorprendido  
✅ **Memoria Conversacional Híbrida** - Buffer reciente + resumen comprimido para sesiones largas  
✅ **Detección Automática de Intereses** - Panel lateral que visualiza los temas explorados en tiempo real  
✅ **Accesibilidad Multimodal** - TTS/STT, aumento de fuente, alto contraste  
✅ **Ética y Transparencia** - Disclaimer inicial que aclara que es IA, no psicólogo  
✅ **Quick Replies Dinámicas** - Botones de respuesta rápida generados por el LLM  
✅ **Sin Backend** - Totalmente autocontenido, ejecutable localmente o en GitHub Pages  

---

## ⚡ Inicio Rápido

### 1. Requisitos Previos

- **Navegador:** Google Chrome o Microsoft Edge (recientes)
- **Conexión a Internet:** Para las llamadas al LLM
- **API Key:** Gratuita de Groq o Google (ver paso 3)

### 2. Descarga e Instalación

```bash
# Opción A: Clonar el repositorio
git clone https://github.com/tu-usuario/Interactive-Social-Agents.git
cd Interactive-Social-Agents

# Opción B: Descargar como ZIP
# Descomprime el archivo en una carpeta local
```

### 3. Abrir la Aplicación

**Windows / Mac / Linux:**
1. Navega a la carpeta del proyecto
2. **Haz doble clic en `html/index.html`** o
3. Arrastra el archivo `html/index.html` al navegador
4. ¡La aplicación se abrirá completamente funcional!

```
Estructura esperada:
Interactive-Social-Agents/
├── html/
│   └── index.html          ← Abre este archivo
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── README.md
```

---

## 🔑 Configuración de API Key (Paso a Paso)

**Paso 1: Obtener API Key Gratuita**

**Opción A - Groq (Recomendado):**
1. Abre https://console.groq.com
2. Crea una cuenta gratis (email/GitHub)
3. Ve a **API Keys** en el menú lateral
4. Haz clic en **Create API Key**
5. Copia la clave (aparecerá solo una vez)

**Opción B - Google Gemini:**
1. Abre https://aistudio.google.com
2. Haz clic en **Get API Key**
3. Selecciona **Create API key in new Google Cloud project**
4. Copia la clave

**Paso 2: Configurar en Brúji**

1. Abre `html/index.html` en el navegador
2. Completa la pantalla de bienvenida (escribe tu nombre)
3. Haz clic en **🚀 ¡Vamos a explorar mi futuro!**
4. En el **panel lateral derecho**, busca la sección **⚙️ Configuración**
5. Selecciona el proveedor (Groq o Gemini)
6. Pega tu API Key en el campo de contraseña
7. ¡Listo! Ahora puedes chatear con Brúji

**Nota:** La API Key no se envía a ningún servidor externo. Se usa solo en tu navegador para llamadas directas al LLM.

---

## 📚 Manual de Usuario

### Pantalla de Bienvenida

Cuando abres la aplicación, ves:
- El avatar de Brúji (brújula animada) 🧭
- Un **disclaimer importante** que aclara que es IA (no profesional)
- Campo para ingresar tu nombre
- Botón de inicio

Leer el disclaimer es obligatorio para entender los límites del agente.

### Interfaz Principal de Chat

```
┌─────────────────────────────────────┬──────────────────────┐
│  Brúji 🧭 | 🔊 Voz | 🔤 A+ | 🌓    │ Avatar grande        │
│  [Barra de accesibilidad]           │ Estado emocional      │
├─────────────────────────────────────┤ 🎯 Tus intereses      │
│                                     │ • Ciencias            │
│  [CHAT AREA]                        │ • Diseño gráfico      │
│  Tú:    "Hola, ¿cómo estás?"       │ ⚙️ Configuración      │
│                                     │ 💡 Consejo del día    │
│  Brúji: "¡Hola! Me alegra..."      │                       │
│                                     │                       │
│  [Botones de respuesta rápida]      │                       │
│                                     │                       │
│  🎤 [________texto________] ➤       │                       │
│  [Campo de entrada | Botón enviar]  │                       │
└─────────────────────────────────────┴──────────────────────┘
```

### Cómo Chatear

1. **Escribe un mensaje** en el campo inferior
2. Presiona **Enter** o haz clic en **➤**
3. Brúji responde (verás "Escribiendo..." mientras procesa)
4. Puedes hacer clic en los **botones de respuesta rápida** que aparecen debajo

### Funciones de Accesibilidad (Header)

| Botón | Función | Atajo |
|-------|---------|-------|
| 🔊 Voz | Activa síntesis de voz (Brúji habla) | Lee cada respuesta en español |
| 🔤 A+ | Aumenta el tamaño de fuente | Útil para baja visión |
| 🌓 | Alto contraste | Fondo negro, texto blanco |

**Voice Input:** Haz clic en 🎤 para dictar en lugar de escribir (Chrome/Edge)

### Panel de Intereses Detectados

A medida que conversas, Brúji detecta automáticamente tus intereses y los muestra en el panel lateral como etiquetas de colores:

```
🎯 Tus intereses
✦ Ciencias exactas
✦ Diseño gráfico  
✦ Trabajo con personas
```

Esto te ayuda a visualizar los temas que han emergido en la conversación.

### Manejo del Avatar

- **Haz clic en el avatar** para recibir un saludo y cambiar su estado a "alegre"
- **Usa los puntos de color** en el panel lateral para cambiar manualmente el estado emocional

---

## 🏗️ Estructura del Proyecto

```
Interactive-Social-Agents/
│
├── html/
│   └── index.html              # Archivo principal (estructura + interfaz)
│
├── css/
│   └── styles.css              # Estilos, animaciones, responsive design
│
├── js/
│   └── script.js               # Lógica completa: chat, memoria, TTS/STT, IA
│
├── README.md                   # Este archivo (guía de usuario)
└── poyecto_contexto.md         # Requisitos del proyecto universitario
```

### Flujo General de Datos

```
Usuario escribe mensaje
        ↓
JavaScript valida y formatea
        ↓
Construye system prompt (personalidad + contexto)
        ↓
Envía a API (Groq o Gemini)
        ↓
LLM devuelve respuesta
        ↓
JavaScript procesa:
  - Extrae Quick Replies [QR:texto]
  - Detecta intereses [Interés detectado: X]
  - Detecta emoción del agente
  - Actualiza interfaz
        ↓
Muestra respuesta + avatar emoción + intereses
```

---

## 💡 Los 15 Elementos de Diseño Implementados

El proyecto implementa los 15 elementos de diseño requeridos para un Agente Social Interactivo coherente:

| # | Elemento | Implementación |
|---|----------|-----------------|
| 1 | **Tipo de agente** | Pedagógico + Emocional |
| 2 | **Público objetivo** | Estudiantes de secundaria colombianos (15-17 años) |
| 3 | **Objetivo** | Explorar intereses, fortalezas y proyecto de vida |
| 4 | **Apariencia** | Brújula cartoon animada (evita Valle Inquietante) |
| 5 | **Diseño emocional** | 4 estados: Neutral, Alegre, Pensativo, Sorprendido |
| 6 | **Personalidad** | Amigo mayor informal, cálido, energético, motivador |
| 7 | **Contexto cultural** | Lenguaje colombiano (parcero, chévere, etc.) + referencias locales |
| 8 | **Tipos de interacción** | Texto, click en avatar, Quick Replies, TTS, STT |
| 9 | **Adaptabilidad** | Detecta estado emocional del usuario, ajusta ritmo |
| 10 | **Ética y confianza** | Disclaimer inicial + identidad IA clara + límites explícitos |
| 11 | **Accesibilidad** | TTS/STT + aumento de fuente + alto contraste |
| 12 | **Continuidad relacional** | Memory buffer híbrido: reciente + resumen + sessionStorage |
| 13 | **Rol social** | Guía de pares vocacional (compañero-educador) |
| 14 | **Diseño de confianza** | Transparencia + consistencia + manejo claro de límites |
| 15 | **Diseño narrativo** | Brúji tiene historia, nombre, razón de ser |

---

## 🧠 Arquitectura Técnica

### Modelos LLM Disponibles

**Groq (Recomendado)**
- Modelo: `llama-3.3-70b-versatile`
- Velocidad: < 1 segundo por respuesta
- Capa gratuita: Generosa
- Español: Excelente
- URL: https://console.groq.com

**Google Gemini**
- Modelo: `gemini-2.5-flash`
- Velocidad: Rápido
- Capa gratuita: Limitada
- Español: Nativo
- URL: https://aistudio.google.com

### Parámetros de Configuración

```javascript
temperature: 0.75           // Balance creatividad/coherencia
max_tokens: 600            // Respuestas concisas (3-4 párrafos)
language: es-CO            // Forzado en el prompt del sistema
```

### Estrategia de Memoria

**Summary Buffer Hybrid:**
1. **Buffer reciente** - Últimos 8 mensajes completos
2. **Resumen acumulativo** - Comprime mensajes antiguos (cada 10 turnos)
3. **Persistencia** - sessionStorage mantiene historial en la sesión

Esta arquitectura permite conversaciones largas sin superar límites de contexto del LLM.

---

## 🎨 Características Destacadas

### Diseño Emocional Dinámico

```
NEUTRAL (Azul)      - Estado de reposo
ALEGRE (Naranja)    - Detecta palabras: "bacano", "genial", "¡eso!"
PENSATIVO (Violeta) - Detecta: "reflexionemos", "exploremos", "veamos"
SORPRENDIDO (Verde) - Detecta: "sorprendido", "wow", "qué curioso"
```

El avatar cambia en tiempo real: color, forma de ojos, boca y flash de fondo.

### Web Speech API

**Text-to-Speech (TTS):**
- Idioma: Español colombiano
- Activable/pausable
- Indicador visual de "onda sonora"

**Speech-to-Text (STT):**
- Micrófono para dictar mensajes
- Compatible: Chrome, Edge, Opera

### Responsive Design

- ✅ Desktop: Interfaz completa + panel lateral
- ⚠️ Tablet: Adaptado (panel lateral se comprime)
- ⚠️ Móvil: Panel lateral oculto (panel principal predomina)

---

## 📖 Documentación Completa

### Para desarrolladores y evaluadores:

El **informe completo** (`Informe_Bruji.pdf`) incluye:

✓ **Introducción y justificación** - Contexto de la población objetivo en Colombia  
✓ **Definición de 15 elementos** - Cada uno documentado y argumentado  
✓ **System prompt completo** - Bloques de identidad, personalidad, contexto cultural  
✓ **Diagramas técnicos:**
  - Arquitectura del sistema  
  - Diagrama de casos de uso  
  - Flujo conversacional  
  - Estrategia de memoria  

✓ **Manual de usuario detallado** - Con capturas de pantalla paso a paso  
✓ **Reflexión crítica** - Qué funciona, limitaciones, mejoras futuras  
✓ **Conclusiones** - Aprendizajes de diseño de SIA  

**Acceso:** Ver el PDF en la carpeta raíz del proyecto.

---

## ⚙️ Configuración Avanzada

### Cambiar el System Prompt

Edita `js/script.js`, función `buildSystemPrompt()` (línea ~50):

```javascript
function buildSystemPrompt() {
  // Aquí está la personalidad de Brúji
  // Puedes modificar el tono, las reglas de conversación, etc.
  
  return `Eres Brúji, un agente social interactivo...`
}
```

### Personalizar Emociones

Edita las configuraciones en `js/script.js`, objeto `emotionConfig` (línea ~550):

```javascript
const emotionConfig = {
  neutral: { color: "#5b6ef5", mouth: "M 40 56 Q 50 65 60 56", ... },
  happy: { color: "#ff8c42", mouth: "...", ... },
  // etc.
}
```

### Cambiar Apariencia del Avatar

Edita el SVG del avatar en `html/index.html` (línea ~25 y siguientes)

---

## 🔐 Privacidad y Seguridad

✅ **Sin almacenamiento en servidor** - Los datos quedan solo en tu navegador  
✅ **sessionStorage local** - Al cerrar la pestaña se borra todo  
✅ **API Key no se transmite** - Se usa directamente desde el navegador  
✅ **Sin tracking** - No hay analytics ni colección de datos  

**Nota:** En un entorno de producción real, se recomendaría usar un backend seguro para manejar las API keys.

---

## 🐛 Solución de Problemas

| Problema | Solución |
|----------|----------|
| "Necesito una API Key" | Ve a console.groq.com o aistudio.google.com |
| "Error 401" | Verifica que copiaste la API Key correctamente |
| "Error 429" (rate limit) | Espera unos minutos, el LLM está ocupado |
| No funciona el micrófono (🎤) | Solo funciona en Chrome/Edge, debe permitir acceso |
| Panel lateral oculto en móvil | Comportamiento intencional, abre el chat en desktop |
| TTS no suena | Activa el botón 🔊 y sube el volumen del navegador |

---

## 👥 Autores

**Universidad de Caldas**  
**Ingeniería de Sistemas y Computación**  
**Curso:** Ingeniería de la Usabilidad en Sistemas Interactivos Digitales

**Desarrollo:** Carlos Alberto Gómez, Juan Pablo Osorno  
**Docente:** Ph.D. Johnny Alexander Salazar Cardona  
**Fecha:** Junio de 2026

---

## 📜 Licencia

Proyecto académico desarrollado para fines educativos.  
Universidad de Caldas © 2026

---

## 🚀 Próximas Mejoras (Roadmap)

- [ ] Backend propio para eliminar dependencia de API Key
- [ ] Autenticación y base de datos para persistencia entre sesiones
- [ ] Aplicación móvil nativa o PWA
- [ ] Panel de reflexiones (exportable a PDF)
- [ ] Integración con SNIES (programas académicos colombianos)
- [ ] Evaluación heurística con usuarios reales

---

## 📞 Soporte

Para dudas o reportar bugs:
- Abre un Issue en el repositorio
- Verifica primero que tengas una API Key válida
- Asegúrate de usar Chrome o Edge recientes

---

## 🎓 Uso Educativo

Este proyecto es un prototipo funcional de **Agente Social Interactivo** diseñado para demostrar:

✓ Diseño centrado en el usuario (UCD)  
✓ Integración de LLM en aplicaciones web  
✓ Web Speech API (TTS/STT)  
✓ Arquitectura de memoria conversacional  
✓ Diseño emocional dinámico  
✓ Adaptación cultural y lingüística  

**Para estudiantes:** Este es un excelente punto de partida para aprender sobre agentes interactivos, IA conversacional e interfaces accesibles.

---

**¿Listo para explorar tu futuro? 🧭 ¡Abre `html/index.html` y comienza!**
