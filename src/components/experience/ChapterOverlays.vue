<template>
  <div class="overlays" :class="{ ready, mobile, daylight: frame.porcelain > 0.6 }">
    <!-- 01 Arrival -->
    <section class="arrival" :style="gate(-1, 0, 0.075, 0.11)" :aria-hidden="vis(-1, 0, 0.075, 0.11) ? null : 'true'">
      <p class="mono kicker" :style="fade(-1, 0, 0.075, 0.11)">Full-Stack Engineer &amp; Co-Founder</p>
      <p class="role display" :style="fade(-1, 0, 0.075, 0.11)" :aria-label="profile.headline">
        <template v-for="(word, w) in roleWords" :key="w"><span class="word" aria-hidden="true"><span v-for="(ch, i) in word.chars" :key="i" class="ch" :style="{ '--d': `${0.6 + (word.offset + i) * 0.022}s` }">{{ ch }}</span></span>{{ ' ' }}</template>
      </p>
      <p class="where" :style="fade(-1, 0, 0.075, 0.11)">{{ profile.proof }}<br />Open to remote roles worldwide.</p>
      <div class="arrival-actions" :inert="vis(-1, 0, 0.075, 0.11) ? null : true">
        <button type="button" class="btn-gold" :style="fade(-1, 0, 0.075, 0.11)" @click="$emit('navigate', 'work')">See the work <span aria-hidden="true">→</span></button>
        <button type="button" class="btn-glass glass glass-pill" :style="fade(-1, 0, 0.075, 0.11)" @click="$emit('navigate', 'contact')">Get in touch</button>
      </div>
    </section>

    <div v-if="!mobile" class="cue mono" :style="{ opacity: ready ? 1 - smooth(0.004, 0.025, p) : 0 }" aria-hidden="true">
      <span>Scroll to enter</span><i></i>
    </div>

    <!-- Identity line -->
    <p class="identity serif-italic" :style="fade(0.11, 0.135, 0.19, 0.22)">
      An idea is only the start.<br v-if="mobile" /> I build the rest.
    </p>

    <!-- 02 Transformation: kinetic statements -->
    <div class="kinetic" aria-hidden="true">
      <p v-for="(line, i) in kinetic" :key="i" class="display k-line" :class="`k${i}`" :style="kineticStyle(i)">
        <span v-if="line.serif" class="serif-italic">{{ line.serif }}</span> {{ line.text }}
      </p>
    </div>
    <p class="sr-only">Rough ideas, engineered with care, shipped as real products.</p>

    <!-- Selected Work title -->
    <h2 class="work-title display" :style="workTitleStyle">Selected Work</h2>

    <!-- 03 Gallery captions -->
    <div class="captions">
      <article
        v-for="(proj, i) in projects"
        :key="proj.id"
        class="caption glass"
        :class="[exhibitSide(i) > 0 ? 'on-left' : 'on-right']"
        :style="captionStyle(i)"
        :aria-hidden="captionOpacity(i) > 0.5 ? null : 'true'"
        :inert="captionOpacity(i) > 0.5 ? null : true"
      >
        <p class="mono c-kicker"><span class="c-idx">{{ proj.index }} / 06</span> {{ proj.kicker }}</p>
        <h3 class="display c-title">{{ proj.title }}</h3>
        <p class="c-role">{{ proj.role }}</p>
        <p class="c-text">{{ firstSentence(proj.overview) }}</p>
        <div class="c-actions">
          <a class="c-open btn-gold" :href="`#/work/${proj.id}`" @click.prevent="$emit('open', proj.id)">
            Open case study <span aria-hidden="true">→</span>
          </a>
          <a v-if="proj.links[0]" class="c-live mono ink-link" :href="proj.links[0].href" target="_blank" rel="noopener noreferrer">{{ proj.links[0].label }} ↗<span class="sr-only"> (opens in a new tab)</span></a>
        </div>
      </article>
    </div>

    <nav class="rail" :style="fade(0.49, 0.505, 0.745, 0.76)" :inert="vis(0.49, 0.505, 0.745, 0.76) ? null : true" aria-label="Exhibits">
      <button
        v-for="(proj, i) in projects"
        :key="proj.id"
        type="button"
        :class="{ on: frame.activeExhibit === i }"
        :aria-label="`Go to exhibit ${proj.index}: ${proj.title}`"
        :aria-current="frame.activeExhibit === i ? 'true' : null"
        @click="$emit('goto', exhibitProgress(i))"
      >
        <span class="mono">{{ proj.index }}</span>
      </button>
    </nav>

    <!-- 04 The Engineer -->
    <section class="engineer" :style="gate(0.765, 0.785, 0.84, 0.855)" :inert="vis(0.765, 0.785, 0.84, 0.855) ? null : true" aria-labelledby="engineer-title">
      <div class="eng-intro glass" :style="fade(0.765, 0.785, 0.84, 0.855)">
        <p class="mono kicker">04 — The Engineer</p>
        <h2 id="engineer-title" class="display eng-title">Angular &amp; TypeScript,<br /><span class="serif-italic">first.</span></h2>
        <p class="eng-text">{{ expertise.statement }}</p>
        <RxMarbles class="eng-marbles" :compact="mobile" />
      </div>
      <ol class="timeline glass" :style="fade(0.772, 0.792, 0.84, 0.855)">
        <li v-for="item in experience" :key="item.id">
          <span class="mono t-period">{{ item.period }}</span>
          <span class="t-role">{{ item.role }}</span>
          <span class="t-org">{{ item.org }}</span>
        </li>
      </ol>
    </section>

    <!-- 05 The Person -->
    <section class="person glass-light" :style="fade(0.86, 0.875, 0.915, 0.93)" :inert="vis(0.86, 0.875, 0.915, 0.93) ? null : true" aria-labelledby="person-title">
      <figure class="portrait">
        <img :src="profile.portrait" alt="Portrait of Ali Haider" width="810" height="1080" loading="lazy" decoding="async" />
      </figure>
      <div class="person-text">
        <p class="mono kicker">05 — The Person</p>
        <h2 id="person-title" class="display person-title">Product founder,<br /><span class="serif-italic">enterprise engineer.</span></h2>
        <p v-for="(line, i) in personStory" :key="i">{{ line }}</p>
        <a class="certs-link ink-link" href="#/glance">See {{ certifications.length }} certifications →</a>
      </div>
    </section>
    <section class="certs glass-light" :style="fade(0.865, 0.882, 0.915, 0.93)" :inert="vis(0.865, 0.882, 0.915, 0.93) ? null : true" aria-labelledby="certs-title">
      <h2 id="certs-title" class="mono certs-title">Certifications</h2>
      <ul>
        <li v-for="c in shownCerts" :key="c.name">
          <a :href="c.href" target="_blank" rel="noopener noreferrer">
            <img :src="c.image" alt="" width="720" height="480" loading="lazy" decoding="async" />
            <span class="cert-name">{{ c.name }} ↗<span class="sr-only"> (verify certificate, opens in a new tab)</span></span>
            <span class="cert-issuer">{{ c.issuer }}</span>
          </a>
        </li>
      </ul>
      <p class="cert-more">Also: {{ moreCerts }}</p>
    </section>

    <!-- 06 Final scene -->
    <section class="final" :style="gate(0.935, 0.962, 2, 3)" :inert="vis(0.935, 0.962, 2, 3) ? null : true" aria-labelledby="final-title">
      <p class="mono kicker" :style="fade(0.935, 0.962, 2, 3)">06 — Contact</p>
      <h2 id="final-title" class="display final-title">
        <span v-for="(w, i) in finalWords" :key="i" class="fw" :style="finalWordStyle(i)">{{ w }}</span>
      </h2>
      <p class="final-note" :style="fade(0.955, 0.98, 2, 3)">{{ profile.availability }}</p>
      <div class="final-plate glass-light" :style="fade(0.955, 0.985, 2, 3)">
        <ClientOffer class="final-offer" compact />
        <ContactLinks variant="light" />
      </div>
      <p class="mono colophon" :style="fade(0.965, 0.99, 2, 3)">© 2026 {{ profile.fullName }} · Built with Vue, Three.js and GSAP</p>
    </section>

    <!-- Seam wipe: an amber line sweeps across at every chapter change -->
    <i v-if="wipe.key" :key="wipe.key" class="seam-wipe" :class="{ back: wipe.back }" aria-hidden="true"></i>

    <!-- Persistent, minimal HUD -->
    <div class="hud" :style="{ opacity: ready ? 1 - smooth(0.93, 0.95, p) : 0 }">
      <button v-if="p > 0.09 && p < 0.44" class="mono skip ink-link" type="button" @click="$emit('navigate', 'work')">Skip to Selected Work ↓</button>
      <span v-else></span>
      <nav class="chapter" aria-label="Chapters">
        <span class="mono chapter-label" aria-live="polite">{{ frame.chapter.index }} — {{ frame.chapter.label }}</span>
        <span class="track-line"><i :style="{ transform: `scaleX(${p})` }"></i></span>
        <button
          v-for="ch in CHAPTERS"
          :key="ch.id"
          type="button"
          class="tick"
          :class="{ on: frame.chapter.id === ch.id, past: p >= ch.start }"
          :style="{ left: `${ch.start * 100}%` }"
          :aria-label="`Go to chapter ${ch.index}: ${ch.label}`"
          @click="$emit('goto', CHAPTER_TARGETS[ch.id])"
        ><span class="mono tick-tip">{{ ch.index }} {{ ch.label }}</span></button>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, watch } from 'vue'
import { certifications, expertise, experience, profile, projects, story } from '../../data/profile.js'
import { CHAPTERS, exhibitProgress, exhibitSide } from '../../experience/navigation.js'
import ContactLinks from '../ui/ContactLinks.vue'
import ClientOffer from '../ui/ClientOffer.vue'
import RxMarbles from '../ui/RxMarbles.vue'

const props = defineProps({ frame: Object, ready: Boolean, mobile: Boolean })
defineEmits(['open', 'goto', 'navigate'])

const p = computed(() => props.frame.progress)

const CHAPTER_TARGETS = { arrival: 0, transformation: 0.24, work: 0.515, engineer: 0.8, person: 0.885, contact: 1 }
const wipe = reactive({ key: 0, back: false })
watch(() => props.frame.chapter, (now, before) => {
  if (!props.ready || !before || now === before) return
  wipe.back = CHAPTERS.indexOf(now) < CHAPTERS.indexOf(before)
  wipe.key++
})
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const win = (a, b, c, d) => smooth(a, b, p.value) * (1 - smooth(c, d, p.value))
const vis = (a, b, c, d) => win(a, b, c, d) > 0.5
const fade = (a, b, c, d) => {
  const o = win(a, b, c, d)
  return { opacity: o, visibility: o < 0.01 ? 'hidden' : 'visible', transform: o > 0.999 ? null : `translateY(${(1 - o) * 14}px)` }
}

/** Visibility only, for sections whose children carry their own fade. */
const gate = (a, b, c, d) => ({ visibility: win(a, b, c, d) < 0.01 ? 'hidden' : 'visible' })
let offset = 0
const roleWords = profile.headline.toUpperCase().split(' ').map(word => { const w = { chars: [...word], offset }; offset += word.length + 1; return w })
const kinetic = [
  { serif: 'Rough', text: 'ideas,' },
  { serif: '', text: 'engineered with care,' },
  { serif: 'shipped as', text: 'real products.' }
]
const kineticWindows = [[0.19, 0.215, 0.26, 0.285], [0.275, 0.3, 0.335, 0.36], [0.35, 0.37, 0.41, 0.435]]
function kineticStyle(i) {
  const [a, b, c, d] = kineticWindows[i]
  const o = win(a, b, c, d)
  const local = (p.value - a) / (d - a)
  const dir = i % 2 ? 1 : -1
  return { opacity: o, visibility: o < 0.01 ? 'hidden' : 'visible', transform: `translate3d(${dir * (local - 0.5) * 9}vw, 0, 0)` }
}

const workTitleStyle = computed(() => {
  const o = win(0.44, 0.47, 0.5, 0.515)
  const t = smooth(0.44, 0.5, p.value)
  const spread = props.mobile ? 0.3 : 0.55
  return { opacity: o, visibility: o < 0.01 ? 'hidden' : 'visible', letterSpacing: `${spread - t * spread * 0.7}em`, transform: `scale(${1.08 - t * 0.08})` }
})

const captionOpacity = i => 1 - smooth(0.007, 0.0185, Math.abs(p.value - exhibitProgress(i)))
function captionStyle(i) {
  const o = captionOpacity(i)
  const d = p.value - exhibitProgress(i)
  return { opacity: o, visibility: o < 0.01 ? 'hidden' : 'visible', transform: `translate3d(0, ${d * -900}px, 0)` }
}
const firstSentence = s => s.split(/(?<=\.)\s/)[0]

const personStory = [story[1], story[2]]
const shownCerts = certifications.filter(c => c.image)
const moreCerts = certifications.filter(c => !c.image).map(c => `${c.name} (${c.issuer})`).join(', ')

const finalWords = ["LET'S", 'MAKE', 'SOMETHING', 'REMARKABLE.']
function finalWordStyle(i) {
  const t = smooth(0.94 + i * 0.008, 0.965 + i * 0.008, p.value)
  return { opacity: t, transform: `translate3d(0, ${(1 - t) * 0.6}em, 0)` }
}
</script>

<style scoped>
.overlays { position: fixed; inset: 0; z-index: 10; pointer-events: none; color: var(--ivory); }
.overlays :is(a, button) { pointer-events: auto; }
.arrival-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 26px; }
.arrival-actions button { border: 0; cursor: pointer; font-family: inherit; }
.caption, .identity, .work-title, .k-line, .hud, .cue, .rail { will-change: opacity, transform; }

.kicker { color: var(--ink-soft); margin-bottom: 18px; }

/* Arrival */
.arrival { position: absolute; left: var(--gutter); bottom: clamp(56px, 9vh, 96px); max-width: min(46ch, 90vw); }
.role { text-wrap: balance; font-size: clamp(1.35rem, 0.75rem + 2.2vw, 3.1rem); font-weight: 300; line-height: 1.1; letter-spacing: 0.02em; }
.word { display: inline-block; white-space: nowrap; }
.ch { display: inline-block; opacity: 0; transform: translateY(0.5em); }
.ready .ch { animation: chIn 0.9s var(--ease-out) forwards; animation-delay: var(--d); }
@keyframes chIn { to { opacity: 1; transform: none; } }
.where { margin-top: 16px; color: var(--ink-soft); font-size: var(--step-0); line-height: 1.6; letter-spacing: 0.02em; }

.cue { position: absolute; left: 41%; bottom: 28px; transform: translateX(-50%); display: grid; justify-items: center; gap: 12px; color: var(--ink-soft); transition: opacity 0.6s; }
.cue i { width: 1px; height: 46px; background: linear-gradient(var(--ivory), transparent); animation: cue 2.4s var(--ease-in-out) infinite; transform-origin: top; }
@keyframes cue { 0% { transform: scaleY(0); } 50% { transform: scaleY(1); } 100% { transform: scaleY(1); opacity: 0; } }

.identity { position: absolute; left: 0; right: 0; bottom: clamp(70px, 14vh, 150px); text-align: center; font-size: clamp(1.5rem, 1rem + 2vw, 3rem); line-height: 1.1; color: var(--ivory); text-shadow: 0 2px 30px rgba(0, 0, 0, 0.6); padding: 0 var(--gutter); }

/* Kinetic statements */
.kinetic { position: absolute; inset: 0; }
.k-line { position: absolute; left: var(--gutter); right: var(--gutter); font-size: clamp(2.2rem, 1rem + 5.4vw, 7rem); font-weight: 250; letter-spacing: -0.025em; white-space: nowrap; text-shadow: 0 4px 40px rgba(0, 0, 0, 0.55); }
.k-line .serif-italic { font-stretch: normal; color: var(--gold); letter-spacing: -0.01em; }
.k0 { top: 22vh; }
.k1 { top: 46vh; text-align: right; }
.k2 { bottom: 16vh; }

.work-title { position: absolute; inset: 0; display: grid; place-items: center; margin: 0; font-size: clamp(1.6rem, 0.8rem + 3.4vw, 4.6rem); font-weight: 250; text-transform: uppercase; white-space: nowrap; text-shadow: 0 4px 50px rgba(0, 0, 0, 0.7); }

/* Gallery captions */
.caption { position: absolute; top: 50%; margin-top: -200px; width: min(35vw, 480px); padding: clamp(22px, 2.2vw, 34px); }
.caption.on-left { left: var(--gutter); }
.caption.on-right { right: var(--gutter); }
.c-kicker { color: var(--ink-soft); display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 18px; }
.c-idx { color: var(--gold); }
.c-title { font-size: clamp(2rem, 1.1rem + 2.8vw, 4.2rem); font-weight: 250; letter-spacing: -0.02em; line-height: 0.98; }
.c-role { margin-top: 16px; color: var(--gold); font-size: var(--step--1); letter-spacing: 0.02em; }
.c-text { margin-top: 12px; color: var(--ink-soft); line-height: 1.55; }
.c-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 26px; margin-top: 26px; }
.c-live { color: var(--ink-soft); }

.rail { position: absolute; left: 0; right: 0; bottom: 26px; display: flex; justify-content: center; gap: 6px; pointer-events: none; }
.rail button { background: none; border: 0; cursor: pointer; padding: 10px 8px; min-width: 44px; min-height: 44px; color: var(--ink-faint); display: grid; place-items: center; }
.rail button span { padding-bottom: 6px; border-bottom: 1px solid transparent; transition: color 0.3s, border-color 0.3s; }
.rail button.on span, .rail button:hover span { color: var(--ivory); border-color: var(--amber); }

/* Engineer */
.engineer { position: absolute; inset: auto var(--gutter) clamp(64px, 9vh, 96px) var(--gutter); display: grid; grid-template-columns: min(500px, 35vw) min(440px, 31vw); justify-content: space-between; gap: clamp(24px, 4vw, 80px); align-items: end; }
.eng-title { font-size: clamp(2rem, 1rem + 2.5vw, 3.5rem); font-weight: 250; letter-spacing: -0.02em; }
.eng-title .serif-italic { color: var(--gold); font-stretch: normal; }
.eng-text { margin-top: 18px; color: var(--ink-soft); max-width: 46ch; }
.eng-marbles { margin-top: 26px; }
.eng-intro { padding: clamp(22px, 2.2vw, 34px); }
.engineer :deep(button) { pointer-events: auto; }
.final-offer { margin-bottom: 18px; }
.mobile .final-offer :deep(.o-items) { display: none; }
.mobile .final-offer { margin-bottom: 16px; }
.timeline { list-style: none; padding: 10px clamp(18px, 1.8vw, 28px); }
.timeline li { display: grid; grid-template-columns: 11.5em 1fr; gap: 2px 16px; padding: 11px 0; border-top: 1px solid var(--line); }
.timeline li:first-child { border-top: 0; }
.t-period { color: var(--ink-soft); grid-row: span 2; padding-top: 2px; }
.t-role { font-size: var(--step-0); }
.t-org { color: var(--ink-soft); font-size: var(--step--1); }

/* Person */
.person { position: absolute; left: var(--gutter); bottom: clamp(72px, 12vh, 130px); padding: clamp(20px, 2vw, 32px); display: grid; grid-template-columns: minmax(150px, 230px) minmax(0, 46ch); gap: clamp(24px, 3vw, 48px); align-items: end; color: var(--espresso); }
.portrait { aspect-ratio: 3 / 4; overflow: hidden; border-radius: 14px; position: relative; background: #ecdcc2; }
.portrait img { width: 100%; height: 100%; object-fit: cover; object-position: 54% 0%; filter: sepia(0.28) contrast(1.04); mix-blend-mode: multiply; transform: scale(2.2); transform-origin: 54% 5%; }
.portrait::after { content: ''; position: absolute; inset: 0; background: linear-gradient(160deg, rgba(221, 177, 92, 0.28), rgba(240, 146, 58, 0.16)); mix-blend-mode: soft-light; pointer-events: none; }
.person .kicker { color: rgba(21, 14, 10, 0.72); }
.person-title { font-size: clamp(1.8rem, 1rem + 2.8vw, 3.8rem); font-weight: 250; margin-bottom: 18px; }
.person-title .serif-italic { color: var(--copper); font-stretch: normal; }
.person-text p:not(.kicker) { color: rgba(21, 14, 10, 0.78); margin-top: 10px; }

.certs { position: absolute; right: var(--gutter); bottom: clamp(72px, 12vh, 130px); width: min(390px, 28vw); padding: clamp(16px, 1.5vw, 24px); color: var(--espresso); }
.certs-title { color: var(--copper); font-weight: 400; margin-bottom: 12px; }
.certs ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 14px 14px; }
.certs a { display: grid; gap: 1px; text-decoration: none; color: inherit; font-size: 0.8rem; line-height: 1.3; }
.certs img { width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; object-position: top; border-radius: 8px; border: 1px solid rgba(21, 14, 10, 0.18); margin-bottom: 5px; transition: transform 0.5s var(--ease-out); }
.certs a:hover img, .certs a:focus-visible img { transform: translateY(-3px); }
.certs a:hover .cert-name { color: var(--copper); }
.cert-issuer, .cert-more { color: rgba(21, 14, 10, 0.72); }
.cert-more { margin-top: 12px; font-size: 0.76rem; line-height: 1.4; }
.certs-link { display: none; margin-top: 12px; color: var(--copper); }

/* Final */
.final { position: absolute; inset: auto var(--gutter) clamp(28px, 5vh, 56px); color: var(--espresso); }
.final .kicker { color: rgba(21, 14, 10, 0.75); }
.final-title { font-size: min(clamp(2.3rem, 0.6rem + 5.4vw, 7.4rem), 12.5vh); font-weight: 250; letter-spacing: -0.035em; line-height: 0.92; display: flex; flex-wrap: wrap; gap: 0 0.28em; max-width: 14ch; }
.fw { display: inline-block; }
.final-note { margin: 20px 0 24px; max-width: 46ch; color: rgba(21, 14, 10, 0.84); }
.final-plate { width: min(100%, 780px); padding: clamp(16px, 1.6vw, 26px) clamp(18px, 2vw, 30px) 4px; }
.colophon { margin-top: 16px; color: rgba(21, 14, 10, 0.8); text-transform: none; letter-spacing: 0.02em; }

/* HUD */
.hud { position: absolute; left: var(--gutter); right: var(--gutter); bottom: 22px; display: flex; justify-content: space-between; align-items: end; transition: opacity 0.6s; }
.skip { background: none; border: 0; cursor: pointer; color: var(--ink-soft); padding: 12px 0; }
.skip:hover { color: var(--ivory); }
.chapter { position: relative; width: min(340px, 34vw); padding-bottom: 10px; color: var(--ink-soft); text-align: right; }
.chapter-label { display: block; margin-bottom: 10px; }
.track-line { position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--line); }
.track-line i { position: absolute; inset: 0; background: linear-gradient(90deg, var(--gold), var(--amber)); transform-origin: left; }
.daylight :is(.chapter, .skip) { color: rgba(21, 14, 10, 0.8); }
.daylight .track-line { background: rgba(21, 14, 10, 0.25); }
.daylight .track-line i, .daylight .tick.past::before { background: var(--copper); }
.tick { position: absolute; bottom: -10px; width: 22px; height: 22px; margin-left: -11px; padding: 0; border: 0; background: none; cursor: pointer; }
.tick::before { content: ''; position: absolute; left: 50%; top: 50%; width: 5px; height: 5px; margin: -2px 0 0 -2px; border-radius: 50%; background: var(--champagne); opacity: 0.5; transition: transform 0.3s var(--ease-out), background 0.3s, opacity 0.3s; }
.tick.past::before { background: var(--amber); opacity: 1; }
.tick.on::before, .tick:hover::before, .tick:focus-visible::before { transform: scale(1.8); opacity: 1; }
.tick-tip { position: absolute; bottom: 26px; right: 50%; transform: translateX(50%); white-space: nowrap; padding: 6px 9px; background: rgba(21, 14, 10, 0.86); color: var(--ivory); opacity: 0; pointer-events: none; transition: opacity 0.25s; }
.tick:hover .tick-tip, .tick:focus-visible .tick-tip { opacity: 1; }
.seam-wipe { position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: linear-gradient(90deg, transparent, var(--amber) 18%, #ffe2ad 50%, var(--amber) 82%, transparent); box-shadow: 0 0 18px 1px rgba(240, 146, 58, 0.55); transform-origin: left; animation: seamWipe 1.1s var(--ease-in-out) forwards; pointer-events: none; }
.seam-wipe.back { transform-origin: right; }
@keyframes seamWipe { 0% { transform: scaleX(0); opacity: 1; } 55% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(1); opacity: 0; } }

/* Mobile art direction */
.mobile .arrival { bottom: 40px; }
.mobile .arrival::before { content: ''; position: absolute; top: -70px; bottom: -40px; left: calc(-1 * var(--gutter)); width: 100vw; background: linear-gradient(to top, rgba(21, 14, 10, 0.9) 45%, transparent); z-index: -1; }
.mobile .work-title { font-size: clamp(1.25rem, 6.4vw, 1.8rem); }
.mobile .k-line { white-space: normal; font-size: clamp(2rem, 9vw, 3.4rem); line-height: 1; }
.mobile .k1 { text-align: left; top: auto; bottom: 34vh; }
.mobile .k0 { top: 18vh; }
.mobile .k2 { bottom: 14vh; }
.mobile .caption { top: auto; bottom: 74px; margin-top: 0; left: 12px; right: 12px; width: auto; padding: 20px; }
.mobile .c-title { font-size: clamp(1.9rem, 8.4vw, 2.8rem); }
.mobile .c-text { display: none; }
.mobile .c-actions { margin-top: 16px; }
.mobile .rail { bottom: 14px; }
.mobile .engineer { grid-template-columns: minmax(0, 1fr); gap: 18px; bottom: 56px; left: 12px; right: 12px; }
.mobile .eng-intro { padding: 20px; }
.mobile .eng-text { display: none; }
.mobile .timeline { display: none; }
.mobile .eng-marbles { margin-top: 14px; }
.mobile .timeline li { grid-template-columns: 9.5em 1fr; padding: 6px 0; }
.mobile .t-org { display: none; }
.mobile .t-period { grid-row: auto; }
.mobile .person { bottom: 56px; grid-template-columns: 88px 1fr; gap: 18px; left: 12px; right: 12px; padding: 18px; align-items: start; }
.mobile .person-text p:not(.kicker):last-of-type { display: none; }
.mobile .certs { display: none; }
.mobile .certs-link { display: inline-block; padding: 6px 0; }
.mobile .final .kicker { display: none; }
.mobile .final-title { font-size: clamp(1.9rem, 10.2vw, 3.6rem); }
.mobile .final { left: 12px; right: 12px; bottom: 14px; }
.mobile .final > :not(.final-plate) { margin-left: 4px; }
.mobile .final-plate { padding: 16px 16px 2px; }
.mobile .final-note { margin: 16px 0 18px; font-size: var(--step--1); }
.mobile .colophon { display: none; }
.mobile .hud { bottom: 12px; }
.mobile .hud .chapter { display: none; }
/* Small phones: keep the type clear of the sculpture and the name wall */
@media (max-height: 700px) and (max-width: 500px) {
  .final-note { display: none; }
  .arrival .kicker { margin-bottom: 10px; }
  .mobile .final-title { font-size: clamp(1.5rem, 8vw, 2rem); margin-bottom: 14px; }
}

/* No room for the certificates beside the story: link to the list instead */
@media (max-width: 1180px) {
  .certs { display: none; }
  .certs-link { display: inline-block; }
}

/* Short laptop windows */
@media (max-height: 820px) and (min-width: 900px) {
  .eng-text, .eng-marbles :deep(.m-note) { display: none; }
  .eng-title { font-size: min(2.6rem, 6vh); }
  .eng-marbles { margin-top: 16px; }
  .engineer { bottom: 62px; }
  .timeline li { padding: 7px 0; }
  .certs { bottom: 78px; width: min(330px, 25vw); }
  .certs ul { gap: 9px 12px; }
  .certs img { aspect-ratio: 2 / 1; }
  .cert-more { display: none; }
  .final { bottom: 24px; }
  .final .kicker, .colophon { display: none; }
  .final-title { font-size: min(clamp(2.3rem, 0.6rem + 5vw, 6rem), 10.5vh); }
  .final-note { margin: 12px 0 14px; max-width: none; }
}
@media (max-height: 760px) and (min-width: 900px) {
  .cert-issuer { display: none; }
  .cert-name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
}
/* Short landscape screens (phones held sideways) */
@media (max-height: 520px) and (orientation: landscape) {
  .arrival { bottom: 64px; }
  .where, .cue { display: none; }
  .arrival .kicker { margin-bottom: 8px; }
  .arrival-actions { margin-top: 12px; }
  .role { font-size: 1rem; }
  .caption { margin-top: -120px; padding: 16px 20px; }
  .eng-intro { padding: 16px 20px; }
  .final-plate { padding: 6px 18px 0; }
  .c-text { display: none; }
  .rail { display: none; }
  .engineer .timeline { display: none; }
  .person .portrait, .certs { display: none; }
  .person { grid-template-columns: minmax(0, 60ch); bottom: 44px; padding: 14px 20px; }
  .person-title { font-size: 1.5rem; margin-bottom: 8px; }
  .certs-link { display: inline-block; }
  .person-text p:not(.kicker):last-of-type { display: none; }
  .final { bottom: 14px; }
  .final .kicker, .final-note, .colophon, .final-offer, .eng-marbles { display: none; }
  .final-plate { width: auto; }
  .final-title { font-size: clamp(1.6rem, 5.4vw, 2.6rem); margin-bottom: 14px; }
  .k-line { font-size: clamp(1.8rem, 6vw, 3.2rem); }
}
</style>
