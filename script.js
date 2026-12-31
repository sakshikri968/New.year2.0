// =========================================================
//  ✏️  SIRF YAHAN APNE NAAM, DATE AUR LETTER EDIT KARO
// =========================================================
const CONFIG = {
  partnerName: 'meri bacchi',          // Unka naam (e.g. 'Sakshi')
  yourName: 'Your khadus pat',        // Apna naam (e.g. 'Krishna')
  metDate: '2024-06-03',           // YYYY-MM-DD (03 June 2024)

  // Apni 4 photos 'photos/' folder me inhi naamon se rakho:
  photos: [
    './photos/1.jpg',              // Polaroid 1
    './photos/2.jpg',              // Polaroid 2
    './photos/3.jpg',              // Polaroid 3
    './photos/4.jpg'               // Develop photo + Final Couple Photo
  ],

  captions: [
    'One of my favourites ❤️',
    'This day…',
    'Still makes me smile.'
  ],

  letter: `Happy New Year to the most wonderful and most important person in my life. I am the luckiest person on earth to have you as my everything.

Every moment with you is special because you hold the key to my heart. You are my happiness, my comfort, and my favourite place in this world.

I promise to always care for you, stand by your side, and make you feel loved.

As we step into another beautiful year, I just want to thank you for making my life so much more beautiful with your presence. I wish this New Year brings us countless reasons to smile, endless beautiful memories, and a love that grows stronger with every passing day.

Here's to another year of us, together, happy and in love. Happy New Year, my adorable darling❤️🧿♾️`,

  finalMessage: `Here's to more memories, more laughs, more late-night talks, more everything.`
};
// =========================================================

const $ = id => document.getElementById(id);
const esc = s => String(s || '')
  .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  .replace(/"/g,'&quot;').replace(/'/g,'&#39;');

function imgSlot(src, label){
  return `<div class="pol-img-wrap" style="width:100%;height:100%">
    <img src="${src}" alt="${esc(label)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
    <div class="pol-ph" style="display:none"><span style="font-size:32px">📸</span><span>${esc(label)}</span></div>
  </div>`;
}

function calcDaysSince(iso){
  const [y, m, d] = (iso || '2024-06-03').split('-').map(Number);
  const start = new Date(y, (m || 1) - 1, d || 1).getTime();
  return Math.max(0, Math.floor((Date.now() - start) / 86400000));
}

function fmtDate(iso){
  const [y, m, d] = (iso || '2024-06-03').split('-').map(Number);
  const ms = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${String(d).padStart(2,'0')} ${ms[(m || 1) - 1]} ${y}`;
}

const daysMet = calcDaysSince(CONFIG.metDate);

// Exact video screens — Award screen removed as requested!
const app = $('app');
app.innerHTML = `
  <!-- 1. Opening Envelope -->
  <section class="screen active" id="s1">
    <p class="pov">POV: sending this instead of<br>“Happy New Year” ❤️</p>
    <div class="env-box" id="openEnv" role="button" tabindex="0" aria-label="Open envelope">
      <div class="env-card-slip">for ${esc(CONFIG.partnerName)} ♡</div>
      <div class="env-front"></div>
      <div class="env-flap"></div>
      <div class="env-seal">♡</div>
    </div>
    <h1 class="hero-serif">There’s something<br>for you…</h1>
    <p class="italic-sub">Open it ♡</p>
  </section>

  <!-- 2. Accept the Gift -->
  <section class="screen" id="s2">
    <p class="italic-lead">Before we start…</p>
    <h2 class="hero-serif">I got you a little<br>something. 🎁</h2>
    <p class="italic-sub">Pls accept it?</p>
    <div class="btn-row">
      <button type="button" class="btn-cream" id="acceptBtn">Accept the gift ❤️</button>
      <button type="button" class="btn-outline" id="giftNoBtn">No</button>
    </div>
  </section>

  <!-- 3. Pink Gift Box -->
  <section class="screen" id="s3">
    <div class="gift-stage" id="giftStage" role="button" tabindex="0" aria-label="Tap the gift box">
      <div class="gift-box">
        <div class="gift-ribbon-v"></div>
        <div class="gift-lid">
          <div class="gift-bow"><span class="bow-l"></span><span class="bow-r"></span></div>
        </div>
      </div>
    </div>
    <p class="italic-sub" id="giftTapHint">tap the box</p>
    <div class="gift-reveal" id="giftReveal">
      <p class="italic-lead" style="margin-top:16px">Okay… it’s actually not a gift.</p>
      <h2 class="hero-serif" style="font-size:clamp(24px,6.5vw,32px)">It’s a whole little<br>surprise for you. 🥺</h2>
      <div class="btn-row"><button type="button" class="btn-cream" id="showMeBtn">Show me</button></div>
    </div>
  </section>

  <!-- 4A. Polaroids Page 1 (Cream Background) -->
  <section class="screen" id="s4">
    <h2 class="hero-serif dark">A little piece of us</h2>
    <div class="pol-stack">
      <figure class="pol-card sharp">
        <span class="pol-tape"></span>
        ${imgSlot(CONFIG.photos[0], 'Photo 1')}
        <figcaption class="pol-cap">${esc(CONFIG.captions[0])}</figcaption>
      </figure>
      <figure class="pol-card blur-in" id="pol2">
        <span class="pol-tape"></span>
        ${imgSlot(CONFIG.photos[1], 'Photo 2')}
        <figcaption class="pol-cap">${esc(CONFIG.captions[1])}</figcaption>
      </figure>
    </div>
    <button type="button" class="btn-maroon" id="turnPolBtn">Turn the page →</button>
  </section>

  <!-- 4B. Polaroids Page 2 (Cream Background) -->
  <section class="screen" id="s5">
    <h2 class="hero-serif dark">A little piece of us</h2>
    <div class="pol-stack">
      <figure class="pol-card sharp">
        <span class="pol-tape"></span>
        ${imgSlot(CONFIG.photos[2], 'Photo 3')}
        <figcaption class="pol-cap">${esc(CONFIG.captions[2])}</figcaption>
      </figure>
    </div>
    <button type="button" class="btn-maroon" id="toLetterEnvBtn">Next surprise →</button>
  </section>

  <!-- 5A. Letter Envelope -->
  <section class="screen" id="s6">
    <h2 class="hero-serif">I wrote something<br>for you…</h2>
    <div class="mini-env" id="miniEnv" role="button" tabindex="0">to ${esc(CONFIG.partnerName)} 💌</div>
    <button type="button" class="btn-cream" id="readLetterBtn">Read it ❤️</button>
  </section>

  <!-- 5B. Lined Notebook Love Letter -->
  <section class="screen" id="s7">
    <article class="notebook">
      <div class="notebook-text">${esc(CONFIG.letter)}</div>
      <div class="notebook-sign">— ${esc(CONFIG.yourName)}</div>
    </article>
    <p class="met-badge">Together since ${esc(fmtDate(CONFIG.metDate))} · ${daysMet.toLocaleString()} days &amp; counting ♡</p>
    <div class="btn-row" style="margin-top:16px">
      <button type="button" class="btn-cream" id="toDevelopBtn">There’s more →</button>
    </div>
  </section>

  <!-- 6. Wait... One More Thing (Tap to Develop Photo) -->
  <section class="screen" id="s8">
    <p class="italic-lead">Wait…</p>
    <h2 class="hero-serif">There’s one more<br>thing.</h2>
    <div class="dev-polaroid" id="devCard" role="button" tabindex="0">
      <div class="dev-frame">
        ${imgSlot(CONFIG.photos[3], 'Us ♡')}
        <span class="dev-hint-overlay">tap to develop 📷</span>
      </div>
      <p class="dev-cap" id="devCap"></p>
    </div>
    <div class="after-dev" id="afterDev">
      <p class="italic-sub" style="margin:6px 0 4px">Another year, same us.</p>
      <div class="year-big">2027</div>
      <p class="italic-lead" style="margin:4px 0 18px">Let’s make it ours. ❤️</p>
      <button type="button" class="btn-cream" id="toAskBtn">One last page</button>
    </div>
  </section>

  <!-- 7. Final Question -->
  <section class="screen" id="s9">
    <p class="italic-lead">One last question…</p>
    <h2 class="hero-serif">Will you be my<br>favourite part of<br>2027?</h2>
    <div class="btn-row">
      <button type="button" class="btn-cream" id="yesBtn1">YES ❤️</button>
      <button type="button" class="btn-cream" id="yesBtn2">Of course 😊</button>
    </div>
    <div style="margin-top:14px">
      <button type="button" class="btn-outline" id="askNoBtn">No</button>
    </div>
  </section>

  <!-- 8. Grand Finale -->
  <section class="screen" id="s10">
    <div class="final-photo">
      ${imgSlot(CONFIG.photos[3], 'Us Forever')}
    </div>
    <h2 class="hero-serif">Happy New Year,<br>my love. ❤️</h2>
    <p class="final-msg">${esc(CONFIG.finalMessage)}</p>
    <p class="final-next">2027 — Our next chapter.</p>
    <p class="final-msg" style="margin-top:4px">Here’s to another year of us, together, happy and in love. Always &amp; Forever.</p>
    <p class="final-foot">Made with love ♡</p>
    <button type="button" class="btn-cream" id="replayBtn">Open it again</button>
  </section>
`;

function go(id, creamBg = false){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
  document.body.classList.toggle('cream-bg', creamBg);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Music controls (gracefully hides if audio/music.mp3 is missing)
const bgAudio = $('bgAudio');
const musicBtn = $('musicBtn');
let musicOk = true;
bgAudio.addEventListener('error', () => { musicOk = false; musicBtn.style.display = 'none'; });
function playMusic(){
  if (!musicOk) return;
  bgAudio.play().then(() => musicBtn.classList.add('playing')).catch(() => {});
}
musicBtn.addEventListener('click', () => {
  if (!musicOk) return;
  if (bgAudio.paused) playMusic();
  else { bgAudio.pause(); musicBtn.classList.remove('playing'); }
});

// Cute "No?!" Reaction Modal
const noModal = $('noModal');
const noSeq = [
  ['NO?! 😿', 'Really?...'],
  ['Really?... 🥺', 'You sure about that?'],
  ['Try again ❤️', 'Wrong button! Press the sweet one 😉']
];
let noIdx = 0;
function showNoModal(){
  const [t, s] = noSeq[noIdx % noSeq.length];
  noIdx++;
  $('noTitle').textContent = t;
  $('noSub').textContent = s;
  noModal.classList.add('show');
  noModal.setAttribute('aria-hidden', 'false');
}
$('noRetry').addEventListener('click', () => {
  noModal.classList.remove('show');
  noModal.setAttribute('aria-hidden', 'true');
});

// Screen 1 -> 2 (Opening envelope)
const openEnv = $('openEnv');
let envOpened = false;
const triggerEnv = () => {
  if (envOpened) return;
  envOpened = true;
  openEnv.classList.add('open');
  playMusic();
  burst(window.innerWidth / 2, window.innerHeight * 0.42, 34);
  setTimeout(() => go('s2'), 1250);
};
openEnv.addEventListener('click', triggerEnv);
openEnv.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerEnv(); } });

// Screen 2 -> 3
$('acceptBtn').addEventListener('click', () => go('s3'));
$('giftNoBtn').addEventListener('click', showNoModal);

// Screen 3 (Gift box pop open)
const giftStage = $('giftStage');
let giftOpened = false;
const openGift = () => {
  if (giftOpened) return;
  giftOpened = true;
  giftStage.classList.add('open');
  $('giftTapHint').style.opacity = '0';
  burst(window.innerWidth / 2, window.innerHeight * 0.42, 48);
  setTimeout(() => $('giftReveal').classList.add('show'), 450);
};
giftStage.addEventListener('click', openGift);
giftStage.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGift(); } });
$('showMeBtn').addEventListener('click', () => {
  go('s4', true);
  setTimeout(() => { $('pol2').classList.remove('blur-in'); $('pol2').classList.add('sharp'); }, 650);
});

// Screen 4A -> 4B -> 5A -> 5B
$('turnPolBtn').addEventListener('click', () => go('s5', true));
$('toLetterEnvBtn').addEventListener('click', () => go('s6', false));
$('miniEnv').addEventListener('click', () => go('s7', false));
$('readLetterBtn').addEventListener('click', () => go('s7', false));
$('toDevelopBtn').addEventListener('click', () => go('s8', false));

// Screen 6 (Tap to Develop Photo)
const devCard = $('devCard');
let developed = false;
const doDevelop = () => {
  if (developed) return;
  developed = true;
  devCard.classList.add('developed');
  $('devCap').textContent = 'us ♡';
  burst(window.innerWidth / 2, window.innerHeight * 0.44, 42);
  setTimeout(() => $('afterDev').classList.add('show'), 1450);
};
devCard.addEventListener('click', doDevelop);
devCard.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doDevelop(); } });
$('toAskBtn').addEventListener('click', () => go('s9', false));

// Screen 7 -> 8
const goFinale = () => {
  go('s10', false);
  setTimeout(() => burst(window.innerWidth * 0.3, window.innerHeight * 0.3, 55), 250);
  setTimeout(() => burst(window.innerWidth * 0.7, window.innerHeight * 0.28, 55), 550);
};
$('yesBtn1').addEventListener('click', goFinale);
$('yesBtn2').addEventListener('click', goFinale);
$('askNoBtn').addEventListener('click', showNoModal);

// Replay
$('replayBtn').addEventListener('click', () => {
  envOpened = false; openEnv.classList.remove('open');
  giftOpened = false; giftStage.classList.remove('open'); $('giftTapHint').style.opacity = '1'; $('giftReveal').classList.remove('show');
  $('pol2').classList.add('blur-in'); $('pol2').classList.remove('sharp');
  developed = false; devCard.classList.remove('developed'); $('devCap').textContent = ''; $('afterDev').classList.remove('show');
  noIdx = 0;
  go('s1', false);
});

// Subtle Ambient Dust + Confetti
const canvas = $('fxCanvas'), ctx = canvas.getContext('2d');
let cw = 0, ch = 0;
const resize = () => { cw = canvas.width = window.innerWidth; ch = canvas.height = window.innerHeight; };
resize();
window.addEventListener('resize', resize);

const dust = Array.from({ length: 28 }, () => ({
  x: Math.random() * 1200, y: Math.random() * 900,
  r: 1 + Math.random() * 2, vy: -(0.16 + Math.random() * 0.36), a: 0.12 + Math.random() * 0.24
}));
const sparks = [];
function burst(x, y, n){
  const cols = ['#f6edd8','#e8c47a','#ff94b0','#ff5c86','#fff6d6'];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = 2.2 + Math.random() * 5.2;
    sparks.push({ x, y, vx: Math.cos(a)*s, vy: Math.sin(a)*s - 2.4, sz: 4+Math.random()*4, r: Math.random()*Math.PI, vr: (Math.random()-.5)*.22, c: cols[i%cols.length], life: 1 });
  }
}
(function tick(){
  ctx.clearRect(0, 0, cw, ch);
  for (const p of dust) {
    p.y += p.vy;
    if (p.y < -10) { p.y = ch + 10; p.x = Math.random() * cw; }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(232,196,122,${p.a})`; ctx.fill();
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const k = sparks[i];
    k.x += k.vx; k.y += k.vy; k.vy += 0.13; k.r += k.vr; k.life -= 0.014;
    if (k.life <= 0 || k.y > ch + 20) { sparks.splice(i, 1); continue; }
    ctx.save(); ctx.translate(k.x, k.y); ctx.rotate(k.r); ctx.globalAlpha = k.life;
    ctx.fillStyle = k.c; ctx.fillRect(-k.sz/2, -k.sz/2, k.sz, k.sz*.65); ctx.restore();
  }
  requestAnimationFrame(tick);
})();
