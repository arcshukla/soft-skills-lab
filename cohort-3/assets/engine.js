/* ==========================================================================
   The Soft Skills Lab — Cohort 3 shared engine
   One engine, reused by every session. A session's own file only supplies
   DATA (see data.js in each session folder) — never markup, styles, or
   widget logic. To change what a session says, edit its data.js. To change
   how something looks or behaves everywhere, edit this file once.
   ========================================================================== */
(function(global){

  const MENTOR = {
    name: 'Archana Shukla',
    role: 'Technology Leader · AI Strategist · Builder',
    bio: "25+ years of experience bridging strategy and execution — from boardroom to production. I don't stop at proof-of-concept. I architect, build, and ship systems that work. Techno-functional by nature: I speak business fluently and translate it into technology that delivers real outcomes, end-to-end.",
    img: '../../assets/archana.jpg',
    links: [
      {cls:'ai', href:'https://arcshukla-ai-profile-platform.hf.space/explore', label:'AI Avatar', svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.6 4.8L18 9l-4.4 1.2L12 15l-1.6-4.8L6 9l4.4-1.2z"/><path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>'},
      {cls:'li', href:'https://www.linkedin.com/in/archana-shukla-b5639411/', label:'LinkedIn', text:'in'},
      {cls:'md', href:'https://medium.com/@arc.shukla', label:'Medium', svg:'<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M4.21 0A4.201 4.201 0 0 0 0 4.21v15.58A4.201 4.201 0 0 0 4.21 24h15.58A4.201 4.201 0 0 0 24 19.79v-1.093c-.137.013-.278.02-.422.02-2.577 0-4.027-2.146-4.09-4.832a7.592 7.592 0 0 1 .022-.708c.093-1.186.475-2.241 1.105-3.022a3.885 3.885 0 0 1 1.395-1.1c.468-.237 1.127-.367 1.664-.367h.023c.101 0 .202.004.303.01V4.211A4.201 4.201 0 0 0 19.79 0Zm.198 5.583h4.165l3.588 8.435 3.59-8.435h3.864v.146l-.019.004c-.705.16-1.063.397-1.063 1.254h-.003l.003 10.274c.06.676.424.885 1.063 1.03l.02.004v.145h-4.923v-.145l.019-.005c.639-.144.994-.353 1.054-1.03V7.267l-4.745 11.15h-.261L6.15 7.569v9.445c0 .857.358 1.094 1.063 1.253l.02.004v.147H4.405v-.147l.019-.004c.705-.16 1.065-.397 1.065-1.253V6.987c0-.857-.358-1.094-1.064-1.254l-.018-.004zm19.25 3.668c-1.086.023-1.733 1.323-1.813 3.124H24V9.298a1.378 1.378 0 0 0-.342-.047Zm-1.862 3.632c-.1 1.756.86 3.239 2.204 3.634v-3.634z"/></svg>'},
      {cls:'tm', href:'https://topmate.io/archana_shukla10', label:'Topmate', svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><path d="M9 14l2 2 4-4"/></svg>'},
      {cls:'gh', href:'https://github.com/arcshukla', label:'GitHub', svg:'<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'},
    ]
  };

  function esc(s){ return String(s==null?'':s); }

  /* ---------------------------- block renderers --------------------------- */
  const BLOCKS = {

    lede(b){ return `<p class="lede">${b.text}</p>`; },

    tierCallout(b){
      return `<div class="tier-grid">
        <div class="tier beg"><div class="tier-label">👋 New to this</div><p>${b.beginner}</p></div>
        <div class="tier exp"><div class="tier-label">⚡ Already experienced</div><p>${b.experienced}</p></div>
      </div>`;
    },

    ruleCard(b){
      return `<div class="rule-card card">
        <div class="rule-letter${b.soft?' soft':''}">${esc(b.letter)}</div>
        <div><h3>${b.title}</h3><p>${b.body}${b.quote?`<span class="rule-quote">${b.quote}</span>`:''}</p></div>
      </div>`;
    },

    examplePair(b){
      return `<div class="example-pair">
        <div class="example bad"><div class="example-label">✕ ${b.badLabel||'Common Miss'}</div><div class="bubble">${b.badBubble}</div><div class="example-why">${b.badWhy}</div></div>
        <div class="example good"><div class="example-label">✓ ${b.goodLabel||'Works Better'}</div><div class="bubble">${b.goodBubble}</div><div class="example-why">${b.goodWhy}</div></div>
      </div>`;
    },

    infoCard(b){
      return `<div class="card">${b.title?`<h3>${b.title}</h3>`:''}${b.html}</div>`;
    },

    table(b){
      const head = `<tr>${b.headers.map(h=>`<th>${h}</th>`).join('')}</tr>`;
      const rows = b.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
      return `<div class="card" style="overflow-x:auto;"><table class="data-table">${head}${rows}</table></div>`;
    },

    accordion(b){
      const id = 'acc_'+Math.random().toString(36).slice(2,8);
      setTimeout(()=>initAccordion(id, b.items), 0);
      return `<div id="${id}" class="accordion-mount"></div>`;
    },

    vault(b){
      const id = 'vault_'+Math.random().toString(36).slice(2,8);
      setTimeout(()=>initVault(id, b), 0);
      return `<div id="${id}" class="vault-mount"></div>`;
    },

    builder(b){
      const fid = 'bd_'+(b.id||Math.random().toString(36).slice(2,8));
      setTimeout(()=>initBuilder(fid, b), 0);
      const fields = b.fields.map(f=>`
        <label class="field-label">${f.label}</label>
        <textarea class="field-input" id="${fid}_${f.id}" placeholder="${(f.placeholder||'').replace(/"/g,'&quot;')}"></textarea>`).join('');
      return `<div class="card builder-grid">
        <div>${fields}</div>
        <div>
          <label class="field-label">Live Preview</label>
          <div class="assembled-preview" id="${fid}_preview">Start typing — your draft assembles here.</div>
          <div class="checks" id="${fid}_checks"></div>
        </div>
      </div>`;
    },

    timer(b){
      const id = 'tm_'+(b.id||Math.random().toString(36).slice(2,8));
      setTimeout(()=>initTimer(id, b), 0);
      return `<div class="card timer-box" id="${id}">
        <div class="timer-display">00:00</div>
        <div class="timer-zone">Ready</div>
        <div class="timer-stage-track"></div>
        <div class="timer-controls">
          <button class="timer-btn primary" data-act="start">Start</button>
          <button class="timer-btn" data-act="pause">Pause</button>
          <button class="timer-btn" data-act="reset">Reset</button>
          <button class="timer-btn" data-act="skip">Skip Stage</button>
        </div>
      </div>`;
    },

    dilemma(b){
      const id = 'dl_'+Math.random().toString(36).slice(2,8);
      setTimeout(()=>initDilemma(id, b), 0);
      return `<div class="card" id="${id}">
        <div class="dilemma-scenario">${b.scenario}</div>
        <div class="dilemma-options"></div>
        <div class="dilemma-reveal"></div>
      </div>`;
    },

    kanban(b){
      const id = 'kb_'+Math.random().toString(36).slice(2,8);
      setTimeout(()=>initKanban(id, b), 0);
      return `<div class="kanban" id="${id}"></div>`;
    },

    flashcards(b){
      const id = 'fc_'+Math.random().toString(36).slice(2,8);
      setTimeout(()=>initFlashcards(id, b.cards), 0);
      return `<div class="card">${b.title?`<h3>${b.title}</h3>`:''}${b.lede?`<p style="color:var(--ink-soft); font-size:13.5px; margin-top:-6px;">${b.lede}</p>`:''}<div class="flash-grid" id="${id}"></div></div>`;
    },

    readMore(b){
      const items = b.items.map(i=>`<a class="readmore-item" href="${i.url}" target="_blank" rel="noopener"><span class="readmore-src">${i.source||'Medium'}</span><span class="readmore-title">${i.title}</span><span class="readmore-blurb">${i.blurb||''}</span><span class="readmore-go">Read the article ↗</span></a>`).join('');
      return `<div class="card"><h3>${b.title||'Go Deeper'}</h3>${b.lede?`<p class="card-note" style="margin-bottom:12px;">${b.lede}</p>`:''}<div class="readmore-grid">${items}</div></div>`;
    },

    ratioBar(b){
      const segs = b.segments.map(s=>`<div class="ratio-seg" style="background:${s.color}; flex:0 0 ${s.pct}%;">${s.label}</div>`).join('');
      const legend = b.segments.map(s=>`<span><b>${s.pctLabel||s.pct+'%'}</b> ${s.legend}</span>`).join('');
      return `<div class="card">${b.title?`<h3>${b.title}</h3>`:''}<div class="ratio-bar">${segs}</div><div class="ratio-legend">${legend}</div>${b.note?`<p class="card-note" style="margin-top:14px;">${b.note}</p>`:''}</div>`;
    },

    checklist(b){
      const id = 'cl_'+(b.id||Math.random().toString(36).slice(2,8));
      setTimeout(()=>initChecklist(id), 0);
      const tasks = b.tasks.map((t,i)=>`
        <div class="task" data-task="${i}">
          <input type="checkbox">
          <div><h3>${t.title}</h3><p>${t.body}</p></div>
        </div>`).join('');
      return `<div id="${id}">
        <div class="progress-bar-track"><div class="progress-bar-fill"></div></div>
        ${tasks}
      </div>`;
    },
  };

  function renderBlocks(blocks){
    return (blocks||[]).map(b=>{
      const fn = BLOCKS[b.type];
      if(!fn){ console.warn('Unknown block type', b.type); return ''; }
      return fn(b);
    }).join('\n');
  }

  function renderModule(m, idx, total){
    return `<section class="panel" id="panel-${m.id}">
      <div class="module-tag">${m.tag || ('Module '+(idx+1))}</div>
      <h2 class="section-title">${m.title}</h2>
      ${m.lede ? `<p class="lede">${m.lede}</p>` : ''}
      ${renderBlocks(m.blocks)}
    </section>`;
  }

  /* ------------------------------ widget init ------------------------------ */

  function initAccordion(mountId, items){
    const mount = document.getElementById(mountId);
    if(!mount) return;
    mount.innerHTML = items.map(it=>`
      <div class="qa-item">
        <div class="qa-q"><div>${it.tag?`<span class="qa-scenario-tag">${it.tag}</span>`:''}${it.q||it.title}</div><span class="qa-arrow">▾</span></div>
        <div class="qa-a">${it.a||it.body}</div>
      </div>`).join('');
    mount.querySelectorAll('.qa-item').forEach(div=>{
      div.querySelector('.qa-q').onclick = ()=> div.classList.toggle('open');
    });
  }

  function initFlashcards(mountId, cards){
    const mount = document.getElementById(mountId);
    if(!mount) return;
    cards.forEach(c=>{
      const card = document.createElement('div');
      card.className = 'flash-card';
      card.innerHTML = `<div class="flash-inner">
        <div class="flash-face flash-front"><h3>${c.name}</h3><div class="flash-hint">Click to reveal ▸</div></div>
        <div class="flash-face flash-back">
          <div class="flash-tier">The Analogy</div><p>${c.analogy}</p>
          <div class="flash-tier">The Technical Reality</div><p>${c.tech}</p>
        </div>
      </div>`;
      card.onclick = ()=> card.classList.toggle('flipped');
      mount.appendChild(card);
    });
  }

  function initVault(mountId, cfg){
    const mount = document.getElementById(mountId);
    if(!mount) return;
    const cats = ['All', ...new Set(cfg.items.map(i=>i.category))];
    const chips = cats.map(c=>`<button class="vault-chip${c==='All'?' active':''}" data-cat="${c}">${c}</button>`).join('');
    mount.innerHTML = `<div class="vault-filters">${chips}</div><div class="vault-list"></div>`;
    const list = mount.querySelector('.vault-list');
    function render(cat){
      const filtered = cat==='All' ? cfg.items : cfg.items.filter(i=>i.category===cat);
      list.innerHTML = filtered.map(it=>`
        <div class="qa-item">
          <div class="qa-q"><div>${it.category?`<span class="qa-scenario-tag">${it.category}</span>`:''}${it.q}</div><span class="qa-arrow">▾</span></div>
          <div class="qa-a">${it.a}</div>
        </div>`).join('');
      list.querySelectorAll('.qa-item').forEach(div=>{
        div.querySelector('.qa-q').onclick = ()=> div.classList.toggle('open');
      });
    }
    mount.querySelectorAll('.vault-chip').forEach(chip=>{
      chip.onclick = ()=>{
        mount.querySelectorAll('.vault-chip').forEach(c=>c.classList.remove('active'));
        chip.classList.add('active');
        render(chip.dataset.cat);
      };
    });
    render('All');
  }

  /* Data-driven check rule interpreter — no per-session JS needed. */
  function runCheck(test, values){
    const v = (values[test.field]||'').trim();
    switch(test.type){
      case 'notEmpty': return v.length>0 ? 'pass' : 'neutral';
      case 'minLength': return v.length===0 ? 'neutral' : (v.length>=test.value ? 'pass':'fail');
      case 'maxWords': {
        if(v.length===0) return 'neutral';
        const words = v.split(/\s+/).filter(Boolean).length;
        return words<=test.value ? 'pass':'fail';
      }
      case 'includesAny': {
        if(v.length===0) return 'neutral';
        const low = v.toLowerCase();
        return test.values.some(x=>low.includes(x.toLowerCase())) ? 'pass':'fail';
      }
      case 'excludesAny': {
        if(v.length===0) return 'neutral';
        const low = v.toLowerCase();
        return test.values.some(x=>low.includes(x.toLowerCase())) ? 'fail':'pass';
      }
      case 'allFieldsFilled': {
        const vals = test.fields.map(f=>(values[f]||'').trim());
        if(vals.every(x=>x.length===0)) return 'neutral';
        return vals.every(x=>x.length>0) ? 'pass':'fail';
      }
      case 'hasNumber': {
        if(v.length===0) return 'neutral';
        return /\d/.test(v) ? 'pass':'fail';
      }
      default: return 'neutral';
    }
  }

  function fillTemplate(tpl, values){
    return tpl.replace(/\{\{(\w+)(\|([^}]*))?\}\}/g, (m,field,_,fallback)=>{
      const v = (values[field]||'').trim();
      return v.length ? v : (fallback!==undefined ? fallback : '');
    });
  }

  function initBuilder(fid, cfg){
    const inputs = cfg.fields.map(f=>document.getElementById(`${fid}_${f.id}`));
    const preview = document.getElementById(`${fid}_preview`);
    const checksEl = document.getElementById(`${fid}_checks`);
    function run(){
      const values = {};
      cfg.fields.forEach((f,i)=>{ values[f.id] = inputs[i].value; });
      const anyFilled = Object.values(values).some(v=>v.trim());
      preview.textContent = anyFilled ? fillTemplate(cfg.previewTemplate, values) : (cfg.previewEmpty || 'Start typing — your draft assembles here.');
      checksEl.innerHTML = cfg.checks.map(c=>{
        const state = runCheck(c.test, values);
        const text = state==='pass' ? (c.passText||'Looks good.') : state==='fail' ? (c.failText||'Needs work.') : (c.neutralText||'Start typing to check.');
        return `<div class="check-row ${state==='neutral'?'':state}">
          <div class="check-dot"></div>
          <div class="check-text"><b>${c.label}</b><span>${text}</span></div>
        </div>`;
      }).join('');
    }
    inputs.forEach(inp=>inp && inp.addEventListener('input', run));
    run();
  }

  function initTimer(id, cfg){
    const root = document.getElementById(id);
    const display = root.querySelector('.timer-display');
    const zone = root.querySelector('.timer-zone');
    const stageTrack = root.querySelector('.timer-stage-track');
    const stages = cfg.stages;
    stageTrack.innerHTML = stages.map(s=>`<span class="timer-stage-chip">${s.label}</span>`).join('');
    const chips = [...stageTrack.children];
    let stageIdx = 0, remaining = stages[0].seconds, timerHandle = null;

    function fmt(sec){ const m=Math.floor(sec/60), s=sec%60; return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`; }
    function paint(){
      display.textContent = fmt(remaining);
      zone.textContent = stages[stageIdx].label;
      chips.forEach((c,i)=>{ c.classList.toggle('active', i===stageIdx); c.classList.toggle('done', i<stageIdx); });
    }
    function tick(){
      remaining--;
      if(remaining<0){
        if(stageIdx < stages.length-1){ stageIdx++; remaining = stages[stageIdx].seconds; }
        else { clearInterval(timerHandle); timerHandle=null; remaining=0; zone.textContent='Complete'; display.textContent='00:00'; return; }
      }
      paint();
    }
    root.querySelector('[data-act="start"]').onclick = ()=>{ if(timerHandle) return; timerHandle = setInterval(tick, 1000); };
    root.querySelector('[data-act="pause"]').onclick = ()=>{ clearInterval(timerHandle); timerHandle=null; };
    root.querySelector('[data-act="reset"]').onclick = ()=>{ clearInterval(timerHandle); timerHandle=null; stageIdx=0; remaining=stages[0].seconds; paint(); };
    root.querySelector('[data-act="skip"]').onclick = ()=>{
      if(stageIdx < stages.length-1){ stageIdx++; remaining = stages[stageIdx].seconds; paint(); }
    };
    paint();
  }

  function initDilemma(id, cfg){
    const root = document.getElementById(id);
    const opts = root.querySelector('.dilemma-options');
    const reveal = root.querySelector('.dilemma-reveal');
    opts.innerHTML = cfg.options.map((o,i)=>`<button class="dilemma-opt" data-i="${i}"><b>${String.fromCharCode(65+i)})</b> ${o.text}</button>`).join('');
    opts.querySelectorAll('.dilemma-opt').forEach(btn=>{
      btn.onclick = ()=>{
        const o = cfg.options[+btn.dataset.i];
        opts.querySelectorAll('.dilemma-opt').forEach(b=>b.classList.remove('picked','good','bad','warn'));
        btn.classList.add('picked', o.verdict);
        reveal.classList.add('show');
        reveal.innerHTML = `<b>${o.verdict==='good'?'Solid pick.':o.verdict==='warn'?'Workable, with a catch:':'Worth rethinking:'}</b> ${o.reveal}`;
      };
    });
  }

  function initKanban(id, cfg){
    const root = document.getElementById(id);
    root.innerHTML = cfg.columns.map((col,ci)=>`
      <div class="kanban-col" data-col="${ci}">
        <h3>${col.label}</h3>
        <span class="kanban-range">${col.range||''}</span>
        <div class="kanban-items"></div>
        <div class="kanban-add"><input type="text" placeholder="Add your own..."><button>+</button></div>
      </div>`).join('');
    root.querySelectorAll('.kanban-col').forEach((colEl, ci)=>{
      const itemsEl = colEl.querySelector('.kanban-items');
      const col = cfg.columns[ci];
      function addItem(text){
        const row = document.createElement('div');
        row.className = 'kanban-item';
        row.innerHTML = `<input type="checkbox"><span>${text}</span><span class="rm">✕</span>`;
        row.querySelector('input').onchange = (e)=> row.classList.toggle('done', e.target.checked);
        row.querySelector('.rm').onclick = ()=> row.remove();
        itemsEl.appendChild(row);
      }
      (col.items||[]).forEach(addItem);
      const input = colEl.querySelector('.kanban-add input');
      const btn = colEl.querySelector('.kanban-add button');
      function submit(){ const v = input.value.trim(); if(v){ addItem(v); input.value=''; } }
      btn.onclick = submit;
      input.addEventListener('keydown', e=>{ if(e.key==='Enter') submit(); });
    });
  }

  function initChecklist(mountId){
    const root = document.getElementById(mountId);
    const fill = root.querySelector('.progress-bar-fill');
    const tasks = [...root.querySelectorAll('.task')];
    function update(){
      const done = tasks.filter(t=>t.classList.contains('done')).length;
      fill.style.width = (done/tasks.length*100)+'%';
    }
    tasks.forEach(task=>{
      const cb = task.querySelector('input');
      const toggle = ()=>{ task.classList.toggle('done', cb.checked); update(); };
      cb.addEventListener('change', toggle);
      task.addEventListener('click', e=>{ if(e.target.tagName!=='INPUT'){ cb.checked=!cb.checked; toggle(); } });
    });
  }

  /* -------------------------------- bootstrap ------------------------------ */

  function renderSession(cfg){
    document.title = `${cfg.title} — The Soft Skills Lab`;
    document.getElementById('hubStrip').innerHTML =
      `<a href="../index.html">&larr; ${cfg.cohortName}</a><span>${cfg.sessionLabel}</span>`;
    document.getElementById('eyebrow').textContent = cfg.eyebrow;
    document.getElementById('masthead-title').textContent = cfg.title;
    document.getElementById('progressPill').textContent = `Module 1 of ${cfg.modules.length}`;

    const tabsEl = document.getElementById('tabs');
    cfg.modules.forEach(m=>{
      const btn = document.createElement('button');
      btn.textContent = m.navLabel || m.title;
      btn.dataset.id = m.id;
      btn.onclick = ()=> showTab(m.id);
      tabsEl.appendChild(btn);
    });

    document.getElementById('main').innerHTML = cfg.modules.map((m,i)=>renderModule(m,i,cfg.modules.length)).join('\n');

    const mentor = MENTOR;
    document.getElementById('mentorPhoto').src = mentor.img;
    document.getElementById('mentorPhoto').alt = mentor.name;
    document.getElementById('mentorName').textContent = mentor.name;
    document.getElementById('mentorRole').textContent = mentor.role;
    document.getElementById('mentorBio').textContent = mentor.bio;
    document.getElementById('linkRow').innerHTML = mentor.links.map(l=>
      `<a class="link-chip" href="${l.href}" target="_blank" rel="noopener"><span class="chip-icon ${l.cls}">${l.svg || l.text}</span>${l.label}</a>`
    ).join('');
    document.getElementById('aboutToggle').addEventListener('click', function(){
      const bio = document.getElementById('mentorBio');
      const showing = bio.classList.toggle('show');
      this.textContent = showing ? 'About the mentor ▴' : 'About the mentor ▾';
    });
    document.getElementById('footerLine').textContent = `${cfg.sessionLabel} — ${cfg.cohortName}`;

    window.showTab = function(id){
      document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.toggle('active', b.dataset.id===id));
      document.querySelectorAll('section.panel').forEach(s=>s.classList.toggle('active', s.id==='panel-'+id));
      const idx = cfg.modules.findIndex(m=>m.id===id);
      document.getElementById('progressPill').textContent = `Module ${idx+1} of ${cfg.modules.length}`;
      window.scrollTo({top:0, behavior:'instant'});
    };
    showTab(cfg.modules[0].id);
  }

  global.SSLEngine = { renderSession, MENTOR };

})(window);
