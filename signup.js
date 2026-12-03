/* Welcome + login, then sign up, first 4 screens (Figma Mobile > Parent 1220:84368):
   Welcome (298:13458, tap) -> Create your account (298:13481, texts from 1245:98965; any sign-up button) -> Who's signing up? -> Create your {role} account
   -> Enter your code -> Your {role} profile. A student goes from Who's signing up? straight into the semantic search (+ New) flow.
   The prototype opens on Welcome. ?app in the URL skips it and opens the study plan.
   Typing never re-renders the screen (that would drop the focus); inputs only enable or disable the buttons.
   Loaded after index.html's main script. */

const SU_CODE_LEN = 6,
  SU_RESEND = 47;
const suFresh = () => ({
  step: 'welcome',
  lEmail: '',
  lPass: '',
  lShow: false,
  role: 'parent',
  email: '',
  code: '',
  left: SU_RESEND,
  first: '',
  last: '',
  pass: '',
  showPass: false,
  kName: '',
  kEmail: '',
  kGrade: '',
  phone: '',
  sms: false,
});
let suTimer = null;
const suSet = (p) => {
  Object.assign(S.su, p);
  render();
};
const suEmailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const suClock = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function suStartClock() {
  clearInterval(suTimer);
  S.su.left = SU_RESEND;
  suTimer = setInterval(() => {
    S.su.left = Math.max(0, S.su.left - 1);
    const el = document.getElementById('su-left');
    if (el) el.innerHTML = suResendText();
    if (!S.su.left) clearInterval(suTimer);
  }, 1000);
}
const suResendText = () =>
  S.su.left
    ? `You can send a new code in ${suClock(S.su.left)}`
    : `Didn’t get it? <button class="su-link" data-a="suResend">Send a new code</button>`;

/* the role word with the hand-drawn underline (Figma title-underline) */
const suRole = () =>
  `<span class="su-ul">${S.su.role}<img src="${A('su-underline.svg')}" alt=""></span>`;
const suShell = (body, after = '') =>
  `${statusBar(true)}<div class="scroll su"><img class="su-logo" src="${A('su-logo.svg')}" alt="Neomind"><div class="su-card">${body}</div>${after}</div>`;
const suSignin = (word) =>
  `<p class="su-foot">Already have an account? <button class="su-link" data-a="suBackLogin">${word}</button></p>`;

function suWho() {
  // Figma 1111:107483: each picture sits in an 88×88 box at its own size
  const opt = (role, img, w, h, label) =>
    `<button class="su-role" data-a="suRole" data-role="${role}"><span class="pic"><img src="${A(img)}" alt="" width="${w}" height="${h}"></span><b>${label}</b></button>`;
  return suShell(`<h1 class="su-h">Who's signing up?</h1>
    <div class="su-roles">${opt('parent', 'su-parent.svg', 87, 76, 'I’m a Parent')}${opt('student', 'su-student.svg', 85, 85, 'I’m a Student')}</div>
    ${suSignin('Sign in')}`);
}

function suCreate() {
  const u = S.su;
  const soc = (img, label) =>
    `<button class="su-soc" data-a="suSocial" aria-label="Sign up with ${label}"><img src="${A(img)}" alt="" width="24" height="24"></button>`;
  return suShell(`<h1 class="su-h">Create your ${suRole()} account</h1>
    <div class="su-socs">
      <button class="su-soc su-google" data-a="suSocial"><img src="${A('su-google-color.svg')}" alt="" width="24" height="24">Sign up with Google</button>
      <div class="su-row3">${soc('su-apple-logo.svg', 'Apple')}${soc('su-microsoft-logo.svg', 'Microsoft')}${soc('su-discord-logo.svg', 'Discord')}</div>
    </div>
    <div class="su-or"><span>Or continue with</span></div>
    <label class="su-field"><span>Email</span><input id="su-email" type="email" inputmode="email" autocomplete="email" placeholder="email@example.com" value="${esc(u.email)}"></label>
    <button class="su-btn" id="su-create" data-a="suCreate" ${suEmailOk(u.email) ? '' : 'disabled'}>Create account</button>
    ${suSignin('Login')}`);
}

function suCode() {
  const u = S.su;
  const slots = Array.from(
    { length: SU_CODE_LEN },
    (_, i) =>
      `<input class="su-otp" data-i="${i}" inputmode="numeric" autocomplete="${i ? 'off' : 'one-time-code'}" maxlength="1" aria-label="Digit ${i + 1} of ${SU_CODE_LEN}" value="${u.code[i] || ''}">`
  ).join('');
  return suShell(
    `<img class="su-mail" src="${A('su-mailbox.png')}" alt="" width="94" height="95">
    <h1 class="su-h">Enter your code</h1>
    <p class="su-sent">We sent to ${esc(u.email || 'example@gmail.com')}. <button class="su-link" data-a="suWrongEmail">Wrong email?</button></p>
    <div class="su-otps" role="group" aria-label="Verification code">${slots}</div>
    <button class="su-btn" id="su-verify" data-a="suVerify" ${u.code.length === SU_CODE_LEN ? '' : 'disabled'}>Verify and continue</button>
    <hr class="su-hr">
    <p class="su-left" id="su-left" aria-live="polite">${suResendText()}</p>`,
    `<div class="su-card su-note"><p>The email may land in <b>Spam</b>. Search for <b>admin@neomindlearning.com</b></p></div>`
  );
}

function suProfile() {
  const u = S.su;
  const chk = (id, on, html) =>
    `<label class="su-chk"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><span class="box" aria-hidden="true">${ic('check', 16, '#fff', 3)}</span><span>${html}</span></label>`;
  return suShell(`<h1 class="su-h">Your ${suRole()} profile</h1>
    <label class="su-field"><span>First name</span><input id="su-first" autocomplete="given-name" placeholder="John" value="${esc(u.first)}"></label>
    <label class="su-field"><span>Last name</span><input id="su-last" autocomplete="family-name" placeholder="Doe" value="${esc(u.last)}"></label>
    <label class="su-field"><span>Password</span><span class="su-pass"><input id="su-pass" type="${u.showPass ? 'text' : 'password'}" autocomplete="new-password" placeholder="password" value="${esc(u.pass)}"><button type="button" data-a="suEye" aria-label="${u.showPass ? 'Hide password' : 'Show password'}">${ic(u.showPass ? 'eye' : 'eyeoff', 20, '#334155', 1.8)}</button></span></label>
    <label class="su-field"><span>Mobile number</span><span class="su-phone"><span class="cc" aria-label="United States, +1"><img src="${A('flag-en.svg')}" alt="" width="20" height="14">${ic('down', 18, '#334155', 2)}</span><input id="su-phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(000) 000 - 0000" value="${esc(u.phone)}"></span></label>
    <div class="su-chks"><p class="su-agree">By continuing, you agree to Neomind’s <a href="#" data-a="soon">Terms of Use</a> and <a href="#" data-a="soon">Privacy Policy</a></p>${chk('su-sms', u.sms, 'I agree to receive service and promotional SMS from Neomind Learning. Msg &amp; data rates may apply.')}</div>
    <button class="su-btn" id="su-continue" data-a="suDone">Continue</button>`);
}

/* Welcome and login share the teal background with its three glows; the login sheet slides up as the heading moves to the top */
const suGlow = () =>
  `<img class="wl-g g1" src="${A('wl-glow1.svg')}" alt=""><img class="wl-g g2" src="${A('wl-glow2.svg')}" alt=""><img class="wl-g g3" src="${A('wl-glow3.svg')}" alt="">`;
const suBrand = () =>
  `<div class="wl-head"><p>Welcome to</p><img class="wl-name" src="${A('wl-neomind.svg')}" alt="neomind" width="212" height="38"><span class="wl-cap"><img src="${A('wl-cap.svg')}" alt=""></span></div>`;
function suWelcome() {
  return `<button class="wl" data-a="suToLogin" aria-label="Welcome to Neomind. Tap to continue">${suGlow()}${statusBar()}${suBrand()}</button>`;
}
function suLogin() {
  const u = S.su;
  const soc = (img, label) =>
    `<button class="su-soc" data-a="suStart" aria-label="Sign up with ${label}"><img src="${A(img)}" alt="" width="24" height="24"></button>`;
  return `<div class="wl login">${suGlow()}${statusBar()}${suBrand()}<div class="wl-sheet">
    <h1 class="su-h">Create your account</h1>
    <div class="su-socs">
      <button class="su-soc su-google" data-a="suStart"><img src="${A('su-google-color.svg')}" alt="" width="24" height="24">Sign up with Google</button>
      <div class="su-row3">${soc('su-apple-logo.svg', 'Apple')}${soc('su-microsoft-logo.svg', 'Microsoft')}${soc('su-discord-logo.svg', 'Discord')}</div>
    </div>
    <div class="su-or"><span>Or continue with</span></div>
    <label class="su-field"><span>Email</span><input id="su-lemail" type="email" inputmode="email" autocomplete="email" placeholder="email@example.com" value="${esc(u.lEmail)}"></label>
    <label class="su-field"><span>Password</span><span class="su-pass"><input id="su-lpass" type="${u.lShow ? 'text' : 'password'}" autocomplete="current-password" placeholder="password" value="${esc(u.lPass)}"><button type="button" data-a="suLEye" aria-label="${u.lShow ? 'Hide password' : 'Show password'}">${ic(u.lShow ? 'eye' : 'eyeoff', 16, '#0A0A0A', 1.8)}</button></span></label>
    <button class="su-btn" id="su-login" data-a="suStart">Create account</button>
    <p class="su-foot">Already have an account? <button class="su-link" data-a="suLoginApp">Login</button></p>
  </div></div>`;
}

/* ---------- parent: invite your child (Figma Mobile 109:11762, 198:3512, 198:8636) ---------- */
const SU_INVITE_LINK = 'https://neomindlearning.com/invite/7Q4K2';
const SU_GRADES = ['6th', '7th', '8th', '9th', '10th', '11th', '12th', 'Not sure'];
function suSetup() {
  return `${statusBar(true)}<div class="scroll su"><img class="su-logo" src="${A('su-logo.svg')}" alt="Neomind">
    <div class="su-pcard"><img src="${A('pa-invite.png')}" alt="" width="113" height="82"><h2>Invite your child</h2><p>We'll email them a link to set up their account</p><button class="su-btn" data-a="suSend">Send invite ${ic('right', 20, '#fff', 2)}</button></div>
    <div class="su-or su-or-i"><span>Want to see what they'll experience?</span></div>
    <div class="su-pcard"><img src="${A('pa-try.png')}" alt="" width="127" height="114"><h2>Try a live lesson yourself</h2>${
      S.su.trialUsed
        ? `<p>You’ve used your free live lesson</p><button class="su-btn" disabled>${ic('check', 20, 'currentColor', 2)}Done</button>`
        : `<p>Jump into a grade topic with zero setup</p><button class="su-btn" data-a="suTryLive">Start ${ic('right', 20, '#fff', 2)}</button>`
    }</div>
  </div>`;
}
function suInviteForm() {
  const u = S.su;
  const grades = SU_GRADES.map(
    (g) =>
      `<button class="su-grade" role="radio" aria-checked="${u.kGrade === g}" data-a="suGrade" data-g="${g}">${g}</button>`
  ).join('');
  return suShell(`<div class="su-ih"><h1 class="su-h">${ic('cap', 24, '#0F172A', 1.8)}Add student</h1><button aria-label="Close" data-a="suInviteClose">${ic('x', 24, '#0F172A', 1.8)}</button></div>
    <label class="su-field"><span>First name</span><input id="su-kname" autocomplete="off" placeholder="John" value="${esc(u.kName)}"></label>
    <label class="su-field"><span>Student email</span><input id="su-kemail" type="email" inputmode="email" autocomplete="off" placeholder="email@example.com" value="${esc(u.kEmail)}"></label>
    <div class="su-field" role="radiogroup" aria-label="Select grade"><span>Select grade:</span><div class="su-grades">${grades}</div></div>
    <p class="su-agree">By continuing, you agree to Neomind’s <a href="#" data-a="soon">Terms of Use</a> and <a href="#" data-a="soon">Privacy Policy</a></p>
    <button class="su-btn" id="su-send" data-a="suSend">Send invite ${ic('right', 20, 'currentColor', 2)}</button>`);
}
function suSent() {
  const u = S.su;
  return `${statusBar(true)}<div class="scroll su"><img class="su-logo" src="${A('su-logo.svg')}" alt="Neomind">
    <div class="su-pcard su-sentc"><img src="${A('pa-sent.png')}" alt="" width="165" height="120">
      <div class="who"><h2>Invite sent to ${esc(u.kEmail || 'child@example.com')}</h2><button class="su-link" data-a="suInvite">Wrong email?</button></div>
      <p>Waiting for them to set up their account</p>
      <div class="su-linkf"><span>${ic('link', 16, '#0A0A0A', 2)}<span>${SU_INVITE_LINK}</span></span><button data-a="suCopy">${ic('copy', 22, '#0A0A0A', 1.8)}Copy</button></div>
      <button class="su-btn" data-a="suPlatform">Go to platform ${ic('right', 20, '#fff', 2)}</button>
    </div></div>`;
}

/* A parent gets one live lesson: they pick a grade and a subject first (Figma Free-for-all 168:5085) */
const PK_GRADES = ['6th', '7th', '8th', '9th', '10th', '11th', '12th'];
const PK_SUBJ = [
  ['ratios-and-proportions', 'Ratios and Proportions'],
  ['number-system', 'The Number System'],
  ['expressions-and-equations', 'Expressions and Equations'],
  ['geometry', 'Geometry'],
  ['statistics-and-probability', 'Statistics and Probability'],
];
function suPick() {
  const u = S.su;
  const grades = PK_GRADES.map(
    (g) =>
      `<button class="su-grade" role="radio" aria-checked="${u.pkGrade === g}" data-a="suPkGrade" data-g="${g}">${g}</button>`
  ).join('');
  const subj = PK_SUBJ.map(
    ([id, name]) =>
      `<button class="pk-subj" role="radio" aria-checked="${u.pkSubj === id}" data-a="suPkSubj" data-id="${id}"><img src="${A('subj-' + id + '.svg')}" alt="" width="64" height="64"><span>${name}</span></button>`
  ).join('');
  return suShell(`<div class="su-ih pk-h"><h1 class="su-h">Topics for live lesson</h1><button aria-label="Close" data-a="suPkClose">${ic('x', 24, '#0F172A', 1.8)}</button></div>
    <div class="su-field" role="radiogroup" aria-label="Select grade"><span class="pk-l">Select grade:</span><div class="su-grades">${grades}</div></div>
    <div class="su-field" role="radiogroup" aria-label="Select subject"><span class="pk-l">Select subject:</span><div class="pk-subjs">${subj}</div></div>
    <div class="pk-btns"><button class="su-btn sec" data-a="suPkClose">Cancel</button><button class="su-btn" data-a="suPkStart">Start ${ic('right', 20, '#fff', 2)}</button></div>`);
}

function signupScreen() {
  const st = S.su.step;
  if (st === 'pick') return suPick();
  if (st === 'setup') return suSetup();
  if (st === 'invite') return suInviteForm();
  if (st === 'sent') return suSent();
  return st === 'welcome'
    ? suWelcome()
    : st === 'login'
      ? suLogin()
      : st === 'create'
        ? suCreate()
        : st === 'code'
          ? suCode()
          : st === 'profile'
            ? suProfile()
            : suWho();
}

/* (000) 000 - 0000 as you type */
const suPhoneFmt = (v) => {
  const d = v.replace(/\D/g, '').slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)} - ${d.slice(6)}`;
};

app.addEventListener('input', (e) => {
  if (S.scr !== 'signup') return;
  const t = e.target,
    u = S.su;
  if (t.id === 'su-kname' || t.id === 'su-kemail') {
    u[t.id === 'su-kname' ? 'kName' : 'kEmail'] = t.value;
  } else if (t.id === 'su-lemail' || t.id === 'su-lpass') {
    u[t.id === 'su-lemail' ? 'lEmail' : 'lPass'] = t.value;
  } else if (t.id === 'su-email') {
    u.email = t.value;
    document.getElementById('su-create').disabled = !suEmailOk(u.email);
  } else if (t.classList.contains('su-otp')) {
    const all = [...app.querySelectorAll('.su-otp')],
      i = +t.dataset.i,
      digits = t.value.replace(/\D/g, '');
    if (digits.length > 1) {
      // pasted or autofilled code: spread it over the slots
      digits
        .slice(0, SU_CODE_LEN - i)
        .split('')
        .forEach((d, k) => (all[i + k].value = d));
      all[Math.min(SU_CODE_LEN - 1, i + digits.length)].focus();
    } else {
      t.value = digits;
      if (digits && i < SU_CODE_LEN - 1) all[i + 1].focus();
    }
    u.code = all.map((x) => x.value).join('');
    document.getElementById('su-verify').disabled = u.code.length !== SU_CODE_LEN;
  } else if (['su-first', 'su-last', 'su-pass', 'su-phone'].includes(t.id)) {
    if (t.id === 'su-phone') t.value = suPhoneFmt(t.value);
    u[t.id.slice(3)] = t.value;
  }
});
app.addEventListener('change', (e) => {
  if (S.scr !== 'signup') return;
  const t = e.target;
  if (t.id === 'su-sms') {
    S.su[t.id.slice(3)] = t.checked;
  }
});
app.addEventListener('keydown', (e) => {
  if (S.scr !== 'signup') return;
  const t = e.target;
  if (t.classList.contains('su-otp') && e.key === 'Backspace' && !t.value && +t.dataset.i > 0) {
    const prev = app.querySelector(`.su-otp[data-i="${+t.dataset.i - 1}"]`);
    prev.value = '';
    prev.focus();
    S.su.code = [...app.querySelectorAll('.su-otp')].map((x) => x.value).join('');
    document.getElementById('su-verify').disabled = true;
    e.preventDefault();
  }
  if (e.key === 'Enter' && t.tagName === 'INPUT') {
    const go = app.querySelector('.su-btn:not([disabled])');
    if (go) go.click();
  }
});

const suFocus = (sel) => setTimeout(() => app.querySelector(sel)?.focus(), 0);
Object.assign(ACT, {
  signup: () => {
    clearInterval(suTimer);
    stopRec();
    S.su = suFresh();
    set({ scr: 'signup', pop: null, sheet: false });
  },
  suRole: (el) => {
    // a student goes straight into the semantic search flow (pick a topic first, account later)
    if (el.dataset.role === 'student') {
      S.su.role = 'student';
      S.su.fromStudent = true;
      ACT.newCourse();
      return;
    }
    suSet({ role: el.dataset.role, step: 'create' });
    suFocus('#su-email');
  },
  suSocial: () => suSet({ step: 'profile' }), // a social account already proves the email
  suCreate: () => {
    if (!suEmailOk(S.su.email)) return;
    suSet({ step: 'code', code: '' });
    suStartClock();
    suFocus('.su-otp');
  },
  suWrongEmail: () => {
    clearInterval(suTimer);
    suSet({ step: 'create' });
    suFocus('#su-email');
  },
  suResend: () => {
    suStartClock();
    suSet({ code: '' });
    toast('We sent you a new code');
    suFocus('.su-otp');
  },
  suVerify: () => {
    if (S.su.code.length !== SU_CODE_LEN) return;
    clearInterval(suTimer);
    suSet({ step: 'profile' });
    suFocus('#su-first');
  },
  suEye: () => {
    suSet({ showPass: !S.su.showPass });
    suFocus('#su-pass');
  },
  suDone: () => {
    // a parent carries on to invite their child (Figma Mobile 109:11762); a student goes to the study plan
    if (S.su.role === 'parent') {
      S.role = 'parent';
      S.parentName = S.su.first.trim() || 'Marcus';
      suSet({ step: 'setup' });
      return;
    }
    toast(
      S.su.first.trim()
        ? `Welcome, ${S.su.first.trim()}! Your account is ready`
        : 'Welcome! Your account is ready'
    );
    set({ scr: 'plan', pop: null });
  },
  suInvite: () => {
    suSet({ step: 'invite' });
    suFocus('#su-kname');
  },
  suInviteClose: () => {
    if (S.su.fromMembers) {
      S.su.fromMembers = false;
      set({ scr: 'members' });
    } else suSet({ step: 'setup' });
  },
  suGrade: (el) => {
    S.su.kGrade = el.dataset.g;
    app
      .querySelectorAll('.su-grade')
      .forEach((b) => b.setAttribute('aria-checked', String(b === el)));
  },
  // prototype: nothing on the form is required
  suSend: () => suSet({ step: 'sent' }),
  suCopy: () => {
    try {
      navigator.clipboard.writeText(SU_INVITE_LINK);
    } catch (_) {
      /* no clipboard in this browser */
    }
    toast('Link copied');
  },
  suPlatform: () => {
    const back = S.su.fromMembers;
    S.su.fromMembers = false;
    set({ scr: back ? 'members' : 'phome', pop: null });
  },
  suTryLive: () => {
    if (S.su.trialUsed) return;
    S.su.trialFrom = 'setup';
    suSet({
      step: 'pick',
      pkGrade: S.su.pkGrade || '8th',
      pkSubj: S.su.pkSubj || 'ratios-and-proportions',
    });
  },
  suPkGrade: (el) => suSet({ pkGrade: el.dataset.g }),
  suPkSubj: (el) => suSet({ pkSubj: el.dataset.id }),
  // the picker goes back to wherever it was opened from (sign up's setup page or the parent home)
  suPkClose: () => {
    if (S.su.trialFrom === 'home') {
      S.su.trialFrom = null;
      set({ scr: 'phome' });
    } else suSet({ step: 'setup' });
  },
  suPkStart: () => {
    S.role = 'parent';
    S.parentTrial = true;
    ACT.startLive();
  },
  // the free lesson is over (or left): back to the setup page, with that card marked as used
  suTrialDone: () => {
    clearInterval(liveTick);
    S.parentTrial = false;
    S.su.trialUsed = true;
    if (S.su.trialFrom === 'home') {
      S.su.trialFrom = null;
      set({ scr: 'phome', pop: null, liveEnded: false });
    } else {
      S.su.step = 'setup';
      set({ scr: 'signup', pop: null, liveEnded: false });
    }
    toast('That was your free live lesson');
  },
  suToLogin: () => {
    suSet({ step: 'login' });
  },
  suBackLogin: () => {
    clearInterval(suTimer);
    suSet({ step: 'login' });
  },
  suStart: () => suSet({ step: 'who' }),
  // "Already have an account? Login" goes straight into the app
  suLoginApp: () => set({ scr: S.role === 'parent' ? 'phome' : 'plan', pop: null }),
  suLEye: () => {
    suSet({ lShow: !S.su.lShow });
    suFocus('#su-lpass');
  },
});

/* Closing the search that a student opened from sign up goes back to Who's signing up?, not to the study plan */
const suNcExit = ACT.ncExit;
ACT.ncExit = () => {
  if (S.su.fromStudent && S.scr === 'new') {
    ncClear();
    S.su.fromStudent = false;
    S.su.step = 'who';
    set({ scr: 'signup' });
  } else suNcExit();
};

S.su = suFresh();
if (!new URLSearchParams(location.search).has('app')) ACT.signup();
