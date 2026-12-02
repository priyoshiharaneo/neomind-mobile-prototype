/* Parent home (Figma Mobile 198:17089): Action required (swipe through 3), Dedication time by child (donut, two-week pager),
   Next units for each child. The parent's other tabs reuse Stats (with a pill per child) and Members.
   Loaded after members.js. */

const PH_ACTIONS = [
  ['userplus', 'New user request', 'Approve', 'phApprove'],
  ['card', 'Update card details', 'Change', 'soon'],
  ['warn', 'Credits requested', 'Details', 'soon'],
];
const PH_RANGES = ['Mar 16 - Mar 31', 'Apr 01 - Apr 15', 'Apr 16 - Apr 30'];
// time per child in each range: [hours, minutes, shares of the four children in %]
const PH_TIME = [
  [8, 15, [35, 25, 25, 15]],
  [10, 30, [40, 20, 30, 10]],
  [6, 45, [30, 30, 20, 20]],
];
const PH_SHADES = ['#D8B9FB', '#C08CF5', '#EDE1FD', '#E2CEFB']; // Figma purples, clockwise from the top
const PH_UNITS = [
  ['Ratios and Rates Fundamentals', 32],
  ['Expressions and Equations', 58],
  ['Geometry Basics', 12],
];

function phDonut(t) {
  const R = 66,
    C = 2 * Math.PI * R;
  let at = 0;
  const arcs = t[2]
    .map((p, i) => {
      const len = (p / 100) * C,
        a = `<circle cx="85" cy="85" r="${R}" fill="none" stroke="${PH_SHADES[i]}" stroke-width="20" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-at).toFixed(1)}" transform="rotate(-90 85 85)"/>`;
      at += len;
      return a;
    })
    .join('');
  // a child's bubble sits outside the middle of their slice
  let mid = 0;
  const kids = MEMBERS.filter((m) => !m.admin);
  const tags = t[2]
    .map((p, i) => {
      const ang = ((mid + p / 2) / 100) * 2 * Math.PI - Math.PI / 2;
      mid += p;
      // like Figma, the bubbles sit to the left or right of the ring, at the height of their slice
      const x = 85 + (Math.cos(ang) >= 0 ? 118 : -118),
        y = 85 + Math.sin(ang) * 72;
      return `<span class="phtag" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px" title="${esc(kids[i].first)}"><img src="${A(kids[i].img)}" alt="${esc(kids[i].first)}"><em>${p}%</em></span>`;
    })
    .join('');
  return `<div class="phdon"><svg width="170" height="170" viewBox="0 0 170 170" role="img" aria-label="${t[0]} hours ${t[1]} minutes this period">${arcs}</svg><div class="tot"><b>${t[0]}h</b><span>${t[1]}min</span></div>${tags}</div>`;
}

function parentHome() {
  const r = S.phRange ?? 1,
    t = PH_TIME[r],
    kids = MEMBERS.filter((m) => !m.admin);
  const acts = PH_ACTIONS.filter((a, i) => !(S.phDone || []).includes(i));
  const banners = acts
    .map(
      ([i, t2, cta, a]) =>
        `<button class="phban" data-a="${a}">${ic(i, 20, '#FF6665', 1.8)}<span>${t2}</span><em>${cta} ›</em></button>`
    )
    .join('');
  const units = kids
    .map(
      (k, i) =>
        `<section class="phkid"><div class="hd"><span class="nm"><img src="${A(k.img)}" alt="">${esc(k.first)} ${esc(k.last)}</span><button aria-label="${esc(k.first)}’s home" data-a="stats">${ic('home', 16, '#1DB1BD', 1.8)}${ic('right', 14, '#1DB1BD', 2)}</button></div>
        <div class="row">${PH_UNITS.slice(0, i % 2 ? 1 : 2)
          .map(
            ([u, p], j) =>
              `<div class="phunit"><span class="t">${ic('book', 24, '#334155', 1.6)}${u}</span><span class="p"><span class="bar"><i style="width:${(p + i * 9 + j * 5) % 100}%"></i></span><b>${(p + i * 9 + j * 5) % 100}%</b></span></div>`
          )
          .join('')}</div></section>`
    )
    .join('');
  // until the parent has used their free live lesson, it waits for them at the top (Figma Mobile 1013:97531)
  const tryCard = S.su.trialUsed
    ? ''
    : `<section class="su-pcard phtry"><img src="${A('pa-try.png')}" alt="" width="127" height="114"><h2>Try a live lesson yourself</h2><p>Jump into a grade topic with zero setup</p><span class="dur">${ic('clock', 18, '#334155', 1.8)}~ 30min</span><button class="su-btn" data-a="phTry">Start ${ic('right', 20, '#fff', 2)}</button></section>`;
  return `${statusBar()}${header()}<div class="scroll" id="scroll"><div class="ph">
    ${tryCard}
    ${acts.length ? `<section class="stc phact"><div class="phh"><b>Action required</b><span class="badge">${acts.length}</span></div><div class="phbans" id="phbans">${banners}</div><div class="dots">${acts.map((_, i) => `<i class="${i === (S.phAct || 0) ? 'on' : ''}"></i>`).join('')}</div></section>` : ''}
    <section class="stc phded"><div class="phh"><b>Dedication time</b></div><div class="phrange"><button aria-label="Earlier" data-a="phRange" data-d="-1" ${r === 0 ? 'disabled' : ''}>${ic('left', 16, '#0A0A0A', 2)}</button><span>${PH_RANGES[r]}</span><button aria-label="Later" data-a="phRange" data-d="1" ${r === PH_RANGES.length - 1 ? 'disabled' : ''}>${ic('right', 16, '#0A0A0A', 2)}</button></div>${phDonut(t)}</section>
    <section class="stc phnext"><div class="phh"><b>Next units</b></div>${units}</section>
  </div><div class="menu-pad"></div></div>${menu()}`;
}

Object.assign(ACT, {
  phTry: () => {
    S.su.trialFrom = 'home';
    S.su.step = 'pick';
    S.su.pkGrade = S.su.pkGrade || '8th';
    S.su.pkSubj = S.su.pkSubj || 'ratios-and-proportions';
    set({ scr: 'signup' });
  },
  phRange: (el) =>
    set({ phRange: Math.max(0, Math.min(PH_RANGES.length - 1, (S.phRange ?? 1) + +el.dataset.d)) }),
  phApprove: () => {
    S.phDone = (S.phDone || []).concat(0);
    S.phAct = 0;
    toast('Request approved');
    render();
  },
});

/* the action banners scroll sideways; the dots follow */
app.addEventListener(
  'scroll',
  (e) => {
    if (e.target.id !== 'phbans') return;
    const el = e.target,
      k = Math.round(el.scrollLeft / el.clientWidth);
    if (k === (S.phAct || 0)) return;
    S.phAct = k;
    el.parentElement
      .querySelectorAll('.dots i')
      .forEach((d, i) => d.classList.toggle('on', i === k));
  },
  true
);

/* Members > Add student opens the same invite form the parent saw at sign up */
ACT.mbAdd = () => {
  S.su.fromMembers = true;
  S.su.kName = '';
  S.su.kEmail = '';
  S.su.kGrade = '';
  S.su.step = 'invite';
  set({ scr: 'signup' });
};
