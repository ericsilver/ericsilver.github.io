(() => {
  const D = JSON.parse(document.getElementById('gdata').textContent);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const pct = (x) => Math.round(100 * x) + '%';
  const sg = (x) => { const v = Math.round(100 * x); return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%'; };
  const fill = (list, items) => { const f = document.createDocumentFragment(); items.forEach((t) => { const o = document.createElement('option'); o.value = t; f.appendChild(o); }); list.appendChild(f); };
  const find = (arr, key, q) => { q = q.trim().toLowerCase(); if (!q) return null; return arr.find((x) => x[key].toLowerCase() === q) || arr.find((x) => x[key].toLowerCase().startsWith(q)) || arr.find((x) => x[key].toLowerCase().includes(q)) || null; };
  const bar = (m) => { const C = D.colors; return '<div class="gbar" aria-hidden="true">' + [['g', m.g], ['c', m.c], ['p', m.p], ['r', m.r]].map(([k, v]) => v ? `<span style="width:${v}%;background:${C[k]}"></span>` : '').join('') + '</div>'; };

  fill($('gmlist'), D.majors.map((m) => m.name));
  const showMajor = () => {
    const m = find(D.majors, 'name', $('gmq').value), out = $('gmout');
    if (!m) { out.innerHTML = '<p>No major by that name among the ' + D.majors.length + ' with enough data. Try a broader name, such as Business or Engineering.</p>'; return; }
    $('gmq').value = m.name;
    out.innerHTML = bar(m) + `<p>Of 100 recent ${esc(m.name)} graduates, <b>${m.g}</b> hold a college-level job that keeps its place under full AI, <b>${m.c}</b> hold one that falls 5 or more points, <b>${m.p}</b> rise 5 or more points from outside one, and <b>${m.r}</b> are not in one. All graduates: ${D.all.g}, ${D.all.c}, ${D.all.p} and ${D.all.r}.</p>`
      + `<p><a href="/future-of-work/majors/${m.slug}.html">${esc(m.name)}: where graduates work, what else they qualify for</a></p>`;
  };
  $('gmajor').addEventListener('submit', (ev) => { ev.preventDefault(); showMajor(); });
  $('gmq').addEventListener('change', showMajor);

  const lis = Array.from(document.querySelectorAll('.gsections li'));
  $('gsit').addEventListener('change', () => {
    const s = D.sits.find((x) => x.k === $('gsit').value), out = $('gsout');
    lis.forEach((li) => li.classList.remove('is-pick'));
    if (!s) { out.innerHTML = '<p class="hint">Marks the sections to read first.</p>'; return; }
    const picks = new Set(s.picks.map((p) => p.slug));
    lis.forEach((li) => { if (picks.has(li.dataset.slug)) li.classList.add('is-pick'); });
    out.innerHTML = `<p>${esc(s.text)}</p><ol>` + s.picks.map((p) => `<li><a href="${p.slug}.html">${p.n} &middot; ${p.kick}</a></li>`).join('') + '</ol><p class="hint">Marked in the list of sections below.</p>';
  });

  fill($('gjlist'), D.jobs.map((j) => j.t));
  const showJob = () => {
    const j = find(D.jobs, 't', $('gjq').value), out = $('gjout');
    if (!j) { out.innerHTML = '<p>No occupation by that name. Try a shorter word, such as nurse or engineer.</p>'; return; }
    $('gjq').value = j.t;
    out.innerHTML = `<p><b>${esc(j.t)}</b>: average pay $${Math.round(j.w / 1000)}k a year in 2015, the simulation&rsquo;s base year.</p><dl>`
      + `<dt>Work time AI could do</dt><dd>${pct(j.ai)}</dd><dt>Employment, full AI</dt><dd>${sg(j.eai)}</dd><dt>Pay against the average worker, full AI</dt><dd>${sg(j.pai)}</dd>`
      + `<dt>Work time robots could do by 2046</dt><dd>${pct(j.ph)}</dd><dt>Employment, robots</dt><dd>${sg(j.eph)}</dd><dt>Pay against the average worker, robots</dt><dd>${sg(j.pph)}</dd>`
      + (j.ba === null ? '' : `<dt>Workers with a bachelor&rsquo;s degree</dt><dd>${pct(j.ba)}</dd>`)
      + `<dt>Workers with no other open job paying 80% as much</dt><dd>${pct(j.a80)}</dd></dl>`
      + (j.lic ? `<p>Gated in the simulation by a ${j.lic}.</p>` : '')
      + '<p class="hint">First year of each scenario; all added output paid to workers. <a href="how-the-simulation-works.html">How the simulation works</a>.</p>';
  };
  $('gjob').addEventListener('submit', (ev) => { ev.preventDefault(); showJob(); });
  $('gjq').addEventListener('change', showJob);
})();
