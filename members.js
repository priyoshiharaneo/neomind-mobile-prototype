/* Members (Figma Mobile 633:32957): the family on this account; tapping one opens their drawer (640:37077)
   with their details, user permissions and Save changes. Loaded after index.html's main script. */

const MEMBERS = [
  { first: 'Marcus', last: 'Jackson', email: 'marcus.jackson@gmail.com', admin: true },
  {
    first: 'Noah',
    last: 'Jackson',
    email: 'noah.jackson@gmail.com',
    img: 'mb-noah.png',
    grade: '6th Year',
  },
  {
    first: 'Nora',
    last: 'Jackson',
    email: 'nora.jackson@gmail.com',
    img: 'mb-nora.png',
    grade: '8th Year',
  },
  {
    first: 'Nathan',
    last: 'Jackson',
    email: 'nathan.jackson@gmail.com',
    img: 'mb-nathan.png',
    grade: '4th Year',
  },
  {
    first: 'Nia',
    last: 'Jackson',
    email: 'nia.jackson@gmail.com',
    img: 'mb-nia.png',
    grade: '10th Year',
  },
];
const MB_PERMS = ['Buy credits', 'Create course', 'Delete account', 'Cancel subscription'];
const MB_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const MB_GRADES = [
  '1st',
  '2nd',
  '3rd',
  '4th',
  '5th',
  '6th',
  '7th',
  '8th',
  '9th',
  '10th',
  '11th',
  '12th',
].map((g) => g + ' Year');

const mbAvatar = (m) =>
  `<span class="mbav">${m.img ? `<img src="${A(m.img)}" alt="">` : esc(m.first[0])}</span>`;
const mbSel = (id, label, opts, val, ph) =>
  `<span class="mbd-sel"><select id="${id}" aria-label="${label}">${ph ? `<option value="">${ph}</option>` : ''}${opts
    .map((o) => `<option${o === val ? ' selected' : ''}>${o}</option>`)
    .join('')}</select>${ic('down', 24, '#0F172A', 1.8)}</span>`;
const mbField = (label, html) => `<label class="su-field"><span>${label}</span>${html}</label>`;

/* Plan type (Figma Mobile 640:37097): shown on the profile, and in the admin's drawer.
   Annotation "When active the plans": the Plus card, the Annual toggle and Cancel subscription show only on a paid plan;
   on Free the card says Free and Change plan opens the paywall. */
const mbPlan = () => {
  const paid = !isFree();
  return `<section class="mbplan" aria-label="Plan type"><div class="hd"><b>Plan type</b><button ${paid ? 'data-a="soon"' : 'data-a="paywall" data-why="plan"'}><img src="${A('plan-repeat.svg')}" alt="" width="16" height="16">Change plan</button></div>
    <div class="row"><div class="card"><span class="ic"><img src="${A('plan-badge.svg')}" alt="" width="24" height="24"></span><b>${paid ? 'Plus' : 'Free'}</b><span class="pr"><b>${paid ? '$9.90' : '$0.00'}</b> /mo</span></div>${paid ? `<label class="mbd-tg"><input type="checkbox" checked><span class="sw" aria-hidden="true"></span>Annual</label>` : ''}</div>
    ${paid ? '<button class="cancel" data-a="mbCancelPlan">Cancel subscription</button>' : ''}</section>`;
};
// self: a student looking at their own details (no close, no permissions, nothing else to slide in from)
function mbDrawer(m, self) {
  const inp = (id, val, ph, type = 'text') =>
    `<input id="${id}" type="${type}" placeholder="${ph}" value="${esc(val || '')}">`;
  const perms = MB_PERMS.map(
    (p) =>
      `<label class="mbd-tg"><input type="checkbox" ${m.admin || p !== 'Delete account' ? 'checked' : ''}><span class="sw" aria-hidden="true"></span>${p}</label>`
  ).join('');
  return `<div class="mbd${self ? ' self' : ''}" ${self ? 'aria-label="Your details"' : `role="dialog" aria-modal="true" aria-label="${esc(m.first)}’s details"`}>
    ${statusBar()}
    ${self ? '' : `<button class="mbd-x" aria-label="Close" data-a="mbClose">${ic('x', 24, '#0F172A', 1.8)}</button>`}
    <div class="mbd-top">${mbAvatar(m)}${self ? '' : `<span class="home">${ic('home', 16, '#1DB1BD', 1.8)}${esc(MEMBERS[1].first)}’s home</span>`}</div>
    <div class="scroll"><div class="mbd-form">
      ${mbField('First name', inp('mb-first', m.first, 'John'))}
      ${mbField('Last name', inp('mb-last', m.last, 'Doe'))}
      ${mbField('Mobile number', `<span class="su-phone"><span class="cc" aria-label="United States, +1"><img src="${A('flag-en.svg')}" alt="" width="20" height="14">${ic('down', 18, '#334155', 2)}</span><input id="mb-phone" type="tel" inputmode="tel" placeholder="(000) 000 - 0000"></span>`)}
      <div class="su-field" role="group" aria-label="Birthday"><span>Birthday</span><div class="mbd-bday">${mbSel('mb-m', 'Month', MB_MONTHS, '', 'Month')}${mbSel(
        'mb-d',
        'Day',
        Array.from({ length: 31 }, (_, i) => String(i + 1)),
        '',
        'Day'
      )}${mbSel(
        'mb-y',
        'Year',
        Array.from({ length: 30 }, (_, i) => String(2022 - i)),
        '',
        'Year'
      )}</div></div>
      ${mbField('Grade level', mbSel('mb-grade', 'Grade level', MB_GRADES, m.grade || '6th Year'))}
      ${mbField('Language', mbSel('mb-lang', 'Language', ['English', 'Español', 'Português'], 'English'))}
      ${mbField('Country', mbSel('mb-country', 'Country', ['United States', 'Canada', 'Brazil', 'Mexico'], 'United States'))}
      ${mbField('State', mbSel('mb-state', 'State', ['California', 'Florida', 'New York', 'Texas', 'Washington'], 'California'))}
      ${mbField(m.admin ? 'Email' : 'Student email', inp('mb-email', m.email, 'email@example.com', 'email'))}
      ${mbField('Password', `<span class="su-pass"><input id="mb-pass" type="${S.mbShow ? 'text' : 'password'}" placeholder="password"><button type="button" data-a="mbEye" aria-label="${S.mbShow ? 'Hide password' : 'Show password'}">${ic(S.mbShow ? 'eye' : 'eyeoff', 16, '#0A0A0A', 1.8)}</button></span>`)}
    </div>
    ${self || m.admin ? mbPlan() : `<div class="mbd-perm" role="group" aria-label="User permissions"><span>User permissions</span>${perms}</div>`}
    <p class="mbd-del">To permanently remove your data, <button data-a="soon">delete this account</button></p>
    </div>
    <div class="mbd-save"><button class="su-btn" data-a="mbSave">${ic('save', 24, '#fff', 1.8)}Save changes</button></div>
    ${menu()}
  </div>`;
}

const MB_ME = 1; // the student using the app is Noah
function membersScreen() {
  // a parent sees every member; a student sees only their own details
  if (S.role !== 'parent') {
    S.mbOpen = MB_ME;
    return mbDrawer(MEMBERS[MB_ME], true);
  }
  const cards = MEMBERS.map(
    (m, i) =>
      `<button class="mbc" data-a="mbOpen" data-i="${i}" aria-label="${esc(m.first)} ${esc(m.last)}, ${m.admin ? 'admin' : 'student'}">${mbAvatar(m)}<span class="who"><span class="nm">${esc(m.first)} ${esc(m.last)}<span class="tag${m.admin ? ' admin' : ''}">${m.admin ? 'Admin' : 'Student'}</span></span><small>${esc(m.email)}</small></span>${ic('right', 24, '#0F172A', 1.8)}</button>`
  ).join('');
  const open = S.mbOpen != null ? MEMBERS[S.mbOpen] : null;
  return `${statusBar()}${header()}<div class="scroll" id="scroll"><div class="mbs">${cards}</div><div style="height:170px"></div></div>
  <button class="mbadd" data-a="mbAdd">${ic('circleplus', 24, '#64748B', 1.6)}Add student</button>${menu()}${open ? mbDrawer(open) : ''}`;
}

/* typing keeps the drawer open without re-rendering; only the eye and the buttons re-render */
Object.assign(ACT, {
  members: () => {
    if (typeof stopRec === 'function') stopRec();
    set({
      scr: 'members',
      pop: null,
      sheet: false,
      mbOpen: S.role === 'parent' ? null : MB_ME,
      mbShow: false,
    });
  },
  mbOpen: (el) => {
    set({ mbOpen: +el.dataset.i, mbShow: false });
    setTimeout(() => document.getElementById('mb-first')?.focus({ preventScroll: true }), 320);
  },
  mbClose: () => set({ mbOpen: null }),
  // prototype: cancelling goes back to Free
  mbCancelPlan: () => {
    savePlan('free');
    set({ plan: 'free', credits: PLAN_CREDITS.free });
    const d = app.querySelector('.mbd');
    if (d) d.style.animation = 'none'; // no second slide-in
    toast('Subscription cancelled. You’re on Free now');
  },
  mbEye: () => {
    const keep = {};
    app.querySelectorAll('.mbd input, .mbd select').forEach((x) => {
      if (x.id) keep[x.id] = x.type === 'checkbox' ? x.checked : x.value;
    });
    set({ mbShow: !S.mbShow });
    Object.entries(keep).forEach(([id, v]) => {
      const x = document.getElementById(id);
      if (x) x.value = v;
    });
    app.querySelector('.mbd').style.animation = 'none'; // no second slide-in
    document.getElementById('mb-pass')?.focus();
  },
  mbSave: () => {
    const m = MEMBERS[S.mbOpen],
      f = document.getElementById('mb-first').value.trim(),
      l = document.getElementById('mb-last').value.trim(),
      e = document.getElementById('mb-email').value.trim();
    if (f) m.first = f;
    if (l) m.last = l;
    if (e) m.email = e;
    m.grade = document.getElementById('mb-grade').value;
    set({ mbOpen: S.role === 'parent' ? null : MB_ME });
    toast('Changes saved');
  },
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && S.scr === 'members' && S.mbOpen != null) ACT.mbClose();
});
