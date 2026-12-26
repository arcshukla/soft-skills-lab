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
        { type:'table', headers:['A typical Tuesday','Staff Engineer (IC)','Engineering Manager'], rows:[
          ['Morning','Deep work on an RFC for a cross-team caching change','Three back-to-back 1:1s, one about a teammate\'s burnout'],
          ['Midday','Reviewing a risky design, pairing on a hard bug','Hiring panel debrief, then roadmap sync with product'],
          ['Afternoon','Prototype to test a scaling assumption','Writing a promotion case, unblocking a dependency with another team'],
          ['What "done" looks like','A decision others can build on, backed by evidence','A team that ships predictably and keeps growing'],
        ] },
        { type:'examplePair', badLabel:'Choosing management for the wrong reason', goodLabel:'Choosing with evidence',
          badBubble:'I will go into management because it is the next promotion, and ICs do not get paid as much anyway.', badWhy:'<b>Why it fails:</b> it treats management as a bigger version of the same job, and the pay claim is often untrue at senior IC levels.',
          goodBubble:'I led a small project last year and noticed I enjoyed unblocking teammates and aligning with product more than writing the code. Before I commit, I am shadowing a manager for a quarter and taking on a tech lead role to test the fit.', goodWhy:'<b>Why it works:</b> it is based on observed energy, and it tests the choice cheaply before committing.' },
        { type:'examplePair', badLabel:'Interview answer with no direction', goodLabel:'Interview answer with a growth story',
          badBubble:'Interviewer: "Do you see yourself as a manager?" — "Honestly, I will do whatever the company needs."', badWhy:'<b>Why it fails:</b> sounds passive and gives the interviewer nothing to remember.',
          goodBubble:'"Right now I am focused on deepening my technical judgment — I want to lead designs and mentor newer engineers. I will decide on management once I have tried leading a project end to end, which I would like to do here."', goodWhy:'<b>Why it works:</b> shows self-awareness, a concrete next step, and ties it to the role.' },
        { type:'accordion', items:[
            {tag:'Myth', q:'"The IC track is a dead end."', a:'<b>Reality:</b> Staff, Principal, and Distinguished roles exist precisely so strong engineers can keep growing in scope and pay without managing people. They require influence, writing, and judgment more than more code.'},
            {tag:'Myth', q:'"Managers stop being technical."', a:'<b>Reality:</b> they stay technically informed, but their output shifts from code to decisions, hiring, and team health. Plan for less hands-on time, and for a different kind of satisfaction.'},
            {tag:'Myth', q:'"If I try management and dislike it, I am stuck."', a:'<b>Reality:</b> moving back is common, and many strong leaders alternate. Treat a first management stint as an experiment, and agree on the path back with your manager before you start.'},
            {tag:'Middle path', q:'"Tech Lead" is a safe way to test both.', a:'<b>Reality:</b> a tech lead owns design and delivery for a team without full people-management duties. It shows you whether you enjoy coordinating, mentoring, and deciding.'},
          ] },
        { type:'dilemma', scenario:'Your manager offers you the team lead role. It brings a title change, but you have never managed people and you enjoy hands-on engineering.', options:[
            {text:'Accept immediately because turning down a promotion looks bad.', verdict:'warn', reveal:'Understandable, but it commits you before you know whether you will enjoy it.'},
            {text:'Decline because you only want to code.', verdict:'warn', reveal:'A fair answer, but a flat no closes doors you may want open later.'},
            {text:'Say you are interested, ask what the day-to-day and the path back look like, and propose a six-month trial as tech lead first.', verdict:'good', reveal:'Treats the offer as an experiment, gets clarity, and keeps both paths open.'},
          ] },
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
        { type:'examplePair', badLabel:'The cold "be my mentor" message', goodLabel:'A specific, researched question',
          badBubble:'Hi, I admire your work. Will you be my mentor?', badWhy:'<b>Why it fails:</b> asks for an open-ended commitment from a stranger, and gives them no easy way to say yes.',
          goodBubble:'Hi Ravi, I read your post on moving to event-driven checkout. I am building something similar and chose a queue over direct calls to avoid blocking on email failures. Did you hit any issues with duplicate events? A two-line answer would help a lot. Thank you!', goodWhy:'<b>Why it works:</b> shows you did the reading, asks one specific question, and takes under a minute to answer.' },
        { type:'examplePair', badLabel:'Silence after getting advice', goodLabel:'Executing and reporting back',
          badBubble:'(Gets advice, says thanks, and never contacts the person again.)', badWhy:'<b>Why it fails:</b> the mentor never learns whether their time helped, so there is no reason to continue.',
          goodBubble:'Hi Ravi, quick update. I added idempotency keys as you suggested, and duplicate orders dropped to zero in load tests. Thank you — it saved me a lot of debugging. If I may, I would love to check in again next quarter.', goodWhy:'<b>Why it works:</b> shows impact, thanks them with specifics, and proposes light continuity.' },
        { type:'builder', id:'mentorask', fields:[
            {id:'name', label:'Who are you writing to?', placeholder:'e.g. Ravi'},
            {id:'context', label:'What of theirs did you read or learn from?', placeholder:'e.g. your post on event-driven checkout'},
            {id:'problem', label:'The problem you are working on', placeholder:'e.g. avoiding duplicate events in my order service'},
            {id:'ask', label:'Your one specific question', placeholder:'e.g. Did you hit duplicate events, and how did you handle them?'},
          ],
          previewTemplate:'Hi {{name|[Name]}}, I read {{context|[what you read]}}. I am currently working on {{problem|[your problem]}}. {{ask|[Your specific question]}} A short reply would be hugely helpful. Thank you for your time!',
          previewEmpty:'Your outreach message will assemble here as you type...',
          checks:[
            {label:'Shows you did your homework', test:{type:'minLength', field:'context', value:15}, passText:'Specific context shows genuine interest.', failText:'Name the post, talk, or project you learned from.', neutralText:'Start typing to check.'},
            {label:'Asks one specific question', test:{type:'includesAny', field:'ask', values:['?']}, passText:'A single clear question is easy to answer.', failText:'Phrase your ask as one specific question.', neutralText:'Start typing to check.'},
            {label:'Does not ask for open-ended mentorship', test:{type:'excludesAny', field:'ask', values:['be my mentor','mentor me','guide me','career advice']}, passText:'The ask is small and answerable.', failText:'Replace the open-ended ask with a specific question.', neutralText:'Start typing to check.'},
          ]
        },
        { type:'accordion', items:[
            {tag:'Where to look', q:'Senior peers and tech leads in your own company', a:'Easiest start. Ask for a 20-minute chat about a specific design or decision they made.'},
            {tag:'Where to look', q:'College alumni and open-source maintainers', a:'Shared background or shared code gives you a natural opening. Comment on an issue or PR with a thoughtful contribution first.'},
            {tag:'Where to look', q:'Authors, speakers, and community leaders', a:'Engage with their work publicly before messaging, and keep the ask small.'},
            {tag:'If they do not reply', q:'What should I do?', a:'Wait a week, send one short and polite follow-up, then move on without taking it personally. People are busy, and a quiet reply is rarely a verdict on you.'},
          ] },
        { type:'dilemma', scenario:'A senior engineer gave you useful advice in a short chat two weeks ago, and you have not followed up since.', options:[
            {text:'Do nothing — you do not want to bother them.', verdict:'bad', reveal:'They never find out whether it helped, which ends the relationship before it starts.'},
            {text:'Ask them to be your long-term mentor.', verdict:'warn', reveal:'Too big a jump before value has been shown.'},
            {text:'Send a short update on what you applied and the result, thank them, and ask if a quarterly check-in would be okay.', verdict:'good', reveal:'Reports impact, shows respect for their time, and proposes a small next step.'},
          ] },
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
        { type:'table', headers:['Profile','70% Deepen','20% Adjacent','10% Forward-looking'], rows:[
          ['Backend engineer','Java, Spring, PostgreSQL performance','Kubernetes basics, observability','Building a small RAG service'],
          ['Data analyst','SQL, Python, dashboards','Data modelling, dbt','Using LLMs to explain anomalies'],
          ['Final-year student','DSA and one core project','Cloud deployment, CI/CD','Prompting and evaluating AI tools'],
          ['Frontend engineer','React, performance, accessibility','Backend APIs and testing','Edge rendering, AI-assisted UI'],
        ] },
        { type:'examplePair', badLabel:'Chasing every trend', goodLabel:'A learning plan with a ratio',
          badBubble:'This month I am learning Rust, Kubernetes, three AI frameworks, and a new frontend library — I just try to keep up with everything.', badWhy:'<b>Why it fails:</b> breadth with no depth. Nothing gets finished, and nothing shows up in your work.',
          goodBubble:'Six hours a week: four on deepening my backend skills with a performance project at work, one on Kubernetes because the platform team uses it, and one building a small AI tool to understand what is changing.', goodWhy:'<b>Why it works:</b> mostly depth, a little adjacency, a little exploration, with each hour tied to a purpose.' },
        { type:'examplePair', badLabel:'Learning in private, no proof', goodLabel:'Learning in public',
          badBubble:'(Finishes three courses and tells no one.)', badWhy:'<b>Why it fails:</b> you cannot show what you learned, so recruiters and teammates cannot see it.',
          goodBubble:'"Spent a week adding a Redis cache to my order API. Latency fell from 420 ms to 180 ms. Biggest lesson: cache invalidation was harder than the cache. Code and notes here: [link]."', goodWhy:'<b>Why it works:</b> a real result, an honest lesson, and a link — it builds your brand while you learn.' },
        { type:'examplePair', badLabel:'Pasting AI output blindly', goodLabel:'Using AI as a fast, checked assistant',
          badBubble:'I asked the AI for the migration script and ran it on production.', badWhy:'<b>Why it fails:</b> unreviewed code can contain wrong assumptions, hallucinated dependencies, or destructive steps.',
          goodBubble:'I used the AI to draft the migration, then read every line, ran it on a staging copy, added a rollback step, and had a teammate review it before production.', goodWhy:'<b>Why it works:</b> AI speeds up the draft, while your judgment, tests, and review keep it safe.' },
        { type:'accordion', items:[
            {tag:'Evaluate', q:'How do I decide whether a new technology is worth learning?', a:'Ask four questions: <b>Does my team or target employer use it? Does it solve a problem I actually have? Does it build on a foundation I already know? Will it still matter in two years?</b> If you can say yes to two or more, put it in your 20% or 10% bucket.'},
            {tag:'Habit', q:'How do I find time?', a:'Block two fixed sessions a week on your calendar, even 45 minutes each. A small regular slot beats an occasional weekend marathon.'},
            {tag:'Depth', q:'How do I know I have learned something?', a:'You can build a small thing with it, explain it simply to a peer, and say when you would not use it.'},
          ] },
        { type:'builder', id:'learnplan', fields:[
            {id:'deep', label:'70% — What I will deepen', placeholder:'e.g. backend performance and database design'},
            {id:'adj', label:'20% — What adjacent skill I will add', placeholder:'e.g. Docker and CI/CD'},
            {id:'future', label:'10% — What I will explore', placeholder:'e.g. building a small AI-assisted tool'},
            {id:'hours', label:'Hours per week I can commit', placeholder:'e.g. 5'},
          ],
          previewTemplate:'Each week I will spend {{hours|[hours]}} hours learning: about 70% deepening {{deep|[core skill]}}, 20% on {{adj|[adjacent skill]}}, and 10% exploring {{future|[emerging area]}}.',
          previewEmpty:'Your learning plan will assemble here as you type...',
          checks:[
            {label:'Hours are a realistic number', test:{type:'hasNumber', field:'hours'}, passText:'A concrete weekly commitment.', failText:'Add the number of hours you can truly commit.', neutralText:'Start typing to check.'},
            {label:'All three buckets are filled', test:{type:'allFieldsFilled', fields:['deep','adj','future']}, passText:'A balanced plan.', failText:'Fill in all three buckets.', neutralText:'Start typing to check.'},
          ]
        },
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
            {title:'Phase 3: Closing the Loop', body:'Session 4 — pitch, closing questions, hard interview questions, and compensation.'},
            {title:'Phase 4: Long-Term Career Success', body:'Sessions 5–6 — ownership, managing up, workplace communication, trajectory, and mentorship.'},
          ]
        },
        { type:'infoCard', title:'Closing Words', html:'<p class="card-note" style="font-style:italic; font-size:14px;">"Technical capability gets you into the room; execution, communication, and ownership determine how far you go. Continue building, stay curious, and keep taking full ownership of your trajectory."</p>' },
      ]
    },
  ]
};
