/* FEIE calculator UI. Lives in the white card in the green hero, like the form card on the new service pages.
   One question at a time, an editable answer trail, then the result. No build step, no dependencies. */
(function () {
  const L = window.FEIE_LOGIC;
  const root = document.getElementById('feie-calculator');
  let answers = {};
  let history = []; // question ids in the order answered

  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) n.append(k.nodeType ? k : document.createTextNode(k));
    return n;
  };
  const linkEl = l => el('a', { href: l.url, target: '_blank', rel: 'noopener' }, l.label);
  const optLabel = (id, v) => (L.BY_ID[id].options.find(o => o.value === v) || {}).label || v;
  const SHORT = { status: 'Status', year: 'Tax Year', where: 'Living', days: 'Days Abroad', fullYear: 'Full Year in One Country', payer: 'Paid By', filing: 'Filing Status', spouseAbroad: 'Spouse Earns Abroad', income: 'Income', moveMonth: 'Moved In', usPay: 'U.S. Pay Before Move', otherIncome: 'Other Income', otherAmount: 'Other Income Amount', children: 'Children Under 17', foreignTax: 'Foreign Tax' };

  // Step eyebrow plus progress bar, e.g. "STEP 3 OF 10 · WHERE YOU LIVE".
  const TOPIC = { status: 'Your Tax Status', year: 'Tax Year', where: 'Where You Live', days: 'Days Abroad', fullYear: 'Days Abroad', payer: 'Who Pays You', filing: 'Filing Status', spouseAbroad: 'Filing Status', income: 'Your Income', moveMonth: 'Your Move', usPay: 'Your Move', otherIncome: 'Other Income', otherAmount: 'Other Income', children: 'Children', foreignTax: 'Foreign Tax' };
  function progress(q) {
    const total = 10;
    const n = Math.min(Number(q.number) || total, total);
    const step = 'Step ' + q.number + ' of ' + total + ' \u00b7 ' + TOPIC[q.id];
    return el('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '1', 'aria-valuemax': String(total), 'aria-valuenow': String(n), 'aria-label': step },
      el('div', { class: 'eyebrow-sm' }, step),
      el('div', { class: 'progress-track' }, el('div', { class: 'progress-fill', style: 'width:' + (n / total * 100) + '%' })));
  }

  /* Answer trail: every answer so far. Click a chip to change that answer. */
  function chips() {
    return el('div', { class: 'chips' }, history.map(id => el('button', {
      type: 'button', class: 'chip', title: 'Change this answer', onclick: () => jumpTo(id),
    }, el('span', { class: 'chip-k' }, SHORT[id] + ':'), ' ', optLabel(id, answers[id]))));
  }
  function trail(collapsed) {
    if (!history.length) return null;
    if (collapsed) {
      // On the result, the answers fold behind one link so the card stays short on mobile.
      return el('details', { class: 'trail trail-fold' }, el('summary', {}, 'Edit My Answers'), chips());
    }
    return el('div', { class: 'trail' }, el('div', { class: 'eyebrow-sm muted' }, 'Your Answers'), chips());
  }

  function renderQuestion(id) {
    const q = L.BY_ID[id];
    const moved = answers.where === 'moved';
    const title = (id === 'income' && moved && q.titleMoved) ? q.titleMoved : q.title;
    const helper = (id === 'income' && moved && q.helperMoved) ? q.helperMoved : q.helper;
    const showLinks = q.id === 'payer' ? [] : q.links; // the self-employment link only shows on the result
    const name = 'q-' + q.id;
    const options = el('div', { class: 'options' + (q.options.length > 6 ? ' options-grid' : ''), role: 'radiogroup', 'aria-labelledby': name + '-title' },
      q.options.map(o => el('button', {
        type: 'button', class: 'option' + (answers[q.id] === o.value ? ' selected' : ''), role: 'radio',
        'aria-checked': answers[q.id] === o.value ? 'true' : 'false',
        onclick: () => choose(q.id, o.value),
      }, o.label)));
    const card = el('div', { class: 'question' },
      progress(q),
      el('h2', { id: name + '-title', class: 'q-title', tabindex: '-1' }, title),
      el('div', { class: 'helper' },
        el('p', {}, helper),
        showLinks.length ? el('p', { class: 'helper-links' }, 'Learn more: ', ...showLinks.flatMap((k, i) => [i ? ' · ' : '', linkEl(L.LINKS[k])])) : null),
      options,
      history.length ? el('button', { type: 'button', class: 'back', onclick: back }, '← Back') : null,
      trail());
    root.replaceChildren(card);
    card.querySelector('.q-title').focus?.({ preventScroll: true });
  }

  function choose(id, value) {
    const idx = history.indexOf(id); // changing an answer clears everything after it
    if (idx >= 0) { for (const later of history.slice(idx + 1)) delete answers[later]; history = history.slice(0, idx); }
    answers[id] = value;
    history.push(id);
    step();
  }
  function jumpTo(id) {
    const idx = history.indexOf(id);
    for (const later of history.slice(idx)) delete answers[later];
    history = history.slice(0, idx);
    step();
  }
  function back() { const last = history.pop(); if (last) delete answers[last]; step(); }
  function restart() { answers = {}; history = []; step(); }

  function renderResult(outcome) {
    const r = L.buildResult(answers, outcome);
    const figure = (f, lead) => {
      const se = /^Self-Employment/.test(f.label);
      return el('div', { class: 'figure' + (lead ? ' figure-lead' : '') },
        se ? el('div', { class: 'eyebrow-sm' }, 'Self-Employment Tax') : null,
        el('div', { class: 'figure-label' }, se ? 'Not reduced by the FEIE' : f.label),
        el('div', { class: 'figure-value' }, f.value));
    };
    const gtk = r.goodToKnow;
    const card = el('div', { class: 'result', 'data-result': r.letter },
      el('div', { class: 'result-head' },
        el('div', { class: 'eyebrow-sm' }, r.eyebrow),
        el('h2', {}, r.name)),
      r.figures.length ? el('div', { class: 'figures' }, r.figures.map((f, i) => figure(f, i === 0))) : null,
      r.lines.map(t => el('p', {}, t)),
      r.links.length ? el('p', { class: 'helper-links' }, 'Read more: ', ...r.links.flatMap((l, i) => [i ? ' \u00b7 ' : '', linkEl(l)])) : null,
      gtk ? el('div', { class: 'info-box' },
        el('div', { class: 'eyebrow-sm' }, gtk.label),
        el('ul', {}, gtk.items.map(t => el('li', {}, t))),
        el('p', { class: 'helper-links' }, 'Read more: ', ...gtk.links.flatMap((l, i) => [i ? ' \u00b7 ' : '', linkEl(l)]))) : null,
      el('div', { class: 'next-step' },
        el('div', { class: 'eyebrow-sm' }, 'Your Next Step'),
        el('p', {}, r.nextStep),
        el('button', { type: 'button', class: 'btn btn-primary btn-block', onclick: openGetStarted }, 'Get Started')),
      el('div', { class: 'not-ready' },
        el('div', { class: 'eyebrow-sm' }, 'Not Ready Yet?'),
        el('p', {}, 'Book a paid consultation with a CPA or Enrolled Agent, or a free support call with the Greenback team.'),
        el('p', { class: 'text-links' }, linkText(L.LINKS.consultation), el('span', { class: 'sep', 'aria-hidden': 'true' }, '\u00b7'), linkText(L.LINKS.supportCall))),
      el('p', { class: 'small' }, (['A', 'B'].includes(r.letter) ? 'This isn\u2019t tax advice.' : r.estimateLabel) + ' ' + r.filingReminder),
      el('div', { class: 'result-foot' },
        el('button', { type: 'button', class: 'back', onclick: back }, '\u2190 Back'),
        el('button', { type: 'button', class: 'back', onclick: restart }, 'Start Over')),
      trail(true));
    root.replaceChildren(card);
    card.querySelector('h2').setAttribute('tabindex', '-1');
    card.querySelector('h2').focus?.({ preventScroll: true });
  }

  const linkText = l => el('a', { class: 'text-link', href: l.url, target: '_blank', rel: 'noopener' }, l.label + ' \u2192');

  function openGetStarted() {
    const dlg = document.getElementById('get-started');
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }

  function step() {
    const w = L.walk(answers);
    if (w.outcome) renderResult(w.outcome); else renderQuestion(w.current);
  }

  document.getElementById('get-started-close').addEventListener('click', () => document.getElementById('get-started').close());
  document.querySelectorAll('[data-get-started]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openGetStarted(); }));
  step();
})();
