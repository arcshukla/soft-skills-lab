/* =========================================================
   Session 4 — Closing the Loop: Interviews, Comp & Workplace Comms
   Condensed from Cohort 2 Sessions 7 (Advanced Interview
   Dynamics) & 8 (Workplace Etiquette & Professional
   Communication). Edit THIS file to change content.
   ========================================================= */
const SESSION_DATA = {
  cohortName: 'GeeksForGeeks Soft Skill Cohort - 3',
  sessionLabel: 'Session 4 of 6',
  eyebrow: 'PHASE 3: CLOSING THE LOOP · SESSION 4 OF 6',
  title: 'Closing the Loop: Interviews, Comp & Workplace Comms',

  modules: [
    {
      id: 'pitch', navLabel: '"Why Hire You?"',
      tag: 'Module 1', title: 'Mastering "Why Should We Hire You?"',
      lede: 'Candidates default to generic soft skills ("hard-working, passionate") or repeat their resume. The fix: a tailored Intersection Pitch — the overlay of your technical capability, domain interest, and immediate ability to solve their active pain point.',
      blocks: [
        { type:'infoCard', title:'The 3-Part Pitch Formula', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">1</div><div><h3>Technical Fit</h3><p>"I bring X years of experience in [core tech stack/system scale]..."</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">2</div><div><h3>Immediate Value</h3><p>"...which directly matches your team's current focus on [specific problem/project]..."</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">3</div><div><h3>Growth Alignment</h3><p>"...and I thrive in environments scaling [company domain/culture]."</p></div></div>` },
        { type:'tierCallout',
          beginner:'No prior team or company experience to name in "Immediate Value"? Use a coursework or personal project that maps to a problem the role description names.',
          experienced:'The common miss at this level is staying generic in step 2. Name the actual problem from the job post or the company\'s engineering blog, not a generic domain.' },
        { type:'builder', id:'pitch', fields:[
            {id:'fit', label:'Technical Fit', placeholder:'e.g. I bring 4 years of experience in distributed systems...'},
            {id:'value', label:'Immediate Value', placeholder:'...which directly matches your team\'s current focus on...'},
            {id:'growth', label:'Growth Alignment', placeholder:'...and I thrive in environments scaling...'},
          ],
          previewTemplate:'{{fit|[Technical Fit]}} {{value|[Immediate Value]}} {{growth|[Growth Alignment]}}',
          previewEmpty:'Your pitch will assemble here as you type...',
          checks:[
            {label:'Technical Fit has a concrete marker', test:{type:'hasNumber', field:'fit'}, passText:'A number (years, scale) makes this concrete.', failText:'Add a number — years of experience, scale, or team size.', neutralText:'Start typing to check.'},
            {label:'Immediate Value references THEM', test:{type:'includesAny', field:'value', values:['team','your','project','focus']}, passText:'Ties directly to their team or project.', failText:'Reference their specific team, project, or focus — not just your own skills.', neutralText:'Start typing to check.'},
            {label:'Growth Alignment is present', test:{type:'notEmpty', field:'growth'}, passText:'Closes the pitch with genuine domain or culture alignment.', neutralText:'Start typing to check.'},
          ]
        },
      ]
    },
    {
      id: 'qa', navLabel: 'Closing Q&A',
      tag: 'Module 2', title: 'Asking Smart Questions at the End',
      lede: 'Standard questions like "What does a day look like?" waste airtime. Closing questions should demonstrate business acumen and architectural curiosity.',
      blocks: [
        { type:'vault', items:[
            {category:'Culture', q:'"What\'s the balance between shipping new features quickly vs. refactoring technical debt?"', a:'<b>Why it works:</b> shows you understand real-world engineering realities and care about long-term codebase health.'},
            {category:'Architecture', q:'"What is the biggest operational bottleneck your team faced during the last high-traffic period?"', a:'<b>Why it works:</b> demonstrates system-level thinking and positions you as a peer ready to help solve real scaling challenges.'},
            {category:'Success metrics', q:'"If I\'m hired, what does success look like in the first 90 days?"', a:'<b>Why it works:</b> signals an immediate focus on delivery, ownership, and measurable performance.'},
            {category:'Safety net', q:'"Is there any skill or topic we discussed today you\'d like me to elaborate on?"', a:'<b>Why it works:</b> gives you a final chance to address hidden hesitation before the interviewer submits their score.'},
          ] },
      ]
    },
    {
      id: 'comp', navLabel: 'Compensation',
      tag: 'Module 3', title: 'Salary & Compensation Basics',
      lede: 'Lock into a specific number too early and you cap your leverage. Use market-backed range anchoring instead.',
      blocks: [
        { type:'ruleCard', letter:'A', title:'Defer Rigid Numbers Early', body:'Locking into a specific salary before understanding the full role scope — or before they fall in love with your profile — caps your leverage.' },
        { type:'infoCard', title:'Range-Anchoring Script', html:'<div class="bubble">"Based on market benchmarks for a [Target Title] role at this scale, I\'m seeing ranges between [X] and [Y]. My primary focus right now is finding the right technical fit, and I\'m open to discussing the total package once we agree there\'s a strong mutual fit."</div>' },
      ]
    },
    {
      id: 'workplace', navLabel: 'Workplace Comms',
      tag: 'Module 4', title: 'The Communication Matrix & BLUF Updates',
      lede: 'As you scale, your impact is measured by how clearly you align stakeholders and eliminate ambiguity — not just by the code you ship. Match the channel to the complexity of the message.',
      blocks: [
        { type:'table', headers:['Channel','Best used for','Avoid'], rows:[
          ['Async chat','Quick blocking queries, status pings, informal alignment','Multi-page proposals, conflict-heavy feedback in open channels'],
          ['Doc / Email','Strategic updates, RFCs, formal decisions','Fragmented threads that force back-and-forth replies'],
          ['1:1 / Live sync','Complex alignment, delicate feedback','Meetings with no pre-shared agenda or outcome goal'],
        ] },
        { type:'infoCard', title:'A BLUF (Bottom Line Up Front) Status Update — Example', html:`<div class="bubble">Project Update: Auth Module Migration
Done: Completed JWT token validation logic; test coverage now at 92%.
In Progress: Integrating DB schema updates; targeting staging by Thursday EOD.
Blocker: Awaiting security audit approval (Ticket #1234). If unblocked by tomorrow 2 PM, we stay on schedule.</div><p class="card-note" style="margin-top:10px;">Managers hate being surprised by missed deadlines — flagging blockers before they cause a delay positions you as proactive, not a passive task-follower.</p>` },
        { type:'builder', id:'bluf', fields:[
            {id:'project', label:'Project Name', placeholder:'e.g. Auth Module Migration'},
            {id:'done', label:'Done (with metrics/links)', placeholder:'What was completed?'},
            {id:'progress', label:'In Progress (with ETA)', placeholder:'What\'s underway, and by when?'},
            {id:'blocker', label:'Blocker or Risk (with action needed)', placeholder:'What\'s blocking you, and what\'s needed to clear it?'},
          ],
          previewTemplate:'Project Update: {{project|[Project Name]}}\n\nDone: {{done|[what was completed]}}\nIn Progress: {{progress|[what\'s underway]}}\nBlocker: {{blocker|[what\'s blocking, and what\'s needed]}}',
          previewEmpty:'Your status update will assemble here as you type...',
          checks:[
            {label:'Done includes a metric', test:{type:'hasNumber', field:'done'}, passText:'A number or % makes this verifiable.', failText:'Add a number — test coverage, count, or a link.', neutralText:'Start typing to check.'},
            {label:'In Progress has an ETA', test:{type:'includesAny', field:'progress', values:['by','eta','monday','tuesday','wednesday','thursday','friday','eod','am','pm','tomorrow','week','today']}, passText:'A timeframe is visible.', failText:'Add a day or deadline — "soon" isn\'t an ETA.', neutralText:'Start typing to check.'},
            {label:'Blocker names the action needed', test:{type:'includesAny', field:'blocker', values:['if','once','need','pending','waiting on','approval','awaiting','requires','unblock']}, passText:'Clear on what would unblock this.', failText:'State what specifically would clear this blocker, and by when.', neutralText:'Start typing to check.'},
          ]
        },
        { type:'ruleCard', letter:'B', title:'Disagree and Commit — Separate the Person From the System', body:'"I agree with the goal of reducing latency here. My concern with Option A is the database write-load during peak hours. What if we evaluated Option B to offload reads to a cache instead?"' },
      ]
    },
    {
      id: 'dilemmas', navLabel: 'Workplace Dilemmas',
      tag: 'Low-Pressure Interactive · Self-Select', title: '3 Real Workplace Dilemmas',
      lede: 'Pick the option you\'d choose, then see the reasoning instantly — no live calling-out, no camera.',
      blocks: [
        { type:'dilemma', scenario:'A peer sends a Slack message at 7:00 PM on Friday: "Hey, can you review this PR real quick?" It is not a production-outage emergency.', options:[
            {text:'Ignore it completely until Monday morning.', verdict:'warn', reveal:'Workable, but a short acknowledgment costs nothing and avoids looking unresponsive.'},
            {text:'Drop everything and review it immediately to look like a team player.', verdict:'bad', reveal:'Trains your team to expect weekend responses — erodes your own boundaries over time.'},
            {text:'Send a quick scheduled reply: "Settling down for the weekend, but I\'ll make this my first priority Monday at 9 AM."', verdict:'good', reveal:'Setting healthy boundaries with clear expectations builds trust without causing friction.'},
          ] },
        { type:'dilemma', scenario:'Mid-sprint, your product manager asks you to add "one small extra feature" without updating the sprint timeline.', options:[
            {text:'Agree quietly and work late to finish it all.', verdict:'bad', reveal:'Normalizes scope creep and hides the real cost from stakeholders who need to see it.'},
            {text:'Refuse flatly and cite sprint policy.', verdict:'warn', reveal:'Technically defensible, but reads as inflexible and damages the working relationship.'},
            {text:'Offer a trade-off: "We can add this — which current feature should we push to next sprint to make room?"', verdict:'good', reveal:'Frames scope creep as a resource trade-off, educating stakeholders on capacity limits while staying collaborative.'},
          ] },
        { type:'dilemma', scenario:'In a group channel, a senior colleague mistakenly blames your code for a bug actually caused by an upstream service failure.', options:[
            {text:'Reply sharply in the main channel with logs proving it wasn\'t your fault.', verdict:'warn', reveal:'The facts may be right, but a sharp public tone reads as defensive rather than collaborative.'},
            {text:'Say nothing and fix it yourself anyway.', verdict:'bad', reveal:'Lets inaccurate attribution stand, which can quietly affect how your work is perceived later.'},
            {text:'Thread a calm, factual note with logs: "Looked into the trace — the error is from the upstream service call. I\'ve notified the team."', verdict:'good', reveal:'Factual, non-defensive problem-solving restores accurate attribution while showing professional maturity.'},
          ] },
      ]
    },
    {
      id: 'assignment', navLabel: 'Action Assignment',
      tag: 'Due Before Session 5', title: 'Your Action Assignment',
      lede: 'Three tasks spanning closing-loop interview skills and workplace communication habits.',
      blocks: [
        { type:'checklist', id:'assign4', tasks:[
            {title:'Write Your 3-Part "Why Hire You" Pitch', body:'Targeting a specific company and role — not a generic version.'},
            {title:'Pick 3 Closing Questions', body:'Memorize them from the vault above for your next real interview.'},
            {title:'Draft a BLUF Status Update', body:'For your current project or personal study milestone — Done / In Progress / Blockers.'},
          ]
        },
      ]
    },
  ]
};
