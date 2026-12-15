/* "+ New" course flow. Works like the desktop semantic search prototype (feat/semantic-search-prototype),
   laid out with the mobile Figma screens (Mobile > APP > Student-FTU).
   Pick topic (type, voice or photo; live results) -> tutor -> course type
   -> Lesson by lesson: building -> mic check -> live lesson
   -> Full course: upload (2nd file fails) -> level check intro -> 3 check-in questions -> building -> mic check -> live lesson.
   Topic data (ST, DN, EX, DESC, NONMATH, QB) comes from topics.js. Loaded after index.html's main script. */

const HOME = '8th';
const NC_GRADES = ['6th', '7th', '8th', '9th', '10th', '11th', '12th'].filter((g) =>
  ST.some((e) => e[3] === g)
);
const NC_TUTORS = [
  ['lily', 'Lily', 'The motivating teacher', 'lily-glasses.png'],
  ['kayla', 'Kayla', 'The supportive mentor', 'tutor-kayla.png'],
  ['bert', 'Bert', 'The friendly tutor', 'tutor-bert.png'],
];
/* Image crop of each tutor inside the 98×123 avatar frame (Figma 1697:166323): [scaleX, offsetX, scaleY, offsetY] of the image fill */
const NC_TUTOR_CROP = {
  lily: [0.542, 0.194, 0.879, -0.052],
  kayla: [0.57, 0.169, 0.924, -0.059],
  bert: [0.792, 0.105, 0.879, 0.062],
};
const tutorFace = (id, img) => {
  const [sx, ox, sy, oy] = NC_TUTOR_CROP[id],
    W = 98 / sx,
    H = 123 / sy;
  return `background-image:url(${A(img)});background-size:${W.toFixed(1)}px ${H.toFixed(1)}px;background-position:${(-ox * W).toFixed(1)}px ${(-oy * H).toFixed(1)}px`;
};
const NC_LANGS = [
  ['en', 'EN', 'flag-en.svg', 'English'],
  ['es', 'ES', 'flag-es.svg', 'Spanish'],
  ['pt', 'PT-BR', 'flag-pt.svg', 'Portuguese'],
];
const NC_FILES = ['homework_ch5.jpg', 'class_notes.pdf', 'practice_test.png'];
const NC_PHOTO = ['8.EE.C.7', '7.EE.B.4', '8.EE.C.8', '6.EE.B.7'];
const NC_CT = [
  ['full', 'Full course', 'Built for you, after a quick level check.', 'illus-full.svg', true],
  ['demand', 'Lesson by lesson', 'One ready-made lesson, right away.', 'illus-lesson.svg', false],
];
const NC_BUILD = {
  demand: [
    'Understanding your topic…',
    'Picking the key ideas…',
    'Preparing your tutor…',
    'Setting up your lesson…',
    'Your lesson is ready!',
  ],
  full: [
    'Understanding your goals…',
    'Reading your materials…',
    'Finding your level…',
    'Building your path…',
    'Your course is ready!',
  ],
};
const NC_MIC_ERR = {
  blocked: [
    'Your mic is blocked',
    'Tap the lock icon next to the web address, turn on Microphone, then try again.',
  ],
  system: [
    'Your device is blocking the mic',
    'Open your system settings, allow the microphone for your browser, then try again.',
  ],
  'not-found': ['We can’t find your mic', 'Plug in a microphone or headset, then try again.'],
  'in-use': [
    'Your mic is in use',
    'Close other apps that use your mic, like Zoom or Meet, then try again.',
  ],
};
const byId = (id) => ST.find((x) => x[0] === id);
const gradeTag = (e) => e[3] + ' grade';
const lc = (t) => t.charAt(0).toLowerCase() + t.slice(1);

/* Same scoring as the desktop prototype */
function ncSearch(raw, grade) {
  const q =
    ' ' +
    raw
      .toLowerCase()
      .replace(/[^\p{L}\p{N}²√%+=\-\s]/gu, ' ')
      .replace(/\s+/g, ' ') +
    ' ';
  const toks = q
    .trim()
    .split(' ')
    .filter((t) => t.length >= 3);
  const scored = ST.map((e) => {
    let sc = 0;
    e[4].forEach((kw) => {
      if (q.indexOf(kw) >= 0) sc += 2 + kw.split(' ').length + kw.length / 10;
      else
        toks.forEach((t) => {
          if (kw.length >= 4 && (kw.indexOf(t) === 0 || t.indexOf(kw) === 0)) sc += 1;
        });
    });
    if (e[1].toLowerCase().indexOf(raw.trim().toLowerCase()) >= 0 && raw.trim().length >= 3)
      sc += 3;
    toks.forEach((t) => {
      if (t.length >= 4 && e[1].toLowerCase().indexOf(t) >= 0) sc += 0.8;
    });
    if (e[3] === grade) sc *= 1.15;
    return { e, sc };
  })
    .filter((x) => x.sc > 0)
    .sort((a, b) => b.sc - a.sc);
  const nonMath = NONMATH.some((w) => q.indexOf(' ' + w) >= 0);
  if (nonMath && (!scored.length || scored[0].sc < 4)) return [];
  return scored.slice(0, 20).map((x) => x.e[0]);
}

const ncFresh = () => ({
  step: 'topic',
  mode: 'type',
  q: '',
  settled: false,
  photo: false,
  pick: null,
  info: null,
  browse: false,
  prevQ: '',
  grade: HOME,
  gradeOpen: false,
  bdom: null,
  bAll: false,
  bClusterSeen: false,
  bpick: null,
  topicId: null,
  lesson: null, // search result picked: { tid, i } (its preview sheet is open)
  lessonI: 0, // the lesson the new lesson-by-lesson course starts with
  tutor: null,
  ctype: null,
  lang: 'en',
  files: [],
  cam: false,
  qIdx: 0,
  qAns: {},
  bStep: 0,
  micOk: false,
  micErr: null,
  micLv: null,
  micDevice: '',
  joining: false,
});
S.nc = ncFresh();
let ncTimers = [],
  ncSettle = null,
  ncMic = null,
  ncVoiceTry = null;
const ncClear = () => {
  ncTimers.forEach(clearTimeout);
  ncTimers.forEach(clearInterval);
  ncTimers = [];
  ncVoiceTry = null;
  ncStopMic();
};
const ncSet = (p) => {
  Object.assign(S.nc, p);
  render();
};
const ncAfter = (ms, f) => ncTimers.push(setTimeout(f, ms));
const ncList = () => {
  const n = S.nc,
    typing = n.q.trim().length;
  if (n.mode !== 'type' || n.browse) return [];
  if (n.photo && !typing) return NC_PHOTO;
  return typing >= 2 ? ncSearch(n.q, n.grade) : [];
};

// The student's first name for the greeting above the search (the app's "Welcome, {name}"): the student using the app (Noah)
const studentFirst = () =>
  typeof MEMBERS !== 'undefined' && typeof MB_ME !== 'undefined' && MEMBERS[MB_ME]
    ? MEMBERS[MB_ME].first
    : 'Student';

/* ---------- shared pieces ---------- */
let wzPrev = null,
  wzLen = 0;
function wzAnimate(from, to) {
  const ol = document.querySelector('.wz');
  if (!ol || !ol.animate) return;
  const lis = [...ol.children],
    LINE = 420,
    EASE = 'cubic-bezier(.4,0,.2,1)';
  const IDLE = {
    backgroundColor: '#FFFFFF',
    borderColor: '#CBD5E1',
    color: '#475569',
    boxShadow: '0 0 0 0 #D4F8F9',
  };
  const now = (el) => {
    const c = getComputedStyle(el);
    return {
      backgroundColor: c.backgroundColor,
      borderColor: c.borderTopColor,
      color: c.color,
      boxShadow: c.boxShadow === 'none' ? '0 0 0 0 #D4F8F9' : c.boxShadow,
    };
  };
  const line = (li, a, b, delay) =>
    li &&
    li.animate([{ backgroundSize: a + ' 100%, auto' }, { backgroundSize: b + ' 100%, auto' }], {
      duration: LINE,
      delay,
      easing: EASE,
      fill: 'backwards',
      pseudoElement: '::after',
    });
  if (to > from) {
    for (let k = from + 1, n = 0; k <= to; k++, n++) {
      line(lis[k - 1], '0%', '100%', n * LINE);
      const c = lis[k] && lis[k].firstElementChild;
      if (c)
        c.animate([IDLE, now(c)], {
          duration: 260,
          delay: n * LINE + LINE * 0.8,
          easing: 'ease-out',
          fill: 'backwards',
        });
    }
  } else {
    for (let k = from, n = 0; k > to; k--, n++) {
      const c = lis[k] && lis[k].firstElementChild;
      if (c)
        c.animate(
          [
            {
              backgroundColor: '#3ECED8',
              borderColor: '#3ECED8',
              color: '#FFFFFF',
              boxShadow: '0 0 0 5px #D4F8F9',
            },
            now(c),
          ],
          { duration: 220, delay: n * LINE, easing: 'ease-in', fill: 'backwards' }
        );
      line(lis[k - 1], '100%', '0%', n * LINE + 120);
    }
  }
}
function ncWizard() {
  const n = S.nc,
    full =
      (n.ctype === 'full' || n.levelLeaving) &&
      ['ctype', 'up1', 'up2', 'upload', 'cal1', 'cal2', 'calq', 'build', 'mic'].includes(n.step);
  const steps = ['Topic', 'Tutor', 'Course']
    .concat(full ? ['Find level'] : [])
    .concat(['Live lesson']);
  const cur =
    { topic: 0, tutor: 1, ctype: 2 }[n.step] ??
    (['up1', 'up2', 'upload', 'cal1', 'cal2', 'calq'].includes(n.step) ? 3 : steps.length - 1);
  // Step change (homework help branch): the line toward the next step fills from the left, then that step's circle fills in;
  // going back runs it in reverse. A check mark pops in on a step as it gets done. Runs once, right after the render.
  const prev = wzPrev,
    moved = prev != null && prev !== cur && wzLen === steps.length;
  wzPrev = cur;
  wzLen = steps.length;
  if (moved && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    window.afterRender = () => wzAnimate(prev, cur);
  return `<ol class="wz${fx('wiz') ? ' wz-intro' : ''}" aria-label="Setup steps">${steps
    .map((s, i) => {
      const st = i < cur ? 'done' : i === cur ? 'cur' : 'todo';
      const lv =
        s === 'Find level' ? (n.levelLeaving ? ' wz-shrink' : fx('levelIn') ? ' wz-grow' : '') : '';
      const chk = moved && i >= prev && i < cur ? ' class="wz-check"' : '';
      return `<li class="wz-${st}${lv}"${i === cur ? ' aria-current="step"' : ''}><span>${st === 'done' ? `<i${chk} style="display:flex">${ic('check', 14, '#fff', 3)}</i>` : i + 1}</span><em>${s}</em></li>`;
    })
    .join('')}</ol>`;
}
const ncClose = () =>
  `<button class="nc-x" aria-label="Close" data-a="ncExit">${ic('x', 24, '#0F172A', 1.8)}</button>`;
function ncLily(img, html, btns, tap) {
  return `${statusBar()}<div class="nc nc-white">${ncClose()}
    <div class="lily${tap ? ' tap' : ''}" ${tap ? `data-a="${tap}" role="button" tabindex="0" aria-label="Continue"` : ''}><div class="lily-art"><span class="lily-bg"></span><img src="${A(img)}" alt="Lily"></div><div class="lily-say">${html}</div>${tap ? '<p class="nc-hint">Tap to continue</p>' : ''}</div>
    ${btns ? `<div class="nc-btns">${btns}</div>` : ''}</div>${menu()}`;
}
const btnP = (label, a, dis, arrow = true) =>
  `<button class="nc-p" data-a="${a}" ${dis ? 'disabled' : ''}>${label}${arrow ? ' ' + ic('right', 20, dis ? '#94A3B8' : '#fff', 2) : ''}</button>`;
const btnS = (label, a, back) =>
  `<button class="nc-s" data-a="${a}">${back ? ic('left', 20, '#0F172A', 2) : ''}${label}</button>`;
const ncHead = (title, sub) => `<h2 class="nch">${title}</h2><p class="ncs">${sub}</p>`;

/* ---------- topic ---------- */
function ncCard(id, best, cur, key, noDom) {
  const e = byId(id),
    on = id === cur,
    d = DESC[id] || '';
  return `<div class="tcard${on ? ' on' : ''}${best ? ' best' : ''}">
    <button class="tpick" role="radio" aria-checked="${on}" data-a="${key}" data-id="${id}">
      <span class="tbody"><span class="tmeta">${best ? `<em class="bestm">${ic('spark', 12, '#1B8E9F', 2)}Best match</em>` : ''}<em class="gtag">${gradeTag(e)}</em>${noDom ? '' : `<span>${DN[e[2]]}</span>`}</span><b>${e[1]}</b>${d ? `<span class="desc1">${d}</span>` : ''}</span></button></div>`;
}
function ncTopic() {
  const n = S.nc,
    list = ncList(),
    typing = n.q.trim().length;
  const sel = list.includes(n.pick) ? n.pick : list[0] || null;
  const searching = n.mode === 'type' && !n.browse && typing >= 3 && !list.length && !n.settled;
  const noMatch = n.mode === 'type' && !n.browse && typing >= 3 && !list.length && n.settled;
  const compact = (list.length > 0 || n.browse) && n.mode === 'type';
  const thinking = n.mode === 'reading' || n.mode === 'voice' || searching;
  const hasQ = typing > 0 || n.photo;
  let panel = '';
  if (searching) panel = `<div class="spanel muted" role="status">Looking for matches…</div>`;
  if (noMatch)
    panel = `<div class="spanel"><b>No math topic found for “${esc(n.q.trim())}”</b><p>Neomind covers math for now. Try other words, like the name of the chapter or a problem you’re stuck on, or pick from the full list.</p><button class="nc-chip" data-a="ncBrowse">Browse all topics</button></div>`;
  if (n.mode === 'image')
    panel = `<div class="spanel"><div class="ph-h"><b>Search with a photo</b><button aria-label="Close photo search" data-a="ncImage">${ic('x', 20, '#334155', 1.8)}</button></div><div class="ph-g"><button class="drop" data-a="ncUpload" data-via="file">${ic('image', 24, '#1DB1BD', 1.8)}<u>Browse files</u></button><button class="cam" data-a="ncUpload" data-via="camera">${ic('camera', 24, '#0F172A', 1.8)}Take a photo</button></div></div>`;
  if (n.mode === 'voice' && !n.voiceErr)
    panel = `<div class="spanel c"><span class="wave">${ic('wave', 28, '#1DB1BD', 2)}</span><b role="status">Listening…</b><button class="stop" aria-label="Stop listening" data-a="ncVoice"><i></i></button></div>`;
  if (n.mode === 'voice' && n.voiceErr)
    // prototype: tapping the blocked mic box acts as if the mic was allowed
    panel = `<button class="spanel row mallow" role="alert" data-a="ncMicAllow" aria-label="${NC_MIC_ERR[n.voiceErr][0]}. Tap to allow the microphone"><span class="mbad">${ic('micoff', 20, '#DC2626', 2)}</span><span><b class="red">${NC_MIC_ERR[n.voiceErr][0]}</b><br><span class="muted">${NC_MIC_ERR[n.voiceErr][1]}</span><br><span class="allow">Tap here to allow it</span></span></button>`;
  if (n.mode === 'reading')
    panel = `<div class="spanel row"><span class="spin">${ic('file', 20, '#0F172A', 1.8)}</span><b>Reading homework_ch5.jpg…</b></div>`;
  const qVal = n.mode === 'voice' ? n.voiceText || '' : n.q;
  // AI rings (desktop semantic search / lesson-by-lesson branch): layered dashed rings turning at different speeds and directions,
  // orbiting glow dots, a fine tick ring and a soft core glow; while thinking, ripples pulse out and the arcs flicker faster.
  const V = 'viewBox="0 0 560 560"';
  const gx = `<div class="gx${thinking ? ' think' : ''}" aria-hidden="true">
    <svg ${V} class="r60"><circle cx="280" cy="280" r="262" fill="none" stroke="#77E3E9" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="2 9"/><circle cx="280" cy="280" r="240" fill="none" stroke="#3ECED8" stroke-opacity=".3" stroke-width="3" stroke-dasharray="140 60 30 60 240 80 40 858"/></svg>
    <svg ${V} class="r38"><circle cx="280" cy="280" r="205" fill="none" stroke="#77E3E9" stroke-opacity=".35" stroke-width="2" stroke-dasharray="90 40 12 40 60 40 12 994"/><circle cx="280" cy="280" r="182" fill="none" stroke="#77E3E9" stroke-opacity=".25" stroke-width="1"/></svg>
    <svg ${V} class="r22"><circle cx="280" cy="280" r="160" fill="none" stroke="#3ECED8" stroke-opacity=".45" stroke-width="4" stroke-linecap="round" stroke-dasharray="50 200 30 725"/></svg>
    <div class="core"></div>
    <svg ${V} class="r160"><circle cx="280" cy="280" r="276" fill="none" stroke="#77E3E9" stroke-opacity=".22" stroke-width="6" stroke-dasharray=".8 8.83"/><circle cx="280" cy="280" r="276" fill="none" stroke="#3ECED8" stroke-opacity=".3" stroke-width="12" stroke-dasharray="1.4 143.1"/></svg>
    <svg ${V} class="r18"><circle cx="280" cy="280" r="222" fill="none" stroke="#3ECED8" stroke-opacity=".75" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 1394.7" style="filter:drop-shadow(0 0 4px rgba(62,206,216,.8))"/></svg>
    <svg ${V} class="r27"><circle cx="280" cy="280" r="193" fill="none" stroke="#77E3E9" stroke-opacity=".8" stroke-width="4" stroke-linecap="round" stroke-dasharray=".1 1212.6" style="filter:drop-shadow(0 0 4px rgba(119,227,233,.8))"/></svg>
    <svg ${V} class="r34"><circle class="seg" cx="280" cy="280" r="250" fill="none" stroke="#3ECED8" stroke-opacity=".28" stroke-width="2" stroke-dasharray="24 6 24 6 24 1487"/></svg>
    ${thinking ? '<i class="rip"></i><i class="rip r2"></i>' : ''}</div>`;
  const box = `<div class="sbox${panel ? ' open' : ''}${thinking ? ' think' : ''}${typing ? ' typed' : ''}">
    <div class="srow"><label for="ncq" class="pre sr">Math topic</label><input id="ncq" autocomplete="off" placeholder="${esc(NC_RUN.text)}" value="${esc(qVal)}" enterkeyhint="go">
      ${hasQ ? `<button class="sic" aria-label="Clear search" data-a="ncClearQ">${ic('x', 20, '#64748B', 2)}</button>` : ''}
      ${typing ? '' : `<button class="sic${n.mode === 'voice' ? ' on' : ''}" aria-label="Say it out loud" aria-pressed="${n.mode === 'voice'}" data-a="ncVoice">${ic('mic', 22, '#1DB1BD', 1.8)}</button><button class="sic${n.mode === 'image' ? ' on' : ''}" aria-label="Search with a photo" aria-pressed="${n.mode === 'image'}" data-a="ncImage">${ic('camera', 22, '#1DB1BD', 1.8)}</button>`}</div>${panel}</div>`;

  if (n.browse) return ncBrowseView();
  if (list.length) {
    // Search results as lessons (web branch): the lessons of the best-matching topics, best topic first;
    // in the best topic, lessons whose name has a searched word come first. Picking one opens its preview.
    const res = ncLessonResults(list);
    const cards = res
      .map((r, k) => {
        const on = n.lesson && n.lesson.tid === r.tid && n.lesson.i === r.i;
        return `<div class="tcard lres${k === 0 ? ' best' : ''}${on ? ' on' : ''}"><button class="tpick" data-a="ncLesson" data-t="${r.tid}" data-i="${r.i}" aria-label="${esc(r.l.title)}, lesson ${r.i + 1} of ${esc(r.e[1])}">
      ${lessonCover('Lesson ' + (r.i + 1), false)}<span class="tbody"><span class="tmeta">${k === 0 ? `<em class="bestm">${ic('spark', 12, '#1B8E9F', 2)}Best match</em>` : ''}<em class="gtag">${gradeTag(r.e)}</em><span>${esc(r.e[1])}</span></span><b>${esc(r.l.title)}</b>${r.l.desc ? `<span class="desc1">${esc(r.l.desc)}</span>` : ''}</span></button></div>`;
      })
      .join('');
    const photoHead =
      n.photo && !typing
        ? `<div class="found">${ic('image', 20, '#1B8E9F', 1.8)}<span><b>Found in homework_ch5.jpg</b><br>“Solve for x: 3x + 5 = 2x − 7” and 9 similar problems</span></div>`
        : '';
    return `${statusBar()}<div class="nc">${ncWizard()}${box}${photoHead}<h3 class="srh">Lessons that match <span>· ${res.length} ${res.length === 1 ? 'lesson' : 'lessons'}</span></h3><div class="tlist" role="region" aria-label="Lessons that match">${cards}</div>
<div style="height:170px"></div></div>
      <div class="nc-btns"><button class="browse" data-a="ncBrowse">${ic('grid', 20, '#0F172A', 1.8)}Browse topics</button></div>${n.info ? ncInfo() : ''}${n.lesson ? ncLessonSheet() : ''}${menu()}`;
  }
  return `${statusBar()}<div class="nc">${ncWizard()}<div class="stage${compact || panel || typing ? ' top' : ''}${fx('intro') ? ' sintro' : ''}">${panel || typing ? '' : `<h1 class="swelcome">Welcome, ${esc(studentFirst())}</h1><p class="ssub">Describe the math topic:</p>`}
    <div class="sbwrap">${gx}${box}</div>${panel || typing ? '' : '<p class="shint">Type it, say it, or snap a photo.</p>'}</div></div>${n.info ? ncInfo() : ''}${menu()}`;
}
/* ---------- browse topics (web branch) ----------
   Search bar hidden. "All [grade ▾] categories": the math areas as cards first; picking one turns them into
   tabs (icon above the name, "All" first) over the grade's topics. Continue opens the picked topic. */
const BICON = {
  all: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
  N: 'M4 9h16 M4 15h16 M10 3 8 21 M16 3l-2 18',
  RP: 'M19 5 5 19 M6.5 4a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5 M17.5 15a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5',
  NS: 'M3 12h4l3 8 4-16h7',
  EE: 'M8 21s-4-3-4-9 4-9 4-9 M16 3s4 3 4 9-4 9-4 9 M15 9l-6 6 M9 9l6 6',
  A: 'M5 9h14 M5 15h14',
  F: 'M22 7 13.5 15.5 8.5 10.5 2 17 M16 7h6v6',
  G: 'M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z',
  SP: 'M3 3v16a2 2 0 0 0 2 2h16 M18 17V9 M13 17V5 M8 17v-3',
};
const BTAB = { RP: 'Ratios & Proportions', NS: 'Number System' };
const bIcon = (k, size, color) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${BICON[k]}"/></svg>`;
function ncBrowseView() {
  const n = S.nc,
    inGrade = (e) => n.bAll || e[3] === n.grade;
  const doms = ['all'].concat(
    ['N', 'RP', 'NS', 'EE', 'A', 'F', 'G', 'SP'].filter((k) =>
      ST.some((e) => inGrade(e) && e[2] === k)
    )
  );
  const gName = n.bAll ? 'All grades' : n.grade + ' grade';
  const grades = n.gradeOpen
    ? `<button class="bg-scrim" aria-label="Close grade list" data-a="ncGradeOpen"></button><span class="bgrades" role="radiogroup" aria-label="Grade">${[
        ['all', 'All grades'],
      ]
        .concat(NC_GRADES.map((g) => [g, g + ' grade']))
        .map(([g, label]) => {
          const on = g === 'all' ? !!n.bAll : !n.bAll && g === n.grade;
          return `<button role="radio" aria-checked="${on}" class="bgopt${on ? ' on' : ''}" data-a="ncGrade" data-g="${g}"><span>${label}</span>${on ? ic('check', 16, '#1D7381', 2.5) : ''}</button>`;
        })
        .join('')}</span>`
    : '';
  const head = `<h3 class="allg">${n.bAll ? '' : '<span>All</span>'}<span class="bgw"><button data-a="ncGradeOpen" aria-expanded="${!!n.gradeOpen}" aria-label="Grade: ${gName}. Change grade"><u>${gName}</u>${ic(n.gradeOpen ? 'up' : 'down', 20, '#0F172A', 1.6)}</button>${grades}</span><span>${n.bClusterSeen ? 'topics' : 'categories'}</span></h3>`;
  let body, btns;
  if (!n.bClusterSeen) {
    body = `<div class="bclusters" role="list" aria-label="Math areas">${doms
      .map((k) => {
        const c = ST.filter((e) => inGrade(e) && (k === 'all' || e[2] === k)).length;
        return `<button role="listitem" class="bcluster" data-a="ncCluster" data-d="${k}"><span class="bci">${bIcon(k, 26, '#3ECED8')}</span><span><b>${k === 'all' ? 'All topics' : DN[k]}</b><span>${c} ${c === 1 ? 'topic' : 'topics'}</span></span></button>`;
      })
      .join('')}</div><div style="height:120px"></div>`;
    btns = `<div class="nc-btns">${btnS('Back', 'ncBrowseBack', true)}</div>`;
  } else {
    const tabs = `<div class="btabs" role="tablist" aria-label="Math areas">${doms
      .map((k) => {
        const on = k === 'all' ? !n.bdom : n.bdom === k;
        return `<button role="tab" aria-selected="${on}" class="btab${on ? ' on' : ''}" data-a="ncDom" data-d="${k}">${bIcon(k, 20, on ? '#3ECED8' : '#475569')}<span>${k === 'all' ? 'All' : BTAB[k] || DN[k]}</span></button>`;
      })
      .join('')}</div>`;
    const blist = ST.filter((e) => inGrade(e) && (!n.bdom || e[2] === n.bdom))
      .map((e) => ncCard(e[0], false, n.bpick, 'ncBpick', true))
      .join('');
    body = `${tabs}<div class="tlist" role="radiogroup" aria-label="Topics">${blist}</div><div style="height:150px"></div>`;
    btns = `<div class="nc-btns bbar">${btnS('Back', 'ncBrowseBack', true)}</div>`;
  }
  const html = `${statusBar()}<div class="nc">${ncWizard()}${head}${body}</div>${btns}${n.info ? ncInfo() : ''}${n.lesson ? ncLessonSheet() : ''}${menu()}`;
  // the tab strip is rebuilt on every render: put it back where it was scrolled to
  const prev = window.afterRender;
  window.afterRender = () => {
    if (prev) prev();
    const bar = document.querySelector('.btabs');
    if (bar) bar.scrollLeft = ncTabX;
  };
  return html;
}
// how far the math-area tabs are scrolled, and where to scroll them so the open tab sits in the middle
let ncTabX = 0;
app.addEventListener(
  'scroll',
  (e) => {
    if (e.target.classList && e.target.classList.contains('btabs')) ncTabX = e.target.scrollLeft;
  },
  true
);
const ncTabTarget = (bar) => {
  const t = bar.querySelector('.btab.on');
  if (!t) return 0;
  return Math.max(
    0,
    Math.min(
      bar.scrollWidth - bar.clientWidth,
      t.offsetLeft + t.offsetWidth / 2 - bar.clientWidth / 2
    )
  );
};
// The lessons behind the search results: up to 5 matching topics, each with its lessons (the same ones its course builds)
function ncLessonResults(list) {
  const words = (S.nc.q || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3);
  const all = [];
  list.slice(0, 5).forEach((tid, ti) => {
    const e = byId(tid);
    if (!e) return;
    lessonPool(tid).forEach((l, i) =>
      all.push({ tid, e, ti, i, l, hit: words.some((w) => l.title.toLowerCase().indexOf(w) >= 0) })
    );
  });
  const lead = (r) => r.ti === 0 && r.hit;
  return all.filter(lead).concat(all.filter((r) => !lead(r)));
}
// A search result's preview (like "Add a lesson"): cover, topic, title, what's in it, goals; Choose this lesson goes on to the tutor
function ncLessonSheet() {
  const { tid, i } = S.nc.lesson,
    e = byId(tid),
    l = e && lessonPool(tid)[i];
  if (!l) return '';
  const over = S.nc.info === tid; // opened from the topic's lessons: it stacks on the topic sheet
  return `<div class="isheet-scrim${over ? ' over' : ''}" data-a="ncLessonClose"></div><div class="isheet${over ? ' stacked' : ''}" role="dialog" aria-modal="true" aria-labelledby="ls-t">
    ${over ? `<button class="ls-back" data-a="ncLessonClose">${ic('left', 18, '#1B8E9F', 2.2)}Back to lessons</button>` : ''}${lessonCover('Lesson ' + (i + 1), false)}<div class="ih"><span><span class="tmeta"><em class="gtag">${gradeTag(e)}</em><span>${esc(e[1])}</span></span><h2 id="ls-t">${esc(l.title)}</h2></span><button aria-label="Close" data-a="ncLessonClose">${ic('x', 22, '#0F172A', 1.8)}</button></div>
    <div class="iex"><b class="sent">In this lesson</b><p class="idesc">${esc(l.desc || l.title)}</p></div>
    <b class="lsg">Goals</b><ul class="goals">${l.goals.map((g) => `<li>${ic('check', 16, '#1B8E9F', 2.4)}${esc(g)}</li>`).join('')}</ul>
    ${btnP('Choose this lesson', 'ncChooseLesson', false, false)}</div>`;
}
let ncTopicScroll = 0,
  ncClosing = false,
  ncCalm = false;
function ncInfo() {
  // Topic sheet (web branch): what the topic is, then "Lessons in this topic"; a lesson opens its preview to choose it
  const e = byId(S.nc.info);
  if (!e) return '';
  const ls = lessonPool(e[0]);
  return `<div class="isheet-scrim${S.nc.lesson || ncCalm ? ' still' : ''}" data-a="ncInfoClose"></div><div class="isheet itopic${S.nc.lesson ? ' behind' : ncCalm ? ' calm' : ''}" role="dialog"${S.nc.lesson ? ' aria-hidden="true"' : ''} aria-modal="true" aria-labelledby="info-title">
    <div class="ih"><span><span class="tmeta"><em class="gtag">${gradeTag(e)}</em><span>${DN[e[2]]}</span></span><h2 id="info-title">${e[1]}</h2></span><button aria-label="Close" data-a="ncInfoClose">${ic('x', 22, '#0F172A', 1.8)}</button></div>
    <p>${DESC[e[0]] || ''}</p>${EX[e[0]] ? `<div class="iex"><b>Example</b><span>${EX[e[0]]}</span></div>` : ''}
    <div class="ilbox"><h3>Lessons in this topic <span>· ${ls.length} ${ls.length === 1 ? 'lesson' : 'lessons'}</span></h3><ol aria-label="Lessons in this topic">${ls
      .map(
        (l, i) =>
          `<li><button class="ilrow" data-a="ncLesson" data-t="${e[0]}" data-i="${i}">${lessonCover('Lesson ' + (i + 1), false)}<span><b>${esc(l.title)}</b>${l.desc ? `<span>${esc(l.desc)}</span>` : ''}</span></button></li>`
      )
      .join('')}</ol></div></div>`;
}

/* ---------- tutor + course type ---------- */
function ncTutor() {
  const n = S.nc;
  // Free plan: only Lily; Kayla and Bert carry the Plus tag and open the paywall
  const cards = NC_TUTORS.map(([id, name, role, img]) => {
    const locked = isFree() && id !== 'lily';
    return locked
      ? `<button class="tut tut-lock" data-a="paywall" data-why="tutor" aria-label="${name}, available on paid plans"><span class="tav" aria-hidden="true"><i style="${tutorFace(id, img)}"></i></span><span class="tinfo2"><b>${name}</b><em>${role}</em>${plusTag()}</span></button>`
      : `<button class="tut${n.tutor === id ? ' on' : ''}" data-a="ncTutor" data-id="${id}" aria-pressed="${n.tutor === id}"><span class="tav" aria-hidden="true"><i style="${tutorFace(id, img)}"></i></span><span class="tinfo2"><b>${name}</b><em>${role}</em></span></button>`;
  }).join('');
  return `${statusBar()}<div class="nc">${ncWizard()}${ncHead('Choose your tutor', 'To guide you in the live lesson')}<div class="tuts">${cards}</div><div style="height:120px"></div></div>
    <div class="nc-btns row">${btnS('Back', 'ncBack', true)}${btnP('Next', 'ncToType', !n.tutor)}</div>${menu()}`;
}
function ncType() {
  const n = S.nc;
  // Free plan: Full course is for paid plans (as on the web branch): Paid plans tag, and a tap opens the paywall
  const cards = NC_CT.map(([id, title, sub, img, rec]) =>
    isFree() && id === 'full'
      ? `<button class="ctype ct-lock" data-a="paywall" data-why="full" aria-label="${title}, available on paid plans"><span class="ptag ct-tag">${ic('lock', 12, '#334155', 2.4)}Paid plans</span><img src="${A(img)}" alt=""><b>${title}</b><span>${sub}</span></button>`
      : `<button class="ctype${n.ctype === id ? ' on' : ''}" data-a="ncCtype" data-id="${id}" aria-pressed="${n.ctype === id}">${rec && !isFree() ? `<em class="rec">${ic('plus', 12, '#1B8E9F', 2.4)}Recommended</em>` : ''}<img src="${A(img)}" alt=""><b>${title}</b><span>${sub}</span></button>`
  ).join('');
  const langs = NC_LANGS.map(
    ([id, l, f, name]) =>
      `<label class="lang"><input type="radio" name="lang" ${n.lang === id ? 'checked' : ''} data-a="ncLang" data-id="${id}" aria-label="${name}"><span class="rd"></span><img src="${A(f)}" alt="" width="28" height="28"><span>${l}</span></label>`
  ).join('');
  return `${statusBar()}<div class="nc">${ncWizard()}${ncHead('Select your course type', 'You can’t change this later')}${cards}
    <h3 class="langh">Lesson language</h3><div class="langs" role="radiogroup" aria-label="Lesson language">${langs}</div><div style="height:130px"></div></div>
    <div class="nc-btns row">${btnS('Back', 'ncBack', true)}${btnP('Next', 'ncAfterType', !n.ctype)}</div>${menu()}`;
}

/* ---------- full course: upload (the 2nd file fails, like desktop) ---------- */
function ncUpload() {
  const n = S.nc;
  if (n.cam) {
    return `${statusBar()}<div class="nc nc-white"><button class="nc-x" aria-label="Back to upload" data-a="ncCamDone">${ic('x', 24, '#0F172A', 1.8)}</button>
      <div class="vf"><span class="vf-hint">Point your camera at your homework, notes or a test</span><button class="shutter" aria-label="Take a photo" data-a="ncShot"></button></div></div>
      <div class="nc-btns">${btnP('Done', 'ncCamDone', false, false)}</div>${menu()}`;
  }
  const rows = n.files
    .map(
      (
        f,
        i
      ) => `<li class="${f.err ? 'err' : ''}"><span class="fn"><span>${esc(f.name)}</span><span class="fbar"><i style="width:${f.done || f.err ? 100 : 35}%"></i></span></span>
    <span class="fst">${f.err ? `<button class="retry" data-a="ncRetry" data-i="${i}" aria-label="Error. Please re-upload ${esc(f.name)}">${ic('xcircle', 16, '#DC2626', 2)}Failed<span class="tip" role="tooltip">Error. Please re-upload.</span></button>` : f.done ? 'Uploaded' : 'Uploading…'}</span>
    <button class="frm" aria-label="Remove ${esc(f.name)}" data-a="ncRemove" data-i="${i}">${ic('x', 22, '#334155', 2)}</button></li>`
    )
    .join('');
  const dis = !n.files.length || n.files.some((f) => !f.done);
  return `${statusBar()}<div class="nc">${ncWizard()}${ncHead('Share your materials', 'Homework, notes or a test. It helps us build your course')}
    <div class="upbox"><b>Add photos or files</b><div class="ph-g"><button class="drop" data-a="ncAddFile">${ic('upload', 24, '#1DB1BD', 1.8)}<u>Browse files</u></button><button class="cam" data-a="ncCam">${ic('camera', 24, '#0F172A', 1.8)}Take a photo</button></div>
    ${rows ? `<ul class="ups">${rows}</ul>` : ''}</div><div style="height:150px"></div></div>
    <div class="nc-btns row">${btnS('Skip for now', 'ncToCal')}${btnP('Continue', 'ncToCal', dis, false)}</div>${menu()}`;
}

/* ---------- full course: level check ---------- */
function ncCalStart() {
  return `${statusBar()}<div class="nc">${ncWizard()}${ncHead('Let’s find your level', 'A quick check so your course starts in the right place')}<img class="calimg" src="${A('illus-calib.svg')}" alt="">
    <span class="pill15">${ic('clock', 16, '#334155', 1.8)}15 min or less</span><p class="calp">Some questions may seem unrelated, but they cover key fundamentals.</p><p class="calw" role="note">${ic('warn', 16, '#C77A0D', 1.8)}Answers can’t be changed once submitted.</p></div>
    <div class="nc-btns">${btnP('Start', 'ncCalGo')}</div>${menu()}`;
}
const ncQs = () => {
  const e = byId(S.nc.topicId);
  const d = e ? (QB[e[2]] ? e[2] : e[2] === 'N' ? 'A' : 'EE') : 'EE';
  return QB[d];
};
function ncCalQ() {
  const n = S.nc,
    QS = ncQs(),
    i = Math.min(n.qIdx, QS.length - 1),
    cur = QS[i];
  const order = [
    [0, 1, 2, 3],
    [2, 0, 3, 1],
    [1, 3, 0, 2],
  ][i % 3];
  // Figma Mobile 1666:102825: "Find your level" bar with the timer, the question, lettered options on a grey panel, Confirm
  const opts = order
    .map((k, j) => {
      const t = cur[1][k],
        on = n.qAns[i] === t;
      return `<button class="${on ? 'sel' : ''}" role="radio" aria-checked="${on}" data-a="ncAns" data-t="${esc(t)}"><b>${'ABCDE'[j]}</b><span>${t}</span></button>`;
    })
    .join('');
  return `${statusBar()}<div class="tbar ncal-bar"><button class="back" aria-label="Back" data-a="ncCalBack">${ic('left', 22, '#334155', 2)}</button><div class="pill"><span>Find your level</span><span class="time">${ic('clock', 22, '#0F172A', 1.8)}<span id="clk">${fmt(clockLeft)}</span></span></div></div>
    <div class="nc nc-white ncal"><div class="qh">Question ${String(i + 1).padStart(2, '0')}</div>
    <p class="qt">${cur[0]}</p><div class="mc" role="radiogroup" aria-label="Answers">${opts}</div><div style="height:140px"></div></div>
    <div class="nc-btns ncal-go"><button class="nc-p" data-a="ncNextQ" ${n.qAns[i] ? '' : 'disabled'}>${ic('check', 20, n.qAns[i] ? '#fff' : '#94A3B8', 2)}Confirm</button></div>${menu()}`;
}
function ncCalRes() {
  const C = 2 * Math.PI * 34;
  return `${statusBar(true)}<div class="tbar"><button class="back" aria-label="Back" data-a="toPlan">${ic('left', 22, '#334155', 2)}</button><div class="pill"><span>Calibration results</span></div></div>
    <div class="scroll"><div class="qz">
      <section class="rcard"><h3>Questions ${ic('right', 20, '#334155', 2)}</h3><svg class="donut" width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="40% right"><circle cx="48" cy="48" r="34" fill="none" stroke="#CBD5E1" stroke-width="10"/><circle cx="48" cy="48" r="34" fill="none" stroke="#8FDD6B" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(C * 0.4).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 48 48)"/><text x="48" y="55" text-anchor="middle" font-size="20" font-weight="500" fill="#334155">40%</text></svg></section>
      <section class="rcard"><h3>Prerequisites ${ic('right', 20, '#334155', 2)}</h3><div class="prq">${[
        ['Basic', 2, '#F88E8E'],
        ['Proficient', 3, '#FBC44F'],
        ['Advanced', 2, '#8FDD6B'],
      ]
        .map(
          ([l, v, c]) =>
            `<div><span>${l}</span><b>${v}</b><svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 2 21 7v10l-9 5-9-5V7z" fill="${c}"/></svg></div>`
        )
        .join('')}</div></section>
    </div></div>${menu()}`;
}

/* ---------- building + mic check ---------- */
/* Three stars twinkling one after another, like the lesson-by-lesson branch's building screen */
const NC_STAR =
  'M12 1 C12.9 7.6 16.4 11.1 23 12 C16.4 12.9 12.9 16.4 12 23 C11.1 16.4 7.6 12.9 1 12 C7.6 11.1 11.1 7.6 12 1 Z';
const ncStars = () =>
  `<span class="spk" aria-hidden="true">${[
    [26, 0, 10, '#77E3E9', 0],
    [24, 38, 0, '#1DB1BD', 0.5],
    [40, 18, 26, '#3ECED8', 0.25],
  ]
    .map(
      ([z, x, y, c, d]) =>
        `<svg width="${z}" height="${z}" viewBox="0 0 24 24" style="left:${x}px;top:${y}px;animation-delay:${d}s"><path d="${NC_STAR}" fill="${c}"/></svg>`
    )
    .join('')}</span>`;
function ncBuilding() {
  const n = S.nc,
    msgs = NC_BUILD[n.ctype === 'full' ? 'full' : 'demand'],
    k = Math.min(n.bStep, 4);
  const msg = n.ctype === 'full' && k === 1 && !n.files.length ? 'Checking your answers…' : msgs[k];
  return `${statusBar()}<div class="nc">${ncWizard()}<div class="bld">${ncStars()}<p role="status">${msg}</p><span class="bbarx"><i style="width:${[18, 42, 64, 82, 100][k]}%"></i></span><small>Don’t worry, we’ll notify you when it’s ready.</small></div></div>${menu()}`;
}
function ncMicScreen() {
  // The mic check from the homework help branch (homework-help.html in lesson mode), full screen like the desktop course flows.
  // It posts { type: 'nm-mic', what: 'ready' | 'back' } when the student is ready or goes back.
  const n = S.nc,
    e = byId(n.topicId) || ST[0],
    first = lessonPool(e[0])[0];
  const src = `./homework-help/homework-help.html?mic=lesson&tutor=${encodeURIComponent(n.tutor || 'lily')}&title=${encodeURIComponent(first ? first.title : e[1])}`;
  return `${statusBar()}<iframe class="micframe" src="${src}" title="Mic check" allow="microphone; autoplay"></iframe>`;
}
function newScreen() {
  const n = S.nc;
  switch (n.step) {
    case 'topic':
      return ncTopic();
    case 'tutor':
      return ncTutor();
    case 'ctype':
      return ncType();
    case 'up1':
      return ncLily('lily-avatar.png', 'Time to upload your exercises', '', 'ncUp2');
    case 'up2':
      return ncLily(
        'lily-point.png',
        'We will use them to build your personalized course',
        btnP('Start', 'ncToUpload') + btnS('Later', 'ncToCal')
      );
    case 'upload':
      return ncUpload();
    case 'cal1':
      return ncLily(
        'lily-wave.png',
        'Time for a quick check to see where you’re starting from',
        '',
        'ncCal2'
      );
    case 'cal2':
      return ncCalStart();
    case 'calq':
      return ncCalQ();
    case 'build':
      return ncBuilding();
    case 'mic':
      return ncMicScreen();
  }
  return '';
}

/* ---------- voice + mic (real microphone, like desktop) ---------- */
function ncVoiceStart() {
  ncClear();
  const attempt = (ncVoiceTry = {});
  const show = (err) =>
    ncSet({
      mode: 'voice',
      voiceText: '',
      voiceErr: err,
      q: '',
      pick: null,
      photo: false,
      browse: false,
    });
  const fail = (e) => {
    if (ncVoiceTry !== attempt) return;
    const nm = (e && e.name) || '',
      msg = (e && e.message) || '';
    show(
      /NotFound|Overconstrained/.test(nm)
        ? 'not-found'
        : /NotReadable|Abort/.test(nm)
          ? 'in-use'
          : /system/i.test(msg)
            ? 'system'
            : 'blocked'
    );
  };
  const md = navigator.mediaDevices;
  if (/[?&]micerror(=|&|$)/.test(location.search) || !md || !md.getUserMedia) {
    fail({ name: 'NotAllowedError' });
    return;
  }
  md.getUserMedia({ audio: true })
    .then((st) => {
      st.getTracks().forEach((t) => t.stop());
      if (ncVoiceTry !== attempt) return;
      ncVoiceListen();
    })
    .catch(fail);
}
/* Listening (Figma Mobile 1756:168651): the phrase types itself out word by word, then the results come in */
function ncVoiceListen() {
  ncClear();
  ncSet({
    mode: 'voice',
    voiceText: '',
    voiceErr: null,
    q: '',
    pick: null,
    photo: false,
    browse: false,
  });
  const words = 'the thing where x is on both sides'.split(' ');
  let i = 0;
  ncAfter(900, () => {
    const iv = setInterval(() => {
      i++;
      if (i <= words.length) ncSet({ voiceText: words.slice(0, i).join(' ') });
      else {
        clearInterval(iv);
        ncSet({ q: words.join(' '), mode: 'type', settled: true, voiceText: '' });
      }
    }, 320);
    ncTimers.push(iv);
  });
}
function ncStopMic() {
  const m = ncMic;
  ncMic = null;
  if (!m) return;
  clearInterval(m.iv);
  if (m.stream) m.stream.getTracks().forEach((t) => t.stop());
  if (m.ctx) m.ctx.close().catch(() => {});
}
function ncStartMic() {
  ncStopMic();
  ncSet({ step: 'mic', micOk: false, micErr: null, micLv: null, joining: false });
  const m = (ncMic = {});
  const fail = (nm) => {
    if (ncMic !== m) return;
    ncStopMic();
    ncSet({
      micLv: null,
      micErr: /NotFound|Overconstrained/.test(nm)
        ? 'not-found'
        : /NotReadable|Abort/.test(nm)
          ? 'in-use'
          : 'blocked',
    });
  };
  const md = navigator.mediaDevices;
  if (/[?&]micerror(=|&|$)/.test(location.search) || !md || !md.getUserMedia) {
    fail('NotAllowedError');
    return;
  }
  md.getUserMedia({ audio: true })
    .then((stream) => {
      if (ncMic !== m) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      m.stream = stream;
      const track = stream.getAudioTracks()[0];
      if (!track) {
        fail('NotFoundError');
        return;
      }
      track.addEventListener('ended', () => fail('NotReadableError'));
      if (track.label) S.nc.micDevice = track.label;
      const AC = window.AudioContext || window.webkitAudioContext;
      m.ctx = new AC();
      if (m.ctx.state === 'suspended') m.ctx.resume().catch(() => {});
      const an = m.ctx.createAnalyser();
      an.fftSize = 1024;
      m.ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Uint8Array(an.fftSize);
      let voiced = 0;
      m.iv = setInterval(() => {
        if (ncMic !== m || S.nc.step !== 'mic' || S.scr !== 'new') {
          if (ncMic === m) ncStopMic();
          return;
        }
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (let k = 0; k < buf.length; k++) {
          const v = (buf[k] - 128) / 128;
          sum += v * v;
        }
        const lv = Math.min(1, Math.sqrt(sum / buf.length) * 7);
        const lvs = Array.from(
          { length: 15 },
          (_, k) =>
            lv * (0.35 + 0.65 * Math.sin(((k + 0.5) / 15) * Math.PI)) * (0.7 + Math.random() * 0.3)
        );
        document.querySelectorAll('.bars i').forEach((el, k) => {
          el.style.height = Math.round(6 + lvs[k] * 46) + 'px';
        });
        m.t = (m.t || 0) + 100;
        voiced = lv > 0.15 ? voiced + 100 : Math.max(0, voiced - 50);
        if (voiced >= 500 || m.t >= 3000) {
          ncStopMic();
          ncSet({ micOk: true, micLv: null });
        } // heard them say hi, or the mic works and 3 s passed
      }, 100);
    })
    .catch((e) => fail(e && e.name));
}

/* ---------- lessons of a topic (lesson-by-lesson branch) ----------
   Topics with real lesson names use them (NAMED); the rest get lesson names built from the topic. Each has a length, a description and session goals. */
const GEN_LESSONS = [
  ['intro', 'The big idea', 'What it means and when you use it.'],
  ['practice', 'Step by step', 'Worked examples, solved together.'],
  ['word', 'Word problems', 'Turn real situations into math.'],
  ['mistakes', 'Common mistakes', 'Spot the traps and avoid them.'],
  ['test', 'Test prep', 'Mixed questions like a real test.'],
];
const LESSON_DUR = { intro: 25, practice: 32, word: 30, mistakes: 18, test: 40 };
function lessonPool(tid) {
  if (NAMED[tid]) {
    return NAMED[tid].map((title, i) => {
      const tpl =
        i === 0
          ? 'intro'
          : /^review/i.test(title)
            ? 'test'
            : ['practice', 'word', 'mistakes'][(i - 1) % 3];
      return {
        id: 'n' + i,
        title,
        dur: LESSON_DUR[tpl],
        desc: (NAMED_DESC[tid] || [])[i] || '',
        goals: (NAMED_GOALS[tid] || [])[i] || GEN_GOALS,
      };
    });
  }
  // Topics without named lessons: the first lesson carries the topic's own name and description (not "The big idea"),
  // and the others get names built from the topic, never the old generic ones (Step by step, Word problems, Common mistakes)
  const e = byId(tid),
    topic = e ? e[1] : 'this topic',
    // "Rational vs. irrational numbers" -> "rational vs. irrational numbers"; keeps acronyms like "GCF" as they are
    low = /^[A-Z][a-z]/.test(topic) ? topic[0].toLowerCase() + topic.slice(1) : topic;
  const OWN = {
    intro: [topic, DESC[tid] || `What ${low} means and when you use it.`, GEN_GOALS],
    practice: [
      `Practice ${low}`,
      `Work through problems on ${low} with your tutor.`,
      [
        `Solve problems on ${low} on your own.`,
        `Explain each step of your answer.`,
        `Check your answers as you go.`,
      ],
    ],
    word: [
      `${topic} in real life`,
      `See where ${low} shows up in everyday life.`,
      [
        `Turn a real situation into a math problem.`,
        `Pick the information you need.`,
        `Answer with the right units.`,
      ],
    ],
    mistakes: [
      `Avoid traps with ${low}`,
      `Spot the usual errors with ${low} and fix them.`,
      [
        `Spot the usual errors with ${low}.`,
        `Explain why a wrong answer is wrong.`,
        `Fix the error and solve it again.`,
      ],
    ],
    test: [
      `Review ${low}`,
      `Mixed questions on ${low}, like a real test.`,
      [
        `Review everything about ${low}.`,
        `Solve mixed questions on your own.`,
        `Get ready for a real test.`,
      ],
    ],
  };
  return GEN_LESSONS.map(([tpl]) => ({
    id: tpl,
    title: OWN[tpl][0],
    dur: LESSON_DUR[tpl],
    desc: OWN[tpl][1],
    goals: OWN[tpl][2],
  }));
}

/* ---------- uploads ---------- */
const ncFinishUploads = () =>
  ncSet({
    files: S.nc.files.map((f) =>
      f.done || f.err
        ? f
        : f.fail
          ? Object.assign({}, f, { err: true, fail: false })
          : Object.assign({}, f, { done: true })
    ),
  });
const ncAddUpload = (name) => {
  const cur = S.nc.files;
  ncSet({ files: cur.concat([{ name, done: false, fail: cur.length === 1 }]) });
  ncAfter(1300, ncFinishUploads);
};

/* ---------- actions ---------- */
const ncGoBuild = () => {
  ncClear();
  ncSet({ step: 'build', bStep: 0 });
  [1300, 2600, 3900, 4900].forEach((t, k) => ncAfter(t, () => ncSet({ bStep: k + 1 })));
  ncAfter(5700, () => ncSet({ step: 'mic' }));
};
const ncToTutor = (id) => {
  ncClear();
  ncSet({ pick: id, topicId: id, step: 'tutor', info: null, browse: false });
};
Object.assign(ACT, {
  ncMicAllow: () => ncVoiceListen(),
  newCourse: () => {
    // Like the lesson-by-lesson branch: the study page fades out, then the search opens with its intro (rings grow, bar pops, steps pop in)
    ncClear();
    S.nc = ncFresh();
    wzPrev = null;
    set({ sheet: false, pop: null });
    screenEl.classList.add('pleave');
    setTimeout(() => {
      screenEl.classList.remove('pleave');
      FX.add('intro');
      FX.add('wiz');
      set({ scr: 'new' });
    }, 600);
  },
  ncExit: () => {
    ncClear();
    set({ scr: 'plan' });
  },
  ncNoop: () => {},
  ncClearQ: () => {
    ncClear();
    ncSet({
      q: '',
      pick: null,
      lesson: null,
      mode: 'type',
      photo: false,
      browse: false,
      settled: false,
    });
    const i = document.getElementById('ncq');
    if (i) i.focus();
  },
  ncVoice: () => {
    if (S.nc.mode === 'voice') {
      ncClear();
      ncSet({ mode: 'type', voiceText: '', voiceErr: null });
    } else ncVoiceStart();
  },
  ncImage: () => {
    ncClear();
    ncSet({
      mode: S.nc.mode === 'image' ? 'type' : 'image',
      voiceText: '',
      browse: false,
      photo: false,
    });
  },
  ncUpload: () => {
    ncClear();
    ncSet({ mode: 'reading', pick: null, browse: false });
    ncAfter(2200, () => ncSet({ mode: 'type', photo: true, q: '', pick: null }));
  },
  ncPick: (el) => ncSet({ pick: el.dataset.id }),
  // Continue always opens the chosen topic's details first; "Choose this topic" there moves on
  // Enter in the search opens the first matching lesson's preview
  ncNext: () => {
    const r = ncLessonResults(ncList())[0];
    if (r) ncSet({ lesson: { tid: r.tid, i: r.i } });
  },
  ncInfoClose: () => ncSet({ info: null }),
  // Browse topics: a topic starts with its first lesson
  ncChooseInfo: () => {
    S.nc.lessonI = 0;
    ncToTutor(S.nc.info);
  },
  // Search results: a lesson opens its preview; Choose this lesson starts the course with it
  ncLesson: (el) => {
    const sh = document.querySelector('.isheet.itopic');
    ncTopicScroll = sh ? sh.scrollTop : 0;
    ncSet({ lesson: { tid: el.dataset.t, i: +el.dataset.i } });
    const back = document.querySelector('.isheet.itopic'); // keep the topic where it was, behind the lesson
    if (back) back.scrollTop = ncTopicScroll;
  },
  // closing runs the opening in reverse: the lesson slides down while the topic sheet comes forward, then the state updates
  ncLessonClose: () => {
    const done = () => {
      ncCalm = true; // the topic sheet is already in place: no slide-in on this render
      ncSet({ lesson: null });
      ncCalm = false;
      const sh = document.querySelector('.isheet.itopic');
      if (sh) sh.scrollTop = ncTopicScroll;
    };
    const top = document.querySelector('.isheet.stacked'),
      back = document.querySelector('.isheet.itopic.behind'),
      scrim = document.querySelector('.isheet-scrim.over');
    if (!top || ncClosing || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return ncClosing ? null : done();
    ncClosing = true;
    const o = { duration: 380, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', fill: 'forwards' };
    top.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], o);
    if (scrim) scrim.animate([{ opacity: 1 }, { opacity: 0 }], o);
    if (back)
      back.animate([{ transform: 'translateY(-10px) scale(0.92)' }, { transform: 'none' }], o);
    setTimeout(() => {
      ncClosing = false;
      done();
    }, 380);
  },
  ncChooseLesson: () => {
    const { tid, i } = S.nc.lesson;
    S.nc.lessonI = i;
    S.nc.lesson = null;
    ncToTutor(tid);
  },
  ncBrowse: () => {
    ncClear();
    ncSet({
      browse: true,
      mode: 'type',
      prevQ: S.nc.q,
      prevPhoto: S.nc.photo,
      photo: false,
      q: '',
      pick: null,
      lesson: null,
      gradeOpen: false,
      bdom: null,
      bpick: null,
    });
  },
  ncBrowseBack: () =>
    ncSet({
      browse: false,
      q: S.nc.prevQ || '',
      photo: !!S.nc.prevPhoto,
      settled: true,
      gradeOpen: false,
    }),
  // FTU (web branch): the area cards morph into their places as tabs: each card's box shrinks onto its tab
  // while the icon and name glide over, then the topics list fades in
  ncCluster: (el) => {
    const from = [...document.querySelectorAll('.bcluster')].map((c) => c.getBoundingClientRect());
    ncSet({ bdom: el.dataset.d === 'all' ? null : el.dataset.d, bpick: null, bClusterSeen: true });
    const nc = document.querySelector('.nc'),
      bar = document.querySelector('.btabs');
    if (!nc || !bar) return;
    const X = ncTabTarget(bar); // the strip ends scrolled so the picked area shows (the last ones sit off to the right)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bar.scrollLeft = X;
      return;
    }
    const box = nc.getBoundingClientRect(),
      k = nc.offsetWidth / box.width || 1, // the phone frame may be scaled on desktop
      loc = (r) => ({
        l: (r.left - box.left) * k,
        t: (r.top - box.top) * k + nc.scrollTop,
        w: r.width * k,
        h: r.height * k,
      });
    const ease = 'cubic-bezier(.2,.8,.2,1)',
      D = 640,
      tabs = [...bar.querySelectorAll('.btab')];
    bar.style.overflowX = 'visible'; // let the tabs travel outside the strip while they move
    tabs.forEach((t, i) => {
      const a = from[i],
        r = t.getBoundingClientRect();
      if (!a || !r.width) return;
      const A0 = loc(a),
        R = loc(r),
        delay = i * 30;
      const g = document.createElement('div');
      g.className = 'bghost';
      nc.appendChild(g);
      g.animate(
        [
          {
            left: A0.l + 'px',
            top: A0.t + 'px',
            width: A0.w + 'px',
            height: A0.h + 'px',
            opacity: 1,
          },
          { opacity: 0.9, offset: 0.55 },
          {
            left: R.l - X + 'px',
            top: R.t + 'px',
            width: R.w + 'px',
            height: R.h + 'px',
            opacity: 0,
            borderRadius: '10px',
          }, // where the tab ends once the strip is scrolled
        ],
        { duration: D, delay, easing: ease, fill: 'both' }
      ).onfinish = () => g.remove();
      t.style.position = 'relative';
      t.style.zIndex = '1';
      t.animate(
        [
          {
            transform: `translate(${(A0.l + A0.w / 2 - (R.l + R.w / 2)) / k}px,${(A0.t + A0.h / 2 - (R.t + R.h / 2)) / k}px)`,
            opacity: 0,
          },
          { opacity: 1, offset: 0.45 },
          { transform: `translateX(${-X}px)`, opacity: 1 },
        ],
        { duration: D, delay, easing: ease, fill: 'both' }
      );
    });
    setTimeout(
      () => {
        // hand over from the animation to the real scroll in the same frame, so nothing moves
        bar.style.overflowX = '';
        bar.scrollLeft = X;
        ncTabX = X;
        tabs.forEach((t) => {
          t.getAnimations().forEach((an) => an.cancel());
          t.style.zIndex = '';
        });
      },
      D + tabs.length * 30 + 40
    );
    const list = document.querySelector('.tlist[aria-label="Topics"]');
    if (list)
      list.animate(
        [
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: 480,
          delay: 340,
          easing: ease,
          fill: 'backwards',
        }
      );
  },
  ncGradeOpen: () => ncSet({ gradeOpen: !S.nc.gradeOpen }),
  ncGrade: (el) =>
    ncSet(
      el.dataset.g === 'all'
        ? { bAll: true, gradeOpen: false, bdom: null, bpick: null }
        : { bAll: false, grade: el.dataset.g, gradeOpen: false, bdom: null, bpick: null }
    ),
  ncDom: (el) => {
    ncSet({ bdom: el.dataset.d === 'all' ? null : el.dataset.d, bpick: null });
    const bar = document.querySelector('.btabs');
    if (bar)
      bar.scrollTo({
        left: ncTabTarget(bar),
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
  },
  ncBpick: (el) => ncSet({ bpick: el.dataset.id, info: el.dataset.id }),
  ncBnext: () => {
    if (S.nc.bpick) ncSet({ info: S.nc.bpick });
  },
  ncTutor: (el) => ncSet({ tutor: el.dataset.id }),
  ncToType: () => ncSet({ step: 'ctype' }),
  ncBack: () => ncSet({ step: S.nc.step === 'ctype' ? 'tutor' : 'topic', mode: 'type' }),
  ncCtype: (el) => {
    const id = el.dataset.id,
      wasFull = S.nc.ctype === 'full';
    if (id === 'full' && !wasFull) FX.add('levelIn'); // the "Find level" step grows into the bar
    if (id !== 'full' && wasFull) {
      S.nc.levelLeaving = true;
      ncAfter(460, () => ncSet({ levelLeaving: false }));
    } // ...and shrinks out of it
    ncSet({ ctype: id });
  },
  ncLang: (el) => ncSet({ lang: el.dataset.id }),
  ncAfterType: () => {
    if (S.nc.ctype === 'full') ncSet({ step: 'up1' });
    else ncGoBuild();
  },
  ncUp2: () => ncSet({ step: 'up2' }),
  ncToUpload: () => ncSet({ step: 'upload', cam: false }),
  ncAddFile: () => {
    const n = S.nc.files.length;
    ncAddUpload(NC_FILES[n % NC_FILES.length]);
  },
  ncCam: () => ncSet({ cam: true }),
  ncShot: () => {
    const f = document.querySelector('.vf');
    if (f) f.classList.add('flash');
    const k = S.nc.files.filter((x) => /^Phone photo/.test(x.name)).length + 1;
    setTimeout(() => ncAddUpload('Phone photo ' + k + '.jpg'), 150);
  },
  ncCamDone: () => ncSet({ cam: false }),
  ncRetry: (el) => {
    const i = +el.dataset.i;
    ncSet({
      files: S.nc.files.map((g, j) =>
        j === i ? Object.assign({}, g, { err: false, done: false }) : g
      ),
    });
    ncAfter(1300, ncFinishUploads);
  },
  ncRemove: (el) => {
    const i = +el.dataset.i;
    ncSet({ files: S.nc.files.filter((_, j) => j !== i) });
  },
  ncToCal: () => ncSet({ step: 'cal1' }),
  ncCal2: () => ncSet({ step: 'cal2' }),
  ncCalGo: () => ncSet({ step: 'calq', qIdx: 0, qAns: {} }),
  ncAns: (el) => {
    const a = Object.assign({}, S.nc.qAns);
    a[Math.min(S.nc.qIdx, ncQs().length - 1)] = el.dataset.t;
    ncSet({ qAns: a });
  },
  ncNextQ: () => {
    if (S.nc.qIdx < ncQs().length - 1) ncSet({ qIdx: S.nc.qIdx + 1 });
    else ncGoBuild();
  },
  ncSkipQ: () => ACT.ncNextQ(),
  // back from a question goes to the previous one, or to the level check intro
  ncCalBack: () => (S.nc.qIdx > 0 ? ncSet({ qIdx: S.nc.qIdx - 1 }) : ncSet({ step: 'cal2' })),
  ncMicStart: () => {
    ncSet({ joining: true });
    ncAfter(1200, () => {
      ncStopMic();
      const e = byId(S.nc.topicId) || ST[0],
        id = 'c' + Date.now();
      const icon = e[2] === 'G' ? 'course-triangles.svg' : 'course-fractions.svg';
      const pool = lessonPool(e[0]),
        kind = S.nc.ctype === 'full' ? 'full' : 'demand';
      S.courses = S.courses.concat([
        {
          id,
          name: e[1],
          icon,
          pct: 0,
          cur: 1,
          step: 'live',
          tutor: S.nc.tutor || 'lily',
          kind,
          pool,
          lessons: kind === 'full' ? pool.slice(0, 5) : [pool[S.nc.lessonI] || pool[0]],
        },
      ]);
      switchCourse(id);
      ACT.startLive(); // straight into the live lesson, like desktop
    });
  },
  ncCalRes: () => set({ scr: 'calres', pop: null }),
});

/* Placeholder that types and erases (web branch examples, 60 ms per letter). "Describe the math topic" sits under
   the welcome. It updates the input's placeholder directly, so nothing re-renders; it pauses while the student has typed something. */
const NC_RUN = { text: '' };
(() => {
  const P = [
    'Ratios, proportions & percentages',
    'The Pythagorean theorem',
    'Area & volume of 3D solids',
    'Quadratic equations',
    'Exponential & logarithmic functions',
  ];
  let i = 0,
    n = 0,
    dir = 1,
    hold = 8;
  setInterval(() => {
    if (S.scr !== 'new' || S.nc.step !== 'topic' || S.nc.q || S.nc.mode === 'voice') return;
    const p = P[i];
    if (hold > 0) {
      hold--;
      return;
    }
    n += dir;
    if (n >= p.length) {
      n = p.length;
      dir = -1;
      hold = 40;
    } else if (n <= 0) {
      n = 0;
      dir = 1;
      i = (i + 1) % P.length;
      hold = 8;
    }
    NC_RUN.text = p.slice(0, n);
    const el = document.getElementById('ncq');
    if (el) el.placeholder = NC_RUN.text;
  }, 60);
})();

/* Mic check (homework help) reports back: ready -> the new course opens on its live lesson; back -> previous step */
function ncMicReady() {
  if (S.scr !== 'new' || S.nc.step !== 'mic') return;
  // the sign up is over once the course exists: later searches close back to the study plan, not to Who's signing up?
  if (S.su) S.su.fromStudent = false;
  const e = byId(S.nc.topicId) || ST[0],
    id = 'c' + Date.now();
  const icon = e[2] === 'G' ? 'course-triangles.svg' : 'course-fractions.svg';
  const pool = lessonPool(e[0]),
    kind = S.nc.ctype === 'full' ? 'full' : 'demand';
  S.courses = S.courses.concat([
    {
      id,
      name: e[1],
      tid: e[0],
      icon,
      pct: 0,
      cur: 1,
      step: 'live',
      tutor: S.nc.tutor || 'lily',
      kind,
      pool,
      lessons: kind === 'full' ? pool.slice(0, 5) : [pool[S.nc.lessonI] || pool[0]],
    },
  ]);
  switchCourse(id);
  ACT.startLive();
}
window.addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data || e.data.type !== 'nm-mic') return;
  if (e.data.what === 'ready') ncMicReady();
  else if (e.data.what === 'back' && S.scr === 'new' && S.nc.step === 'mic')
    ncSet({ step: S.nc.ctype === 'full' ? 'cal2' : 'ctype' });
});

/* typing: live results like desktop (settles after 900 ms); Enter picks the selected topic */
app.addEventListener('input', (e) => {
  if (e.target.id !== 'ncq') return;
  const v = e.target.value,
    pos = e.target.selectionStart;
  // FLIP: where the bar is now, so it can glide (and slim down) to where the new render puts it, in one move
  const b0 = e.target.closest('.sbox')?.getBoundingClientRect(),
    h0 = e.target.closest('.srow')?.offsetHeight;
  clearTimeout(ncSettle);
  ncSettle = setTimeout(() => {
    if (S.scr !== 'new' || S.nc.step !== 'topic') return;
    const had = document.activeElement && document.activeElement.id === 'ncq';
    const p = had ? document.activeElement.selectionStart : null;
    ncSet({ settled: true });
    if (had) refocus(p);
  }, 900);
  ncSet({ q: v, settled: false, pick: null, mode: 'type', browse: false, photo: false });
  refocus(pos); // the list re-renders on every key, so put the caret back
  ncGlide(b0, h0);
});
function ncGlide(b0, h0) {
  const box = document.querySelector('.nc .sbox'),
    row = box && box.querySelector('.srow');
  if (!b0 || !box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const b1 = box.getBoundingClientRect(),
    dy = b0.top - b1.top;
  const o = { duration: 420, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' };
  if (Math.abs(dy) > 1)
    (box.closest('.sbwrap') || box).animate(
      [{ transform: `translateY(${dy}px)` }, { transform: 'none' }],
      o
    );
  if (row && h0 && Math.abs(h0 - row.offsetHeight) > 1) {
    row.style.transition = 'none';
    row.animate([{ height: h0 + 'px' }, { height: row.offsetHeight + 'px' }], o);
    requestAnimationFrame(() => (row.style.transition = ''));
  }
}
app.addEventListener('focusin', (e) => {
  if (e.target.id === 'ncq' && S.nc.browse) {
    ncSet({
      browse: false,
      q: S.nc.prevQ || '',
      photo: !!S.nc.prevPhoto,
      settled: true,
      gradeOpen: false,
    });
    refocus();
  }
});
function refocus(pos) {
  const i = document.getElementById('ncq');
  if (!i) return;
  i.focus();
  const p = pos ?? i.value.length;
  try {
    i.setSelectionRange(p, p);
  } catch (_) {
    /* ignore */
  }
}
app.addEventListener('keydown', (e) => {
  if (e.target.id === 'ncq') {
    if (e.key === 'Enter') {
      e.preventDefault();
      ACT.ncNext();
    }
    if (e.key === 'Escape') ncSet({ mode: 'type' });
  }
  if (e.key === 'Enter' && e.target.matches('[role="button"][data-a]')) e.target.click();
});
