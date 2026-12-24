/* =========================================================
   Session 6 — Career Trajectory, Mentorship & Graduation
   Full depth from Cohort 2 Session 10 (Long-Term Career
   Trajectory, Mentorship & Series Graduation). Edit THIS
   file to change content.
   ========================================================= */
const SESSION_DATA = {
  cohortName: 'GeeksForGeeks Soft Skill Cohort - 3',
  sessionLabel: 'Session 6 of 6',
  eyebrow: 'PHASE 4: LONG-TERM CAREER SUCCESS · SESSION 6 OF 6',
  title: 'Career Trajectory, Mentorship & Graduation',

  modules: [
    {
      id: 'trajectory', navLabel: 'IC vs. Management',
      tag: 'Module 1', title: 'Navigating Career Trajectories',
      lede: 'Engineers face a decision point: continuing on the Individual Contributor (IC) path, or transitioning into Engineering Management (EM). Management is a career change, not a promotion.',
      blocks: [
        { type:'infoCard', title:'The Dual-Ladder Track', html:`<div class="bubble">IC Track:  Senior Engineer → Staff Engineer → Principal Engineer → Distinguished Engineer
EM Track:  Tech Lead → Engineering Manager → Director of Engineering → VP / CTO</div>` },
        { type:'table', headers:['Metric','Individual Contributor (Staff+)','Engineering Management (EM+)'], rows:[
          ['Primary Currency','Technical depth, system design, architectural standards.','People development, operational velocity, team alignment.'],
          ['Daily Activity','Prototyping, RFCs, code reviews, technical strategy.','1:1s, hiring, performance reviews, cross-functional roadmapping.'],
          ['Core Skill Needed','Influence without authority.','Empathy, organizational strategy, conflict resolution.'],
        ] },
        { type:'tierCallout',
          beginner:'You don\'t need to decide now. Treat early-career years as data-gathering: notice whether you energize from solving a hard technical problem alone, or from unblocking and developing other people.',
          experienced:'If you\'re approaching this decision point, talk to people one level up on both tracks before committing — the day-to-day is more different than the title ladder suggests.' },
      ]
    },
    {
      id: 'mentorship', navLabel: 'Mentorship Flywheel',
      tag: 'Module 2', title: 'The Mentorship & Network Flywheel',
      lede: 'Cold-messaging executives with "will you be my mentor?" rarely works. Effective mentorship grows organically from low-friction interactions — and mentorship is a two-way flywheel.',
      blocks: [
        { type:'ruleCard', letter:'1', title:'Ask a Specific Question', body:'Reach out with a well-researched, hyper-specific question regarding a problem you are actively solving.' },
        { type:'ruleCard', letter:'2', title:'Execute and Report Back', body:'Apply their advice, measure the outcome, and send a concise update thanking them for the impact.' },
        { type:'ruleCard', letter:'3', title:'Establish Continuity', body:'Once value and intent are proven, request periodic quarterly check-ins.' },
        { type:'infoCard', title:'Becoming a Mentor', html:'<p class="card-note">Teaching others consolidates your own technical foundation and expands your leadership footprint across platforms like Topmate or internal engineering communities.</p>' },
      ]
    },
    {
      id: 'learning', navLabel: 'Continuous Learning',
      tag: 'Module 3', title: 'Staying Relevant in the AI Era',
      lede: 'Technologies change rapidly, but foundational engineering principles remain durable.',
      blocks: [
        { type:'infoCard', title:'The Learning Stack', html:`<div class="bubble">Core CS Foundations (Data Structures, System Design, Concurrency)
        ↓
Domain Specialization (Distributed Systems, Cloud Native)
        ↓
Emerging Paradigms (AI Engineering, LLM Orchestration, RAG)</div>` },
        { type:'infoCard', title:'The 70/20/10 Rule for Career Growth', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">70%</div><div><h3>Deepen Mastery</h3><p>In your current day-to-day stack.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">20%</div><div><h3>Adjacent Technologies</h3><p>Used by neighboring teams.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">10%</div><div><h3>Forward-Looking Research</h3><p>e.g. AI integration, new runtime frameworks.</p></div></div>` },
      ]
    },
    {
      id: 'roadmap', navLabel: '90-Day Roadmap',
      tag: 'Live Workshop', title: 'The 90-Day Career Roadmap Builder',
      lede: 'Build your personalized post-cohort execution plan across three 30-day horizons. Default items are pre-filled from the curriculum — check them off, remove what doesn\'t apply, and add your own.',
      blocks: [
        { type:'kanban', columns:[
            { label:'Days 1–30', range:'Foundation & Positioning', items:[
              'Refine resume, LinkedIn profile, and technical portfolio',
              'Establish a consistent rhythm for technical writing or public code contributions',
              'Implement the BLUF communication framework in daily workplace interactions',
            ]},
            { label:'Days 31–60', range:'Active Networking & Applications', items:[
              'Initiate benchmark compensation research across target roles',
              'Practice high-impact Q&A and the 3-part pitch for interviews',
              'Connect with 3 potential mentors or peers in your target domain',
            ]},
            { label:'Days 61–90', range:'Ownership & Advancement', items:[
              'Execute an unassigned high-value contribution at work (RFC, docs, process fix)',
              'Present a 3-option recommendation during a key team decision',
              'Conduct a quarterly review of your technical learning goals',
            ]},
          ] },
      ]
    },
    {
      id: 'graduation', navLabel: 'Series Graduation',
      tag: 'Series Graduation', title: 'Cohort Graduation',
      lede: 'Six sessions, every phase of the series, now complete.',
      blocks: [
        { type:'checklist', id:'phases', tasks:[
            {title:'Phase 1: Personal Branding & First Impressions', body:'Sessions 1–2 — profile, resume, outbound, and interview presence.'},
            {title:'Phase 2: Technical Interview Mastery', body:'Session 3 — storytelling, trade-offs, and behavioral frameworks.'},
            {title:'Phase 3: Closing the Loop', body:'Session 4 — pitch, closing Q&A, compensation, and workplace communication.'},
            {title:'Phase 4: Long-Term Career Success', body:'Sessions 5–6 — ownership, managing up, trajectory, and mentorship.'},
          ]
        },
        { type:'infoCard', title:'Closing Words', html:'<p class="card-note" style="font-style:italic; font-size:14px;">"Technical capability gets you into the room; execution, communication, and ownership determine how far you go. Continue building, stay curious, and keep taking full ownership of your trajectory."</p>' },
      ]
    },
  ]
};
