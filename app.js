'use strict';
/* Pauldome Hospital: fictional data only. No backend; bookings live in localStorage. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } };
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/* ---------- Data ---------- */
const DEPTS = [
  { k: 'cardio', n: 'Cardiology', d: 'Heart and blood pressure', i: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z' },
  { k: 'derm', n: 'Dermatology', d: 'Skin, hair and nails', i: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z' },
  { k: 'ortho', n: 'Bones & Joints', d: 'Orthopaedics and sports injury', i: 'M6 6l12 12M4.5 7.5a2.1 2.1 0 1 1 3-3L9 6l-3 3zM19.5 16.5a2.1 2.1 0 1 1-3 3L15 18l3-3z' },
  { k: 'peds', n: 'Paediatrics', d: 'Care for children', i: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 10h.01M15 10h.01M8.5 14.5q3.5 3 7 0' },
  { k: 'women', n: 'Women’s Health', d: 'Maternity and gynaecology', i: 'M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 13v8M9 17h6' },
  { k: 'neuro', n: 'Neurology', d: 'Brain, nerves and migraines', i: 'M9 4a4 4 0 0 0-4 4v1a3 3 0 0 0 0 6v1a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4v-1a3 3 0 0 0 0-6V8a4 4 0 0 0-4-4zM12 4v16' },
  { k: 'eye', n: 'Ophthalmology', d: 'Eye tests and surgery', i: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
  { k: 'gen', n: 'General Medicine', d: 'Check-ups and everyday care', i: 'M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z' }];
const DOCS = [
  { id: 1, n: 'Dr. Amara Okafor', dk: 'cardio', y: 18, l: 'English, Igbo', m: 45, days: [1, 2, 4], bio: 'Leads the heart clinic, with a special interest in blood pressure, palpitations and cholesterol.', edu: 'MBBS, MD Cardiology', av: { skin: '#7a4a32', hair: '#1b1b1b', style: 1, bg: ['#7DA4F2', '#2D4A9C'] } },
  { id: 2, n: 'Dr. Tunde Bakare', dk: 'ortho', y: 14, l: 'English, Yoruba', m: 30, days: [1, 3, 5], bio: 'Treats fractures, joint pain and sports injuries, and runs the physiotherapy referral programme.', edu: 'MBBS, FMCS Orthopaedics', av: { skin: '#5b3a29', hair: '#111', style: 0, bg: ['#A9C3F5', '#6F9BF2'] } },
  { id: 3, n: 'Dr. Ngozi Eze', dk: 'women', y: 12, l: 'English, Igbo', m: 40, days: [2, 3, 6], bio: 'Looks after antenatal care, family planning and women’s health checks.', edu: 'MBBS, FWACS Obstetrics', av: { skin: '#8a5a3c', hair: '#161616', style: 2, bg: ['#CCDBFB', '#6495ED'] } },
  { id: 4, n: 'Dr. Ibrahim Danjuma', dk: 'gen', y: 20, l: 'English, Hausa', m: 30, days: [1, 2, 3, 4, 5], bio: 'Your first stop for check-ups, long-term conditions and referrals to any department.', edu: 'MBBS, MWACP Family Medicine', av: { skin: '#6a4230', hair: '#cfcfcf', style: 3, bg: ['#7DA4F2', '#22397F'] } },
  { id: 5, n: 'Dr. Folake Adeyemi', dk: 'peds', y: 11, l: 'English, Yoruba', m: 30, days: [1, 3, 4], bio: 'Child health, vaccinations and growth checks, in a calm and playful clinic.', edu: 'MBBS, FMCPaed', av: { skin: '#7a4a32', hair: '#1b1b1b', style: 2, bg: ['#C3D5FA', '#6F9BF2'] } },
  { id: 6, n: 'Dr. Chidi Nwosu', dk: 'neuro', y: 16, l: 'English, Igbo', m: 45, days: [2, 4, 5], bio: 'Diagnoses and treats migraines, epilepsy, stroke recovery and nerve conditions.', edu: 'MBBS, MD Neurology', av: { skin: '#5b3a29', hair: '#111', style: 0, bg: ['#86A9F0', '#2D4A9C'] } },
  { id: 7, n: 'Dr. Hauwa Bello', dk: 'derm', y: 9, l: 'English, Hausa', m: 30, days: [1, 4, 6], bio: 'Treats acne, eczema and skin allergies, and checks moles and skin changes.', edu: 'MBBS, MWACP Dermatology', av: { skin: '#9a6a48', hair: '#1b1b1b', style: 1, bg: ['#DCE6FB', '#7DA4F2'] } },
  { id: 8, n: 'Dr. Emeka Obi', dk: 'eye', y: 13, l: 'English, Igbo', m: 30, days: [2, 3, 5], bio: 'Eye tests, glasses, cataract assessment and treatment of eye infections.', edu: 'MBBS, FWACS Ophthalmology', av: { skin: '#6a4230', hair: '#161616', style: 0, bg: ['#93B1F2', '#6495ED'] } },
  { id: 9, n: 'Dr. Sarah Mensah', dk: 'cardio', y: 10, l: 'English, Twi', m: 45, days: [3, 5, 6], bio: 'Heart rhythm checks, ECG and echo reviews, and cardiac rehabilitation plans.', edu: 'MBBS, MRCP Cardiology', av: { skin: '#7a4a32', hair: '#1b1b1b', style: 2, bg: ['#7DA4F2', '#6F9BF2'] } },
  { id: 10, n: 'Dr. Yusuf Aliyu', dk: 'gen', y: 7, l: 'English, Hausa', m: 30, days: [1, 3, 6], bio: 'Everyday illness, travel health advice and general screening.', edu: 'MBBS, MWACP', av: { skin: '#8a5a3c', hair: '#111', style: 3, bg: ['#B4CBF8', '#2D4A9C'] } }];
const SVCS = [['Emergency and trauma', 'A 24-hour team for urgent and life-threatening conditions.'], ['Diagnostic imaging', 'X-ray, ultrasound and CT on the same floor as the clinics.'], ['Laboratory', 'Blood tests drawn on site, with most results the next working day.'], ['Pharmacy', 'Prescriptions filled before you leave the building.'], ['Maternity', 'Antenatal care, delivery suites and postnatal follow-up.'], ['Vaccination', 'Childhood schedules, travel and seasonal vaccines.'], ['Day surgery', 'Minor procedures with same-day discharge.'], ['Physiotherapy', 'Rehabilitation plans after injury or surgery.']];
const STEPS = [['Book a time', 'Online or by phone. We confirm within one working day and check your cover.', '2 minutes'], ['See your specialist', 'A proper conversation, an examination and time for your questions.', '30 to 45 minutes'], ['Have the tests', 'Most scans and blood draws happen on the same floor.', 'Same morning'], ['Leave with a plan', 'A written summary, next steps and a named person to call.', 'Before you go']];
const HOURS = [['Monday to Friday', '8:00 am to 6:00 pm'], ['Saturday', '9:00 am to 2:00 pm'], ['Sunday', 'Outpatient closed'], ['Emergency department', '24 hours, every day']];
const FAQS = [['How do I book an appointment?', 'Use the appointment form on this page: choose a department, a doctor, a date and a time. You will see a confirmation straight away. In this demo, no real booking is made.'], ['Do I need a referral?', 'No. New patients are welcome and no referral is needed for any of our departments.'], ['What should I bring to my visit?', 'Photo ID, a list of your medicines, and any previous test results or scans.'], ['Do you accept health insurance?', 'Yes. Bring your insurance card and we will check your cover when we confirm your appointment.'], ['When will I get my test results?', 'Most blood tests are ready the next working day. Your doctor will explain them and add them to your record.'], ['Can I cancel or reschedule?', 'Yes. Cancel from the Your appointments list on this page, or call us at least 24 hours before your visit.']];

/* ---------- Helpers ---------- */
const dn = k => DEPTS.find(d => d.k === k).n;
const toIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const fmt = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
const longDate = iso => parse(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
function toast(m) { $('#toastB').textContent = m; bootstrap.Toast.getOrCreateInstance($('#toast'), { delay: 2600 }).show(); }
/* Built-in Pexels photos (free licence), so no API key is needed. Illustrative only. */
const px = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const shot = (id, by, a) => ({ m: px(id, 500), p: px(id, 900), l: px(id, 1200), o: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`, by, a });
const F_IDS = [[19963164, 'Tessy Agbonome'], [19963166, 'Tessy Agbonome'], [18788957, 'Carmel Nsenga'], [19596247, 'Martins John'], [19963168, 'Tessy Agbonome']];
const M_IDS = [4989148, 4989173, 4989135, 4989142, 4989166];
let fn = 0, mn = 0;
DOCS.forEach(d => { d.photo = [1, 3, 5, 7, 9].includes(d.id) ? shot(...F_IDS[fn++ % 5], 'Stock portrait of a doctor') : shot(M_IDS[mn++ % 5], 'Ivan S', 'Stock portrait of a doctor'); });
function av(d, big) {
  const ph = d.photo ? `<img src="${big ? d.photo.p : d.photo.m}" alt="${esc(d.photo.a || 'Stock portrait of a doctor')} (photo: ${esc(d.photo.by)} on Pexels)" loading="lazy" onload="this.classList.add('ld')" onerror="this.remove()">` : '';
  return `<span class="av">${ph}</span>`;
}
let hk = 'cardio';
function hero(k) {
  const d = DOCS.find(x => x.dk === k);
  $('#heroAv').innerHTML = av(d, true); hk = k; $('#heroAv .av').classList.add('sw');
  $('#heroCard').innerHTML = `<div class="r">${av(d)}<div><b>${esc(d.n)}</b><small>${dn(d.dk)}, ${d.y} years</small></div></div><div class="kv"><span>First visit<br><b>${d.m} minutes</b></span><span>Languages<br><b>${esc(d.l)}</b></span></div><button class="btn btn-red mag" data-book="${d.id}">Book with ${esc(d.n.split(' ')[1])} ${esc(d.n.split(' ')[2])}</button>`;
  $$('#heroChips button').forEach(b => b.classList.toggle('on', b.dataset.hero === k));
}
$('#heroChips').innerHTML = DEPTS.map(d => `<button data-hero="${d.k}">${d.n}</button>`).join('');
const renderStack = () => { $('#stack').innerHTML = DOCS.slice(0, 4).map(d => av(d)).join(''); };
renderStack();
function lagos() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { wd: DAY.indexOf(p.weekday), min: (+p.hour % 24) * 60 + +p.minute };
}
function openStatus() {
  const t = lagos(); let open = false, until = '';
  if (t.wd >= 1 && t.wd <= 5) { open = t.min >= 480 && t.min < 1080; until = '6 pm'; } else if (t.wd === 6) { open = t.min >= 540 && t.min < 840; until = '2 pm'; }
  const el = $('#openNow'); el.classList.toggle('closed', !open);
  el.textContent = open ? `Outpatient open until ${until} · Emergency 24/7` : 'Outpatient closed · Emergency open 24/7';
  const row = t.wd >= 1 && t.wd <= 5 ? 0 : t.wd === 6 ? 1 : 2;
  $('#hrs').innerHTML = HOURS.map((h, i) => `<tr class="${i === row ? 'today' : ''}"><td>${h[0]}${i === row ? ' (today)' : ''}</td><td>${h[1]}</td></tr>`).join('');
}

/* ---------- Static sections ---------- */
$('#deptGrid').innerHTML = DEPTS.map(d => `<div class="col"><button class="dept" data-dept="${d.k}"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d.i}"/></svg></span><b>${d.n}</b><span>${d.d}</span></button></div>`).join('');
$('#svcGrid').innerHTML = SVCS.map((s, i) => `<div class="col"><div class="svc"><i>0${i + 1}</i><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join('');
$('#stp').innerHTML = STEPS.map((s, i) => `<li><b>${i + 1}</b><h3>${s[0]}</h3><p>${s[1]}</p><small>${s[2]}</small></li>`).join('');
$('#acc').innerHTML = FAQS.map((f, i) => `<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button ${i ? 'collapsed' : ''}" data-bs-toggle="collapse" data-bs-target="#f${i}" aria-expanded="${i ? 'false' : 'true'}" aria-controls="f${i}">${f[0]}</button></h3><div id="f${i}" class="accordion-collapse collapse ${i ? '' : 'show'}" data-bs-parent="#acc"><div class="accordion-body">${f[1]}</div></div></div>`).join('');

/* ---------- Doctor filtering ---------- */
const F = { dept: '', q: '' };
function renderDocs() {
  const q = F.q.toLowerCase();
  const l = DOCS.filter(d => (!F.dept || d.dk === F.dept) && (!q || (d.n + ' ' + d.l + ' ' + dn(d.dk)).toLowerCase().includes(q)));
  $('#docGrid').innerHTML = l.length ? l.map((d, i) => `<div class="col"><article class="doc" style="--i:${i}">${av(d)}<div class="db"><span class="tag">${dn(d.dk)}</span><h3>${esc(d.n)}</h3><p>${d.y} years · ${esc(d.l)}</p><div class="meta"><span>First visit ${d.m} min</span><span>${d.days.map(x => DAY[x]).join(' · ')}</span></div><div class="d-flex gap-2"><button class="btn btn-red btn-sm" data-book="${d.id}">Book</button><button class="btn btn-line btn-sm" data-prof="${d.id}">Profile</button></div></div></article></div>`).join('')
    : '<div class="col-12"><div class="panel text-center">No doctors match. Try another department or name.</div></div>';
  $('#docCount').textContent = `${l.length} of ${DOCS.length} doctors`;
  $('#docChips').innerHTML = `<button data-f="" class="${F.dept ? '' : 'on'}">All</button>` + DEPTS.map(d => `<button data-f="${d.k}" class="${F.dept === d.k ? 'on' : ''}">${d.n}</button>`).join('');
}
$('#dq').addEventListener('input', e => { F.q = e.target.value.trim(); renderDocs(); });

/* ---------- Appointment interface ---------- */
const B = { doc: null, time: '' };
const bookings = () => read('pd_book', []);
const taken = (d, iso, t) => hash(d.id + iso + t) % 4 === 0 || bookings().some(b => b.doc === d.id && b.date === iso && b.time === t);
function slotsFor(d, date) {
  const wd = date.getDay(); if (wd === 0 || !d.days.includes(wd)) return null;
  const out = []; for (let h = 9; h < (wd === 6 ? 13 : 17); h++) { if (h === 13) continue; out.push(String(h).padStart(2, '0') + ':00', String(h).padStart(2, '0') + ':30'); }
  return out;
}
function isPast(iso, t) { const n = new Date(); if (iso !== toIso(n)) return false; const [h, m] = t.split(':').map(Number); return h * 60 + m <= n.getHours() * 60 + n.getMinutes() + 30; }
const freeCount = (d, iso) => (slotsFor(d, parse(iso)) || []).filter(t => !taken(d, iso, t) && !isPast(iso, t)).length;
$('#bd').innerHTML = '<option value="">Choose a department</option>' + DEPTS.map(d => `<option value="${d.k}">${d.n}</option>`).join('');
$('#bt').min = toIso(today()); $('#bt').max = toIso(addDays(today(), 60));

function fillDocs(sel) {
  const k = $('#bd').value, c = $('#bc');
  c.disabled = !k;
  c.innerHTML = k ? '<option value="">Choose a doctor</option>' + DOCS.filter(d => d.dk === k).map(d => `<option value="${d.id}">${esc(d.n)}</option>`).join('') : '<option value="">Choose a department first</option>';
  if (sel) c.value = sel;
  setDoc();
}
function setDoc() { B.doc = DOCS.find(d => d.id == $('#bc').value) || null; B.time = ''; quick(); slots(); summary(); }
function quick() {
  const el = $('#qd'); if (!B.doc) { el.innerHTML = '<span class="muted small">Choose a doctor to see open days</span>'; return; }
  const out = []; for (let i = 0; i <= 45 && out.length < 4; i++) { const d = addDays(today(), i), iso = toIso(d); if (freeCount(B.doc, iso)) out.push([iso, d]); }
  el.innerHTML = out.length ? out.map(([iso, d]) => `<button type="button" data-qd="${iso}" class="${$('#bt').value === iso ? 'on' : ''}">${d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</button>`).join('') : '<span class="small text-danger">No open days in the next 6 weeks.</span>';
}
function slots() {
  const el = $('#slots'), v = $('#bt').value; el.classList.remove('bad'); $('#e-slot').classList.remove('d-block');
  if (!B.doc || !v) { el.innerHTML = `<span class="muted small">${B.doc ? 'Pick a date to see times' : 'Choose a doctor and a date to see times'}</span>`; return; }
  const d = parse(v), list = slotsFor(B.doc, d);
  if (!list) { el.innerHTML = `<span class="small text-danger">${esc(B.doc.n)} does not see patients on ${d.getDay() === 0 ? 'Sundays' : DAY[d.getDay()] + 's'}. Try ${B.doc.days.map(x => DAY[x]).join(', ')}.</span>`; return; }
  if (B.time && (taken(B.doc, v, B.time) || isPast(v, B.time))) B.time = '';
  el.innerHTML = list.map(t => { const off = taken(B.doc, v, t) || isPast(v, t), id = 's' + t.replace(':', ''); return `<input type="radio" name="slot" id="${id}" value="${t}" ${off ? 'disabled' : ''} ${B.time === t ? 'checked' : ''}><label for="${id}">${fmt(t)}</label>`; }).join('');
}
function summary() {
  const d = B.doc, v = $('#bt').value, ok = d && v && slotsFor(d, parse(v));
  $('#sum').innerHTML = d ? `${av(d)}<h3>${esc(d.n)}</h3><p class="mb-3" style="color:#b8cdfd">${dn(d.dk)} · ${d.y} years</p><div class="kv"><span>First visit</span><b>${d.m} minutes</b></div><div class="kv"><span>Languages</span><b>${esc(d.l)}</b></div><div class="kv"><span>Date</span><b>${ok ? longDate(v) : 'Not chosen'}</b></div><div class="kv"><span>Time</span><b>${B.time ? fmt(B.time) : 'Not chosen'}</b></div>` : '<p class="empty mb-0">Choose a department and a doctor to see your visit summary here.</p>';
}
function mine() {
  const l = bookings().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  $('#mine').innerHTML = l.length ? l.map(b => { const d = DOCS.find(x => x.id === b.doc); return `<div class="ap"><span><b>${esc(d.n)}</b><br>${longDate(b.date)}, ${fmt(b.time)} · ${b.ref}</span><button data-cancel="${b.ref}" aria-label="Cancel appointment ${b.ref}">Cancel</button></div>`; }).join('') : '<p class="muted small mb-0">No appointments yet. Your bookings appear here.</p>';
}
function bookWith(id) {
  const d = DOCS.find(x => x.id === id); $('#bd').value = d.dk; fillDocs(d.id);
  $('#book').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('#bn').focus({ preventScroll: true }), 600);
}

/* Validation */
function E(id, msg) { const f = $('#' + id), e = $('#e-' + id); if (f) f.classList.toggle('is-invalid', !!msg); e.textContent = msg || ''; e.classList.toggle('d-block', !!msg); return !msg; }
function validate() {
  let ok = true, first = null; const chk = (id, msg) => { if (!E(id, msg)) { ok = false; first = first || $('#' + id); } };
  const n = $('#bn').value.trim(), p = $('#bp').value.replace(/[\s-]/g, ''), v = $('#bt').value;
  chk('bn', !n ? 'Enter the patient’s name.' : !/^[A-Za-zÀ-ÿ' .\-]{3,60}$/.test(n) ? 'Use letters only, at least 3 characters.' : '');
  chk('bp', !p ? 'Enter a phone number.' : !/^(?:\+?234|0)[789][01]\d{8}$/.test(p) ? 'Enter a valid Nigerian number, for example 0803 123 4567.' : '');
  chk('bd', $('#bd').value ? '' : 'Choose a department.');
  chk('bc', B.doc ? '' : 'Choose a doctor.');
  let dm = ''; if (!v) dm = 'Choose a date.'; else { const d = parse(v); if (d < today()) dm = 'That date has passed.'; else if (d > addDays(today(), 60)) dm = 'Bookings open up to 60 days ahead.'; else if (d.getDay() === 0) dm = 'Outpatient clinics are closed on Sundays.'; else if (B.doc && !slotsFor(B.doc, d)) dm = `${B.doc.n} does not see patients on ${DAY[d.getDay()]}s.`; }
  chk('bt', dm);
  const sm = B.time ? '' : 'Choose a time.'; if (!E('slot', sm)) { ok = false; first = first || $('#slots input:not(:disabled)') || $('#slots'); } $('#slots').classList.toggle('bad', !!sm);
  if (first && first.focus) first.focus();
  return ok;
}
let last = null;
function resetBtn() { const b = $('#bsub'); b.disabled = false; b.classList.remove('done'); b.textContent = 'Request a visit'; }
$('#bf').addEventListener('submit', e => {
  e.preventDefault(); const b = $('#bsub'); if (b.disabled || !validate()) return;
  b.disabled = true; b.innerHTML = '<span class="pf"></span><span class="pt">Requesting…</span>';
  setTimeout(() => {
    const d = B.doc, rec = { ref: 'PD-' + Date.now().toString(36).toUpperCase().slice(-6), name: $('#bn').value.trim(), phone: $('#bp').value.trim(), doc: d.id, dept: d.dk, date: $('#bt').value, time: B.time };
    const l = bookings(); l.push(rec); write('pd_book', l); last = rec;
    b.classList.add('done'); b.innerHTML = '<span class="pt">✓ Requested</span>';
    setTimeout(() => {
      $('#omB').innerHTML = `<p class="ref">${rec.ref}</p><p class="text-center muted">Thank you, <b>${esc(rec.name)}</b>. Your visit is confirmed (demo).</p><div class="sumbox">${[['Doctor', d.n], ['Department', dn(d.dk)], ['Date', longDate(rec.date)], ['Time', fmt(rec.time)]].map(r => `<div class="d-flex justify-content-between py-1"><span class="muted">${r[0]}</span><b>${esc(r[1])}</b></div>`).join('')}</div><p class="small muted mt-3 mb-0">Please arrive 15 minutes early with photo ID. This is a fictional booking.</p>`;
      bootstrap.Modal.getOrCreateInstance($('#om')).show();
      $('#bf').reset(); $('#bd').value = ''; fillDocs(); mine(); resetBtn();
    }, 600);
  }, 900);
});
['bn', 'bp'].forEach(id => $('#' + id).addEventListener('input', () => E(id, '')));
$('#bd').addEventListener('change', () => { E('bd', ''); fillDocs(); });
$('#bc').addEventListener('change', () => { E('bc', ''); setDoc(); });
$('#bt').addEventListener('change', () => { E('bt', ''); B.time = ''; quick(); slots(); summary(); });
$('#slots').addEventListener('change', e => { if (e.target.name === 'slot') { B.time = e.target.value; E('slot', ''); $('#slots').classList.remove('bad'); summary(); } });

/* Calendar file */
function ics(r) {
  const d = DOCS.find(x => x.id === r.doc), day = r.date.replace(/-/g, ''), [h, m] = r.time.split(':').map(Number), e = new Date(2000, 0, 1, h, m + 30);
  const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pauldome Hospital//EN', 'BEGIN:VEVENT', `UID:${r.ref}@pauldome.example`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`, `DTSTART:${day}T${r.time.replace(':', '')}00`, `DTEND:${day}T${String(e.getHours()).padStart(2, '0')}${String(e.getMinutes()).padStart(2, '0')}00`, `SUMMARY:Appointment with ${d.n} (Pauldome Hospital)`, 'LOCATION:12 Pauldome Close\\, Ikeja\\, Lagos', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = `pauldome-${r.ref}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
$('#ics').addEventListener('click', () => last && ics(last));

/* ---------- Contact form ---------- */
$('#cf').addEventListener('submit', e => {
  e.preventDefault(); const f = e.target; f.classList.add('was-validated');
  if (!f.checkValidity()) { f.querySelector(':invalid').focus(); return; }
  toast('Message sent (demo). We would reply within one working day.'); f.reset(); f.classList.remove('was-validated');
});

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const g = a => e.target.closest(`[${a}]`); let el;
  if ((el = g('data-book'))) { bootstrap.Modal.getInstance($('#dm'))?.hide(); bookWith(+el.dataset.book); }
  else if ((el = g('data-prof'))) {
    const d = DOCS.find(x => x.id === +el.dataset.prof);
    $('#dmB').innerHTML = `<div class="dm">${av(d)}<span class="tag mt-3 d-inline-block">${dn(d.dk)}</span><h3 class="h2 mt-1">${esc(d.n)}</h3><p>${esc(d.bio)}</p><dl class="row small mb-3"><dt class="col-5">Qualifications</dt><dd class="col-7">${esc(d.edu)}</dd><dt class="col-5">Experience</dt><dd class="col-7">${d.y} years</dd><dt class="col-5">Languages</dt><dd class="col-7">${esc(d.l)}</dd><dt class="col-5">Clinic days</dt><dd class="col-7">${d.days.map(x => DAY[x]).join(', ')}</dd><dt class="col-5">First visit</dt><dd class="col-7">${d.m} minutes</dd></dl><button class="btn btn-red w-100" data-book="${d.id}">Book with ${esc(d.n)}</button></div>`;
    bootstrap.Modal.getOrCreateInstance($('#dm')).show();
  }
  else if ((el = g('data-dept'))) { F.dept = el.dataset.dept; F.q = ''; $('#dq').value = ''; renderDocs(); $('#doctors').scrollIntoView({ behavior: 'smooth' }); }
  else if (g('data-f')) { F.dept = g('data-f').dataset.f; renderDocs(); }
  else if ((el = g('data-hero'))) hero(el.dataset.hero);
  else if ((el = g('data-qd'))) { $('#bt').value = el.dataset.qd; E('bt', ''); B.time = ''; quick(); slots(); summary(); }
  else if ((el = g('data-cancel'))) { write('pd_book', bookings().filter(b => b.ref !== el.dataset.cancel)); mine(); slots(); quick(); toast('Appointment cancelled'); }
  else if (e.target.closest('#nav .nav-link')) bootstrap.Collapse.getInstance($('#nav'))?.hide();
});

/* ---------- Motion: reveal, count-up, magnetic buttons, tilt ---------- */
const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return; x.target.classList.add('s');
  $$('[data-n]', x.target).forEach(c => { const n = +c.dataset.n; let v = 0; const t = setInterval(() => { v = Math.min(n, v + Math.max(1, n / 25)); c.textContent = Math.round(v); if (v >= n) clearInterval(t); }, 40); });
  io.unobserve(x.target);
}), { threshold: .12 });
$$('.rv').forEach(e => io.observe(e));
if (fine && !calm) {
  let raf = 0;
  document.addEventListener('pointermove', e => {
    const c = e.target.closest('.doc,.dept');
    if (c) { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`; }
    if (raf) return; raf = requestAnimationFrame(() => { raf = 0; $$('.mag').forEach(m => { const r = m.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); if (Math.hypot(dx, dy) < r.width / 2 + 50) { m.style.transform = `translate(${dx * .25}px, ${dy * .35}px)`; m.classList.add('pull'); } else if (m.classList.contains('pull')) { m.style.transform = ''; m.classList.remove('pull'); } }); });
  });
  document.addEventListener('pointerout', e => { const c = e.target.closest && e.target.closest('.doc,.dept'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
}

/* ---------- Pexels photos (optional; illustrations are the fallback) ---------- */
const PC = window.PAULDOME_CONFIG || {};
async function pex(q, n, o) {
  const ck = 'pd_px2_' + q + n + o, c = read(ck, null);
  if (c && Date.now() - c.t < 864e5) return c.p; // cached for 24 hours
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 9000);
  try {
    const url = (PC.PEXELS_PROXY_URL || 'https://api.pexels.com/v1/search') + `?query=${encodeURIComponent(q)}&per_page=${n}&orientation=${o}`;
    const r = await fetch(url, { headers: PC.PEXELS_PROXY_URL ? {} : { Authorization: PC.PEXELS_API_KEY }, signal: ctl.signal });
    if (!r.ok) throw new Error('Pexels ' + r.status);
    const p = (await r.json()).photos.map(x => ({ m: x.src.medium, l: x.src.large, p: x.src.portrait, o: x.src.original, a: x.alt || '', by: x.photographer }));
    write(ck, { t: Date.now(), p }); return p;
  } finally { clearTimeout(t); }
}
let FAC = [[5215023, 'A doctor with a smiling patient'], [7578803, 'A doctor reviewing a chart with a patient'], [7108334, 'A doctor checking blood pressure']].map(([id, a]) => shot(id, 'Pexels contributors', a));
const srcset = (p, ws) => ws.map(w => `${p.o}?auto=compress&cs=tinysrgb&w=${w} ${w}w`).join(', ');
function band(p) {
  $('#band').insertAdjacentHTML('afterbegin', `<img src="${p.l}" srcset="${srcset(p, [640, 1100, 1600, 2200])}" sizes="(max-width: 1200px) 100vw, 1140px" alt="${esc(p.a || 'Family together')}" loading="lazy" decoding="async" onload="this.classList.add('ld')" onerror="this.remove()">`);
}
function mosaic() {
  const cap = ['Friendly consultations', 'Your results, explained', 'Routine checks'];
  $('#mosaic').innerHTML = cap.map((c, i) => `<div class="col-md-4"><figure class="mos">${FAC[i] ? `<img src="${FAC[i].l}" srcset="${srcset(FAC[i], [480, 800, 1200])}" sizes="(max-width: 767px) 100vw, 50vw" decoding="async" alt="${esc(FAC[i].a || 'Hospital interior')} (photo: ${esc(FAC[i].by)} on Pexels)" loading="lazy" onload="this.classList.add('ld')" onerror="this.remove()">` : ''}<figcaption>${c}</figcaption></figure></div>`).join('');
}
async function loadPhotos() {
  if (!PC.PEXELS_API_KEY && !PC.PEXELS_PROXY_URL) return;
  try {
    const [f, m, fac, fam] = await Promise.all([pex('african female doctor portrait', 8, 'portrait'), pex('african male doctor portrait', 8, 'portrait'), pex('modern hospital interior', 3, 'landscape'), pex('happy african family at home', 1, 'landscape')]);
    let fi = 0, mi = 0;
    DOCS.forEach(d => { const fem = [1, 3, 5, 7, 9].includes(d.id), a = fem ? f : m; if (a.length) d.photo = a[(fem ? fi++ : mi++) % a.length]; });
    FAC = fac; if (fam[0]) { $('#band img')?.remove(); band(fam[0]); } renderStack(); renderDocs(); hero(hk); summary(); mosaic();
    const names = [...new Set([...f, ...m, ...fac, ...fam].map(p => p.by))];
    $('#credits').innerHTML = 'Stock photos by ' + names.map(esc).join(', ') + ' on <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a>. Illustrative only; not real hospital staff.';
  } catch (e) { /* photos are optional; the illustrations stay */ }
}

/* ---------- Start ---------- */
openStatus(); setInterval(openStatus, 60000);
hero('cardio'); renderDocs(); fillDocs(); mine(); summary(); mosaic(); band(shot(5215012, 'Pexels contributors', 'A doctor examining a smiling patient'));
$('#credits').innerHTML = 'Stock photos by Tessy Agbonome, Carmel Nsenga, Martins John, Ivan S and others on <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a>. Illustrative only; not real hospital staff.';
loadPhotos();
