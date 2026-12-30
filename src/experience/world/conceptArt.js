import { palette } from '../palette.js'

const FONT_DISPLAY = '"Archivo", "Helvetica Neue", Arial, sans-serif'
const FONT_MONO = '"Geist Mono", ui-monospace, monospace'
const FONT_SERIF = '"Instrument Serif", Georgia, serif'

function canvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  return [c, c.getContext('2d')]
}

/** Original conceptual illustration of the agent workspace (internal ibex product, never named). */
function workspaceConcept() {
  const [c, g] = canvas(1440, 960)
  const bg = g.createLinearGradient(0, 0, 1440, 960)
  bg.addColorStop(0, '#2a1a10'); bg.addColorStop(1, '#160e09')
  g.fillStyle = bg; g.fillRect(0, 0, 1440, 960)
  g.strokeStyle = 'rgba(216, 199, 172, 0.12)'; g.lineWidth = 1
  for (let x = 0; x < 1440; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 960); g.stroke() }
  // three-pane workspace
  const panes = [[90, 150, 300, 690], [420, 150, 600, 690], [1050, 150, 300, 690]]
  for (const [x, y, w, h] of panes) {
    g.fillStyle = 'rgba(247, 238, 223, 0.035)'; g.fillRect(x, y, w, h)
    g.strokeStyle = 'rgba(216, 199, 172, 0.28)'; g.strokeRect(x + 0.5, y + 0.5, w, h)
  }
  g.font = `400 20px ${FONT_MONO}`; g.fillStyle = 'rgba(216, 199, 172, 0.7)'
  g.fillText('CHANNELS', 112, 190); g.fillText('CONVERSATION', 442, 190); g.fillText('CONTEXT', 1072, 190)
  const ch = ['Social', 'Messaging', 'Voice', 'Social', 'Messaging']
  ch.forEach((name, i) => {
    const y = 240 + i * 108
    g.fillStyle = i === 2 ? palette.amber : 'rgba(221, 177, 92, 0.85)'
    g.beginPath(); g.arc(134, y + 22, 14, 0, Math.PI * 2); g.fill()
    g.fillStyle = 'rgba(247, 238, 223, 0.85)'; g.font = `400 26px ${FONT_DISPLAY}`; g.fillText(name, 166, y + 31)
    g.fillStyle = 'rgba(216, 199, 172, 0.25)'; g.fillRect(166, y + 48, 150 - i * 12, 6)
  })
  // conversation bubbles
  const bubbles = [[0, 260, 0.56], [1, 350, 0.42], [0, 440, 0.66], [1, 540, 0.36], [0, 630, 0.5], [1, 720, 0.6]]
  for (const [right, y, f] of bubbles) {
    const w = 560 * f
    const x = right ? 420 + 600 - 24 - w : 444
    g.fillStyle = right ? 'rgba(221, 177, 92, 0.22)' : 'rgba(247, 238, 223, 0.08)'
    g.beginPath(); g.roundRect(x, y, w, 58, 14); g.fill()
    g.fillStyle = 'rgba(247, 238, 223, 0.35)'; g.fillRect(x + 22, y + 24, w * 0.6, 8)
  }
  // real-time event stream
  g.strokeStyle = palette.amber; g.lineWidth = 2
  g.beginPath(); g.moveTo(420, 800); for (let x = 0; x <= 600; x += 6) g.lineTo(420 + x, 800 - Math.abs(Math.sin(x * 0.045)) * 26 * (0.4 + 0.6 * Math.sin(x * 0.011) ** 2)); g.stroke()
  // context lines
  for (let i = 0; i < 9; i++) {
    g.fillStyle = 'rgba(247, 238, 223, 0.14)'; g.fillRect(1074, 240 + i * 62, 230 - (i % 3) * 50, 8)
    g.fillStyle = 'rgba(216, 199, 172, 0.4)'; g.fillRect(1074, 256 + i * 62, 90, 5)
  }
  g.fillStyle = palette.ivory; g.font = `400 64px ${FONT_SERIF}`; g.fillText('Agent Workspace', 90, 100)
  g.font = `400 20px ${FONT_MONO}`; g.fillStyle = palette.amber; g.fillText('● LIVE', 1270, 100)
  g.fillStyle = 'rgba(216, 199, 172, 0.75)'; g.fillText('CONCEPTUAL ILLUSTRATION — NOT THE PRODUCTION INTERFACE', 90, 900)
  return c
}

/** Original conceptual illustration of the workforce access platform: a card, a face, a gate. No product screens. */
function accessConcept() {
  const [c, g] = canvas(1440, 960)
  g.fillStyle = '#f4e6cd'; g.fillRect(0, 0, 1440, 960)
  g.fillStyle = palette.espresso; g.font = `400 124px ${FONT_SERIF}`
  g.fillText('A card, a face, a gate.', 100, 206)
  g.lineCap = 'round'; g.lineJoin = 'round'
  // RFID card and its field
  g.fillStyle = palette.cocoa; g.beginPath(); g.roundRect(110, 470, 270, 176, 20); g.fill()
  g.fillStyle = '#ddb15c'; g.beginPath(); g.roundRect(140, 510, 52, 40, 8); g.fill()
  g.fillStyle = 'rgba(247, 238, 223, 0.5)'; g.fillRect(140, 594, 130, 8); g.fillRect(140, 614, 84, 8)
  g.strokeStyle = palette.amber; g.lineWidth = 9
  for (let k = 0; k < 3; k++) { g.globalAlpha = 1 - k * 0.27; g.beginPath(); g.arc(384, 558, 42 + k * 34, -0.62, 0.62); g.stroke() }
  g.globalAlpha = 1
  // face as a field of measured points inside a scan frame
  const fx = 720, fy = 560
  for (let r = -9; r <= 9; r++) for (let k = -7; k <= 7; k++) {
    const x = k * 17, y = r * 17
    const w = y > 0 ? 104 - y * 0.32 : 104
    if ((x / w) ** 2 + (y / 154) ** 2 > 1) continue
    const eye = Math.hypot(Math.abs(x) - 42, y + 24) < 17, mouth = Math.abs(y - 72) < 9 && Math.abs(x) < 40, nose = Math.abs(x) < 9 && y > -18 && y < 36
    g.fillStyle = eye || mouth || nose ? palette.espresso : 'rgba(47, 30, 20, 0.34)'
    g.beginPath(); g.arc(fx + x, fy + y, eye || mouth || nose ? 6.4 : 3.6, 0, Math.PI * 2); g.fill()
  }
  g.strokeStyle = palette.cocoa; g.lineWidth = 7
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const x = fx + sx * 158, y = fy + sy * 196
    g.beginPath(); g.moveTo(x, y - sy * 54); g.lineTo(x, y); g.lineTo(x - sx * 54, y); g.stroke()
  }
  g.strokeStyle = palette.amber; g.lineWidth = 5; g.beginPath(); g.moveTo(fx - 158, fy + 24); g.lineTo(fx + 158, fy + 24); g.stroke()
  // turnstile
  g.fillStyle = palette.cocoa; g.beginPath(); g.roundRect(1196, 440, 96, 316, 18); g.fill()
  g.strokeStyle = palette.espresso; g.lineWidth = 17
  for (const a of [Math.PI, Math.PI * 0.72, Math.PI * 1.28]) { g.beginPath(); g.moveTo(1212, 520); g.lineTo(1212 + Math.cos(a) * 172, 520 - Math.sin(a) * 172); g.stroke() }
  g.fillStyle = '#ddb15c'; g.beginPath(); g.arc(1212, 520, 24, 0, Math.PI * 2); g.fill()
  g.fillStyle = palette.amber; g.beginPath(); g.arc(1244, 474, 9, 0, Math.PI * 2); g.fill()
  g.fillStyle = 'rgba(21, 14, 10, 0.16)'; g.fillRect(104, 794, 1232, 2)
  g.font = `400 20px ${FONT_MONO}`; g.fillStyle = 'rgba(21, 14, 10, 0.68)'
  g.fillText('RFID', 110, 840); g.fillText('FACE SCAN', 562, 840); g.fillText('TURNSTILE', 1040, 840)
  g.fillText('CONCEPTUAL ILLUSTRATION — NO PRODUCT SCREENS SHOWN', 104, 904)
  return c
}

/** Canvas for a project's conceptual illustration (used by WebGL exhibits and case-study pages). */
export function drawConcept(id) {
  return id === 'agent-workspace' ? workspaceConcept() : accessConcept()
}

const cache = {}
export function conceptDataURL(id) {
  return (cache[id] ||= drawConcept(id).toDataURL('image/webp', 0.9))
}
