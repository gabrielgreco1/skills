/* Scene kit: building blocks for the screen kinds of a guided lesson.
   Every function is pure: same state and time → same markup. Requires motion.js. */
(function (global) {
  'use strict';
  const M = global.LessonMotion, esc = M.escape;
  const op = v => `opacity="${M.clamp(v).toFixed(3)}"`;
  // SVG attributes for an element entering with fade + small rise (see M.enter).
  const rise = e => `opacity="${e.opacity.toFixed(3)}" transform="translate(0 ${e.y.toFixed(2)})"`;

  // Full-width drawing. Size w×h to the content itself, with no empty margins: the drawing then
  // fills the scene on desktop and stays readable when it shrinks to a phone width.
  // `view` lets a camera frame part of the drawing; mark it so the checker knows clipping is
  // intended and only data-qa-focal must stay in frame. `scroll` is a last resort for drawings
  // that cannot be recomposed: a phone then pans a 760 px wide copy.
  // `narrow: { body, w, h }` is a recomposed version (e.g. stacked vertically) shown only on phones;
  // render both from the same state: CSS picks one, so render stays independent of the viewport.
  function diagram(body, { w = 1200, h = 560, view, camera = false, scroll = false, defs = '', narrow = null } = {}) {
    const one = (b, box, cls) => `<svg class="${cls}" viewBox="${box}" preserveAspectRatio="xMidYMid meet" role="img" ${camera ? 'data-qa-camera="câmera segue o foco"' : ''}>${defs}${b}</svg>`;
    const wide = one(body, view || `0 0 ${w} ${h}`, narrow ? 'sc-only-wide' : '');
    const tall = narrow ? one(narrow.body, narrow.view || `0 0 ${narrow.w} ${narrow.h}`, 'sc-only-narrow') : '';
    return `<div class="sc-full ${scroll ? 'sc-wide" data-qa-scroll="diagrama rola no celular' : ''}">${wide}${tall}</div>`;
  }
  // Copy on the left, visual on the right: the screen's single text region. `say` is the idea in one sentence;
  // `sub` a short complement; `read` an optional deeper explanation (up to ~5 lines) in the body style.
  function split({ say, sub = '', read = '', visual, kicker = '' }) {
    return `<div class="sc-split" data-voice="scene"><div class="sc-copy">${kicker ? `<p class="sc-label">${kicker}</p>` : ''}<p class="sc-say" data-qa-text="say">${say}</p>${sub ? `<p class="sc-sub" data-qa-text="sub">${sub}</p>` : ''}${read ? `<p class="sc-read" data-qa-text="read">${read}</p>` : ''}</div><div class="sc-visual">${visual}</div></div>`;
  }
  // One big statement or number in the middle of the screen.
  function hero({ big = '', say = '', sub = '', style = '' }) {
    return `<div class="sc-center" data-voice="scene" style="${style}">${big ? `<p class="sc-big" data-qa-text="big">${big}</p>` : ''}${say ? `<p class="sc-say" data-qa-text="say">${say}</p>` : ''}${sub ? `<p class="sc-sub" data-qa-text="sub">${sub}</p>` : ''}</div>`;
  }

  // Terminal mock. `script[k]` holds the lines shown during step k: earlier steps appear complete,
  // later steps are absent. A line is typed ({type:true,text,at,cps}) or shown ({text,at,cls,hl}).
  // A highlight (hl) belongs to its own step only, so one thing is lit at a time; `keep: true` keeps it.
  function terminal(state, time, script, { title = 'terminal', prompt = '$ ', badge = 'simulação' } = {}) {
    let out = '';
    script.forEach((lines, k) => {
      if (k > state.step) return;
      const t = k < state.step ? 1e9 : time;
      for (const line of lines) {
        if (t < line.at) continue;
        if (line.type) {
          const typed = M.typed(line.text, t, line.at, line.cps || 30), typing = typed.length < line.text.length;
          out += `<span class="p">${esc(line.prompt ?? prompt)}</span><span class="k">${esc(typed)}</span>${typing ? '<span class="cursor"></span>' : ''}\n`;
        } else {
          const e = M.enter(t, line.at, .35, 6), hl = line.hl !== undefined && t >= line.hl && (k === state.step || line.keep);
          out += `<span class="${line.cls || ''} ${hl ? 'hl' : ''}" style="${e.style};display:inline-block">${esc(line.text)}</span>\n`;
        }
      }
    });
    return `<div class="sc-center"><div class="mock" data-qa-text="terminal"><div class="mock-bar"><i></i><i></i><i></i><span>${esc(title)}</span><em>${esc(badge)}</em></div><pre>${out}</pre></div></div>`;
  }
  // App/screen mock: a device-like card with a title bar. `body` is HTML built from .app-* classes.
  function app({ title, body, badge = 'simulação', note = '' }) {
    return `<div class="sc-center"><div class="mock-app" data-qa-text="app"><div class="mock-app-bar"><b>${esc(title)}</b><em>${esc(badge)}</em></div><div class="mock-app-body">${body}</div></div>${note ? `<p class="sc-note">${esc(note)}</p>` : ''}</div>`;
  }

  // Practice screen with choice cards. Continuar stays disabled until an answer exists;
  // the second step ("Conferir") reveals feedback specific to the chosen answer.
  function quiz({ id, kicker = '', title, question, hint = '', options, correct, feedback, sources, lang = 'pt-BR' }) {
    const T = { 'pt-BR': ['Escolha uma resposta', 'Conferir', 'Escolha uma resposta abaixo.', 'Boa. Agora confira.', 'Isso. Siga quando quiser.', 'Leia a explicação: ela mostra o que muda o resultado.', 'Resposta'], en: ['Choose an answer', 'Check', 'Choose an answer below.', 'Good. Now check it.', 'Right. Continue when ready.', 'Read the explanation: it shows what changes the result.', 'Answer'], es: ['Elige una respuesta', 'Comprobar', 'Elige una respuesta abajo.', 'Bien. Ahora compruébalo.', 'Correcto. Sigue cuando quieras.', 'Lee la explicación: muestra qué cambia el resultado.', 'Respuesta'] }[lang] || [];
    for (const o of options) if (!feedback[o.value]) throw new Error(`Quiz ${id}: feedback missing for ${o.value}`);
    return {
      // The default (no answer) cannot reach the feedback step, so it is not a capture scenario.
      id, kind: 'pratica', kicker, title, sources, initialInputs: { a: '' }, auditDefault: false,
      controls: [{ key: 'a', type: 'choice', label: T[6], options }],
      auditCases: [{ id: 'certa', inputs: { a: correct } }, { id: 'errada', inputs: { a: options.find(o => o.value !== correct).value } }],
      ready: s => s.step > 0 || s.inputs.a !== '', waitLabel: T[0],
      steps: [{ id: 'pergunta', label: '', duration: .6 }, { id: 'resposta', label: '', duration: .6, cta: T[1] }],
      render({ state, time }) {
        const a = state.inputs.a, e = M.enter(state.step === 0 ? time : 9, 0, .5), f = M.enter(state.step === 1 ? time : 0, .05, .5);
        // The longest feedback is laid out invisibly before the answer, so nothing moves when it appears.
        const longest = Object.values(feedback).reduce((x, y) => y.length > x.length ? y : x, '');
        const fb = state.step === 1 && a ? `<p class="sc-feedback ${a === correct ? '' : 'wrong'}" style="${f.style}" data-qa-text="feedback">${esc(feedback[a])}</p>` : `<p class="sc-feedback" style="visibility:hidden" aria-hidden="true">${esc(longest)}</p>`;
        return { html: `<div class="sc-center"><div class="sc-question" data-voice="scene" style="${e.style}"><p class="sc-say" data-qa-text="pergunta">${esc(question)}</p>${hint ? `<p class="sc-sub" data-qa-text="dica">${esc(hint)}</p>` : ''}${fb}</div></div>`, caption: state.step === 0 || !a ? (a ? T[3] : T[2]) : a === correct ? T[4] : T[5] };
      }
    };
  }
  // Summary cards: [{icon, text, sub}], entering one after another.
  function cards(items, time) {
    return `<div class="sc-cards">${items.map((c, n) => `<div class="sc-card" style="${M.enter(time, .1 + n * .18, .55).style}" data-qa-text="card${n}"><b aria-hidden="true">${c.icon || ''}</b><p>${c.text}</p>${c.sub ? `<span>${c.sub}</span>` : ''}</div>`).join('')}</div>`;
  }

  // ---- Mechanism primitives: draw the system as real parts with real directions. ---------------------------
  // Everything below is pure SVG markup from (state, time). Coordinates are in the diagram's viewBox units.
  // node: a named component. `glow` (0–1) lights it while it is the one acting; `value` is a live readout
  // (a count, a status); `tone` picks the semantic colour (accent | warm | good | bad).
  const TONES = { accent: ['var(--accent)', 'var(--accent-soft)'], warm: ['var(--warm)', 'var(--warm-soft)'], good: ['var(--good)', 'var(--good-soft)'], bad: ['var(--bad)', 'var(--bad-soft)'] };
  function node({ x, y, w = 230, h = 100, title, sub = '', value = '', glow = 0, tone = 'accent', enter = null, qa = '' }) {
    const [line, soft] = TONES[tone] || TONES.accent, g = M.clamp(glow), e = enter ? rise(enter) : '';
    const cx = x + w / 2, qaT = qa ? `data-qa-text="${esc(qa)}"` : 'data-qa-text="node"';
    return `<g ${e}>${g > .01 ? `<rect x="${x - 8 * g}" y="${y - 8 * g}" width="${w + 16 * g}" height="${h + 16 * g}" rx="${26 + 6 * g}" fill="${line}" opacity="${(.16 * g).toFixed(3)}"/>` : ''}
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${g > .5 ? soft : 'var(--surface)'}" stroke="${g > .01 ? line : 'var(--line)'}" stroke-width="${(2 + 1.5 * g).toFixed(2)}"/>
      <text x="${cx}" y="${y + (sub || value ? h * .42 : h * .58)}" text-anchor="middle" font-size="26" font-weight="700" fill="var(--ink)" ${qaT}>${esc(title)}</text>
      ${sub ? `<text x="${cx}" y="${y + h * .72}" text-anchor="middle" font-size="19" font-family="var(--mono)" fill="var(--muted)" data-qa-text="node-sub">${esc(sub)}</text>` : ''}
      ${value !== '' ? `<text x="${x + w - 16}" y="${y + 30}" text-anchor="end" font-size="22" font-weight="700" font-family="var(--mono)" fill="${line}" data-qa-text="node-value">${esc(value)}</text>` : ''}</g>`;
  }
  // edge: a connection that DRAWS ON (its label sits BELOW the line so a packet never covers it) (p 0→1) with an arrowhead at its tip. When complete and `flow` (a time
  // value) is given, small dashes travel along it in the direction of the data.
  function edge({ from, to, p = 1, bend = 0, flow = null, tone = 'accent', dashed = false, label = '' }) {
    const q = M.clamp(p); if (q <= 0) return '';
    const [line] = TONES[tone] || TONES.accent, len = M.quadLength(from, to, bend), tip = M.quad(from, to, bend, q), c = tip.c;
    const d = `M${from.x} ${from.y} Q${c.x.toFixed(1)} ${c.y.toFixed(1)} ${to.x} ${to.y}`;
    const mid = M.quad(from, to, bend, .5);
    const base = `<path d="${d}" fill="none" stroke="${line}" stroke-opacity=".45" stroke-width="4" stroke-linecap="round" stroke-dasharray="${dashed ? '2 12' : len.toFixed(1)}" stroke-dashoffset="${dashed ? 0 : (len * (1 - q)).toFixed(1)}"/>`;
    const run = flow !== null && q >= 1 ? `<path d="${d}" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 22" stroke-dashoffset="${(-flow * 60).toFixed(1)}"/>` : '';
    const head = `<path d="M-13 -9 L0 0 L-13 9" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)}) rotate(${tip.angle.toFixed(1)})"/>`;
    const tag = label && q >= 1 ? `<text x="${mid.x.toFixed(1)}" y="${(mid.y + 38).toFixed(1)}" text-anchor="middle" font-size="19" font-family="var(--mono)" fill="var(--muted)" data-qa-text="edge-label">${esc(label)}</text>` : '';
    return `<g>${base}${run}${head}${tag}</g>`;
  }
  // packet: the thing that travels (a request, a row, a message), labelled with its REAL content. It leaves with
  // a small pop, follows the edge's curve with ease-in-out, leaves a fading trail and lands with a pulse.
  function packet({ from, to, bend = 0, p, label, tone = 'warm', w = 0 }) {
    const q = M.clamp(p); if (q <= 0 || q >= 1.0001 && p > 1.35) return '';
    const [line, soft] = TONES[tone] || TONES.warm, width = w || 28 + String(label).length * 10.5, h = 38;
    const one = (k, o, s) => { const pt = M.quad(from, to, bend, M.easeInOutCubic(M.clamp(q - k))); return `<rect x="${(pt.x - width / 2 * s).toFixed(1)}" y="${(pt.y - h / 2 * s).toFixed(1)}" width="${(width * s).toFixed(1)}" height="${(h * s).toFixed(1)}" rx="${(h / 2 * s).toFixed(1)}" fill="${line}" opacity="${o}"/>`; };
    const lead = M.quad(from, to, bend, M.easeInOutCubic(q)), pop = .85 + .15 * M.spring(M.segment(q, 0, .18)) + .1 * M.pulse(q, .88, .12);
    const trail = q < 1 ? one(.05, .14, .92) + one(.1, .07, .84) : '';
    return `<g>${trail}<g transform="translate(${lead.x.toFixed(1)} ${lead.y.toFixed(1)}) scale(${pop.toFixed(3)})"><rect x="${-width / 2}" y="${-h / 2}" width="${width}" height="${h}" rx="${h / 2}" fill="${soft}" stroke="${line}" stroke-width="2.5"/><text y="7" text-anchor="middle" font-size="19" font-weight="650" font-family="var(--mono)" fill="var(--ink)" data-qa-text="packet" data-qa-allow-overlap="1">${esc(label)}</text></g></g>`;
  }
  // queue: slots that fill one by one; `filled` may be fractional (the last slot grows in). Reads as "work waiting".
  function queue({ x, y, slots = 6, filled = 0, slotW = 54, slotH = 64, gap = 10, tone = 'warm', label = '' }) {
    const [line, soft] = TONES[tone] || TONES.warm, total = slots * slotW + (slots - 1) * gap;
    let out = label ? `<text x="${x + total / 2}" y="${y - 14}" text-anchor="middle" font-size="19" font-family="var(--mono)" fill="var(--muted)" data-qa-text="queue-label">${esc(label)}</text>` : '';
    for (let i = 0; i < slots; i++) {
      const sx = x + i * (slotW + gap), f = M.clamp(filled - i), s = M.spring(f);
      out += `<rect x="${sx}" y="${y}" width="${slotW}" height="${slotH}" rx="12" fill="none" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="${f > 0 ? 0 : '5 6'}"/>`;
      if (f > 0) out += `<rect x="${(sx + slotW / 2 - slotW / 2 * s).toFixed(1)}" y="${(y + slotH / 2 - slotH / 2 * s).toFixed(1)}" width="${(slotW * s).toFixed(1)}" height="${(slotH * s).toFixed(1)}" rx="12" fill="${soft}" stroke="${line}" stroke-width="2.5"/>`;
    }
    return `<g>${out}</g>`;
  }
  global.LessonKit = Object.freeze({ op, rise, diagram, split, hero, terminal, app, quiz, cards, node, edge, packet, queue });
})(window);
