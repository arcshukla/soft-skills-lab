/* =========================================================
   Session 1 — Personal Branding & Digital Presence
   Condensed from Cohort 2 Sessions 1 (Build Your Brand) & 2
   (Modern Resume & Cover Letter Architecture). Edit THIS file
   to change content — never index.html or the engine.
   ========================================================= */
const SESSION_DATA = {
  cohortName: 'GeeksForGeeks Soft Skill Cohort - 3',
  sessionLabel: 'Session 1 of 6',
  eyebrow: 'PHASE 1: PERSONAL BRANDING · SESSION 1 OF 6',
  title: 'Personal Branding & Digital Presence',

  modules: [
    {
      id: 'why', navLabel: 'Why It Matters',
      tag: 'Module 1', title: 'Your Brand Is Working Even When You\'re Not',
      lede: 'Recruiters, hiring managers, and peers form an opinion about you before you ever speak to them — from your LinkedIn headline, your GitHub repos, and what you\'ve written online. This session builds that presence deliberately, across LinkedIn, GitHub, your resume, and your cover letter.',
      blocks: [
        { type:'tierCallout',
          beginner:'You may have no projects or work history yet — that\'s fine. This session focuses on how you frame what you do have: coursework, personal projects, and your learning process.',
          experienced:'You likely already have a profile and a resume. Use this session to audit them against the formulas below rather than starting from scratch — most of the fixes are small, high-leverage edits.' },
        { type:'infoCard', title:'The Credibility Multiplier', html:'<p class="card-note">A linked GitHub repo + a well-written resume bullet + an optimized LinkedIn profile reinforce each other. A recruiter who checks one and finds the others consistent and specific trusts all three more.</p>' },
      ]
    },
    {
      id: 'linkedin', navLabel: 'LinkedIn & Headline',
      tag: 'Module 2', title: 'The LinkedIn Headline Formula',
      lede: 'Recruiters search by keyword, not job title alone. Use three searchable slots: [Current Role / Domain] | Building [Tech Stack] | [Key Achievement or Value Prop].',
      blocks: [
        { type:'examplePair', badLabel:'Generic student headline', goodLabel:'Formula headline',
          badBubble:'Student at XYZ College', badWhy:'<b>Why it fails:</b> zero keywords, zero specialization, zero achievement. A recruiter searching "Java" or "backend" will never surface this profile.',
          goodBubble:'Backend Engineer | Building Java, Microservices, AWS | Built systems handling 10k daily users', goodWhy:'<b>Why it works:</b> every segment is a searchable keyword, and the achievement makes it memorable instantly.' },
        { type:'examplePair', badLabel:'Passive job-seeker headline', goodLabel:'Data-focused formula headline',
          badBubble:'Software Engineer looking for opportunities', badWhy:'<b>Why it fails:</b> "looking for opportunities" is about your need, not your value.',
          goodBubble:'Data Analyst | SQL, Python, Tableau | Cut reporting time from 3 days to 4 hours for a 12-person team', goodWhy:'<b>Why it works:</b> a concrete before/after number makes the value tangible instantly.' },
        { type:'infoCard', title:'The "About" Section: 4 Pillars', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">1</div><div><h3>The Hook</h3><p>Open with why you build software — make it human, not a job description.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">2</div><div><h3>Your Toolkit</h3><p>List your core stack and problem-solving philosophy — specific, not generic.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">3</div><div><h3>Impact Over Duties</h3><p>"Reduced API latency by 40%" beats "Responsible for backend" every time.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">4</div><div><h3>Call to Action</h3><p>End with an invitation: "Open to discussing backend architecture or platform roles."</p></div></div>` },
        { type:'examplePair', badLabel:'The CV dump', goodLabel:'Hook → Toolkit → Impact → CTA',
          badBubble:'I am a Computer Science student at XYZ University. I have knowledge of Java, Python, and SQL. I am looking for internship opportunities. Please contact me if interested.', badWhy:'<b>Why it fails:</b> no hook, no personality, no proof of impact.',
          goodBubble:'I build software because I like turning messy, ambiguous problems into systems that just work. My toolkit: Python, Go, distributed systems, and a healthy obsession with reducing latency. Recently, I cut API response times by 40% on a project simulating 10k concurrent users. Open to discussing backend or platform engineering roles.', goodWhy:'<b>Why it works:</b> hits all four pillars in one flowing paragraph.' },
        { type:'table', headers:['Platform','What belongs here'], rows:[
          ['LinkedIn','Career narrative, achievements, industry insights'],
          ['GitHub','Code quality, project depth, collaboration'],
          ['Medium / blog','Technical breakdowns — "How I solved X using Y"'],
          ['Instagram / Twitter','Keep personal separate — audit privacy settings'],
        ] },
        { type:'infoCard', title:'Engagement Without Burnout: The Comment-First Approach', html:'<p class="card-note">You don\'t need to publish articles daily. Leave thoughtful comments on posts by people you admire — one smart comment can outperform a mediocre post. Add a perspective, not just "Great post!"; ask a genuine follow-up question; share a related lesson from your own work.</p>' },
        { type:'examplePair', badLabel:'The empty comment', goodLabel:'The perspective comment',
          badBubble:'Great post! Very insightful 👍', badWhy:'<b>Why it fails:</b> could be posted on literally any content ever published — proves you read the headline, not the post.',
          goodBubble:'This mirrors what we hit scaling our checkout service last year — curious how you handled cache invalidation across regions? We ended up eating some stale-read bugs before landing on a TTL-based approach.', goodWhy:'<b>Why it works:</b> adds a real experience, asks a specific question, and signals genuine hands-on knowledge.' },
        { type:'examplePair', badLabel:'The self-promotion comment', goodLabel:'The lesson-sharing comment',
          badBubble:'Nice! I also write about this on my blog, check it out: [link]', badWhy:'<b>Why it fails:</b> hijacks someone else\'s post to promote yourself — reads as opportunistic, not engaged.',
          goodBubble:'Learned this the hard way on a side project — assumed the cache would just invalidate itself and shipped a nasty bug to prod. Would love to know if you hit any edge cases with concurrent writes.', goodWhy:'<b>Why it works:</b> shares a real lesson without self-promoting, and the follow-up question invites a genuine reply.' },
      ]
    },
    {
      id: 'resume', navLabel: 'Resume Architecture',
      tag: 'Module 3', title: 'ATS-Ready, Impact-Driven Resumes',
      lede: 'ATS parses text into keywords — it doesn\'t auto-reject you, but bad formatting can mangle what a human recruiter eventually sees. The real work is turning duties into measurable outcomes using the XYZ formula: "Accomplished [X], as measured by [Y], by doing [Z]."',
      blocks: [
        { type:'infoCard', title:'Formatting Rules', html:`<p class="card-note">Single-column layout, no photo, standard fonts (Arial 11pt / Times New Roman 12pt), plain visible URLs, submit as PDF, no skill-rating bars or multi-color text. Section order: Header → Summary → Experience → Projects → Skills → Education.</p>` },
        { type:'examplePair', badLabel:'Weak — task list', goodLabel:'Strong — XYZ formula',
          badBubble:'Responsible for building backend APIs using Node.js.', badWhy:'<b>Why it fails:</b> describes a duty, not an outcome.',
          goodBubble:'Engineered 12 RESTful API endpoints using Node.js/Express, reducing response times by 35% for 5,000+ daily requests.', goodWhy:'<b>Why it works:</b> strong verb + specific tool + measurable outcome.' },
        { type:'examplePair', badLabel:'Weak — frontend duty list', goodLabel:'Strong — frontend with scope',
          badBubble:'Helped with the frontend of the team\'s dashboard project.', badWhy:'<b>Why it fails:</b> "helped with" is passive and vague — no tech named, no outcome measured.',
          goodBubble:'Built a React dashboard consumed by 40+ internal users daily, cutting manual reporting time from 3 hours to 15 minutes per week.', goodWhy:'<b>Why it works:</b> names the tech, the audience size, and a concrete time-saved metric.' },
        { type:'infoCard', title:'Estimating Impact When You Have No Numbers: 4 Proxies', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">1</div><div><h3>Test Coverage %</h3><p>If you added tests, estimate the coverage increase — e.g., "Increased unit test coverage from 40% to 78%."</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">2</div><div><h3>Latency / Load Time</h3><p>Before/after load times are easy to measure locally. Run benchmarks and quote them.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">3</div><div><h3>Team / Scale Context</h3><p>Mention team size, simulated user load, or lines of code refactored as scale indicators.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">4</div><div><h3>Relative Improvement</h3><p>A percentage change, even estimated, beats a vague claim. "Reduced build time by ~40%" is fair.</p></div></div>` },
        { type:'examplePair', badLabel:'Fabricated precision', goodLabel:'Honest, labeled estimate',
          badBubble:'Improved application performance by 47.3%.', badWhy:'<b>Why it fails:</b> a number this precise implies rigorous measurement — if asked "how did you measure that?" and you can\'t answer, it damages your credibility on everything else in the resume.',
          goodBubble:'Estimated ~30–40% faster page loads based on local before/after benchmarking with Chrome DevTools.', goodWhy:'<b>Why it works:</b> the range and the method are both honest — defensible in an interview, and still far more compelling than no number at all.' },
        { type:'tierCallout',
          beginner:'No real numbers yet? Use the 4 proxies above — test coverage, latency, scale context, or relative improvement.',
          experienced:'A suspiciously precise, unexplained number ("47.3% improvement") damages credibility if an interviewer asks how you measured it. Keep your numbers defensible.' },
        { type:'infoCard', title:'The Modular Cover Letter', html:'<p class="card-note">Swap only three pieces per application — everything else stays: <b>1) The Hook</b> (name the role and company specifically), <b>2) The Proof Block</b> (top 2 bullets matched to the job description + 3 keywords), <b>3) Call to Action</b> (request a meeting, share your portfolio). Total tailoring time: under 5 minutes.</p>' },
      ]
    },
    {
      id: 'portfolio', navLabel: 'GitHub & Blogging',
      tag: 'Module 4', title: 'GitHub as a Living Portfolio',
      lede: 'A green contribution graph isn\'t enough. Recruiters want to see how you think — a well-documented project beats ten empty repos.',
      blocks: [
        { type:'examplePair', badLabel:'The one-liner README', goodLabel:'The landing-page README',
          badBubble:'This is a project I made for my course. It uses Python and does some stuff with data.', badWhy:'<b>Why it fails:</b> no problem statement, no setup steps, no visuals.',
          goodBubble:'## Problem\nRetail teams manually reconcile inventory across 3 warehouses, taking 2+ hours/day.\n\n## What it does\nSyncs inventory in real time using a Kafka event pipeline.\n\n## Setup\n1. clone repo  2. docker-compose up  3. visit localhost:3000', goodWhy:'<b>Why it works:</b> a stranger understands the problem, the solution, and how to run it in under 30 seconds.' },
        { type:'ruleCard', letter:'1', title:'Pin 3–6 Strategic Repos', body:'Curate repos that tell a coherent story about your skills — not just class assignments.' },
        { type:'ruleCard', letter:'2', title:'Technical Blogging', body:'"How I solved X using Y", "Lessons from building Z", or a concept breakdown — cross-link from LinkedIn and GitHub so credibility compounds across channels.' },
      ]
    },
    {
      id: 'practice', navLabel: 'Practice Tools',
      tag: 'Live Tools · Self-Paced', title: 'Headline Builder & Bullet Inspector',
      lede: 'These tools run entirely on your own screen — no on-camera volunteering required. Build and check your own material at your own pace, then bring questions to the group discussion.',
      blocks: [
        { type:'builder', id:'headline', fields:[
            {id:'role', label:'Current Role / Domain', placeholder:'e.g. Backend Engineer'},
            {id:'stack', label:'Tech Stack / Specialization', placeholder:'e.g. Java, Microservices, AWS'},
            {id:'achieve', label:'Key Achievement / Value Prop', placeholder:'e.g. Built systems handling 10k daily users'},
          ],
          previewTemplate:'{{role|[Role]}} | Building {{stack|[Stack]}} | {{achieve|[Achievement]}}',
          previewEmpty:'Your headline will appear here as you type...',
          checks:[
            {label:'Role is specific, not passive', test:{type:'excludesAny', field:'role', values:['student','looking for','seeking opportunities','aspiring','fresher']}, passText:'Reads as a real title, not a job-seeker label.', failText:'Avoid words like "student" or "looking for" — state your role directly.', neutralText:'Start typing to check.'},
            {label:'Stack is filled in', test:{type:'notEmpty', field:'stack'}, passText:'Gives recruiters searchable keywords.', neutralText:'Add at least one specific technology or domain.'},
            {label:'Achievement has a number', test:{type:'hasNumber', field:'achieve'}, passText:'Concrete and memorable.', failText:'Add a metric — even an estimate beats a vague claim.', neutralText:'Start typing to check.'},
          ]
        },
        { type:'builder', id:'bullet', fields:[
            {id:'bullet', label:'Paste a Resume Bullet', placeholder:'e.g. Responsible for building backend APIs using Node.js.'},
          ],
          previewTemplate:'{{bullet}}',
          previewEmpty:'Paste a bullet above — it checks live against the XYZ formula.',
          checks:[
            {label:'Starts with a strong action verb', test:{type:'excludesAny', field:'bullet', values:['responsible for','worked on','helped with','assisted in','in charge of','duties included']}, passText:'No passive/weak starter phrase detected.', failText:'Replace weak phrases like "responsible for" with a strong verb: Engineered, Reduced, Built, Led.', neutralText:'Start typing to check.'},
            {label:'Includes a measurable outcome', test:{type:'hasNumber', field:'bullet'}, passText:'Contains a number — concrete and credible.', failText:'No number found — add a metric, even an honest estimate.', neutralText:'Start typing to check.'},
            {label:'Under ~30 words', test:{type:'maxWords', field:'bullet', value:30}, passText:'Scannable in one line or two.', failText:'Trim it — a bullet this long loses the reader before the outcome.', neutralText:'Start typing to check.'},
          ]
        },
        { type:'checklist', id:'selfaudit', tasks:[
            {title:'Headline follows the formula', body:'Role | Stack | Achievement — all three slots, all specific.'},
            {title:'About section has a hook, toolkit, impact, and CTA', body:'All four pillars present in one flowing paragraph.'},
            {title:'3–6 pinned repos tell one coherent story', body:'Not just class assignments — a specialization is visible.'},
            {title:'At least one README reads like a product page', body:'Problem statement, what it does, setup steps.'},
            {title:'Resume is single-column, plain text, PDF', body:'No skill bars, no photo, no multi-color text.'},
          ]
        },
      ]
    },
    {
      id: 'assignment', navLabel: 'Action Assignment',
      tag: 'Due Before Session 2', title: 'Your Action Assignment',
      lede: 'Complete before the next session — bring your updated resume and profile links to discuss.',
      blocks: [
        { type:'checklist', id:'assign1', tasks:[
            {title:'Rewrite Your LinkedIn Headline', body:'Use the formula: Role | Stack | Achievement.'},
            {title:'Rewrite 3 Resume Bullets', body:'Apply the XYZ formula — include a real or honestly estimated metric in each.'},
            {title:'Upgrade One README', body:'Add a problem statement, setup steps, and (if possible) a demo GIF to a pinned repo.'},
            {title:'Draft a Modular Cover Letter', body:'A 3-paragraph template you can customize for any application in under 5 minutes.'},
          ]
        },
      ]
    },
  ]
};
