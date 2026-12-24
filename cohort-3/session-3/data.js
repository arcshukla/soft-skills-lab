/* =========================================================
   Session 3 — Technical Storytelling & Behavioral Mastery
   Condensed from Cohort 2 Sessions 5 (Presenting Your Skills
   & Technical Storytelling) & 6 (Behavioral Interviews &
   Tough Questions). Edit THIS file to change content.
   ========================================================= */
const SESSION_DATA = {
  cohortName: 'GeeksForGeeks Soft Skill Cohort - 3',
  sessionLabel: 'Session 3 of 6',
  eyebrow: 'PHASE 2: TECHNICAL INTERVIEW MASTERY · SESSION 3 OF 6',
  title: 'Technical Storytelling & Behavioral Mastery',

  modules: [
    {
      id: 'storytelling', navLabel: 'Project Storytelling',
      tag: 'Module 1', title: 'The Anatomy of a High-Impact Project Story',
      lede: 'Engineers usually dive straight into implementation details and lose the interviewer in the weeds. Use the arc: Context → Constraint → Engineering Solution → Business Impact.',
      blocks: [
        { type:'tierCallout',
          beginner:'No big production project yet? This arc works just as well on a coursework or personal project — the "business context" can be the real-world problem the project solves, even at small scale.',
          experienced:'Watch for the opposite failure mode: assuming the interviewer already knows the stack and skipping straight to trade-offs. State the scale and constraint first, every time, even for a senior audience.' },
        { type:'ruleCard', letter:'A', title:'Start With Business Context & Scale, Not the Tech Stack', body:'"We needed to process 50k transactions/sec during sales without database deadlocks" instantly grounds your technical choices in a real, high-stakes problem.' },
        { type:'ruleCard', letter:'B', title:'State the Core Constraint Early', body:'Every project is easy without constraints. Highlighting one ("migrate live without downtime") demonstrates engineering maturity and risk management.' },
        { type:'infoCard', title:'The "ELI5 + Architecture" Formula', html:`<p class="card-note">When asked to explain a complex system: <b>Tier 1</b> — ground it in a non-technical analogy. <b>Tier 2</b> — connect the analogy back to the real system components.</p>`},
        { type:'table', headers:['Concept','Non-Technical Analogy','Technical Translation'], rows:[
          ['Circuit Breaker','An electrical fuse that flips to stop a power surge.','A wrapper around network calls that trips after N failures, failing fast to prevent cascading degradation.'],
          ['Sharding','Splitting a phone book into volumes (A–G, H–N, O–Z) instead of searching 1,000 pages at once.','Horizontal database distribution dividing datasets across nodes by a partition key.'],
        ] },
      ]
    },
    {
      id: 'tradeoffs', navLabel: 'Trade-Offs',
      tag: 'Module 2', title: 'Highlighting the "How" Over the "What"',
      lede: 'Never present your solution as the only option. Senior engineers are evaluated on how they evaluate trade-offs.',
      blocks: [
        { type:'infoCard', title:'The Trade-Off Script', html:`<div class="bubble">"When approaching [Problem], we considered Option A ([e.g., SQL for ACID compliance]) and Option B ([e.g., NoSQL for high-write speed]). We ultimately chose Option B because [key trade-off], accepting the trade-off of [consequence], which we mitigated by [safeguard]."</div>` },
        { type:'examplePair', badLabel:'Solution-only (no trade-offs)', goodLabel:'Trade-off framed',
          badBubble:'We used Kafka for the event pipeline and it worked great.', badWhy:'<b>Why it\'s weaker:</b> presents the choice as obvious — no evidence of evaluating alternatives or understanding the cost of the decision.',
          goodBubble:'We considered a simple polling approach versus an event-driven pipeline with Kafka. We chose Kafka because it handled our write-spike pattern far better, accepting added operational complexity, which we mitigated with a managed cluster.', goodWhy:'<b>Why it works:</b> names the alternative, the reason for the choice, and the accepted cost.' },
      ]
    },
    {
      id: 'behavioral', navLabel: 'STAR / CAR & Failure',
      tag: 'Module 3', title: 'The STAR/CAR Framework & Answering "Tell Me About a Time You Failed"',
      lede: 'Candidates spend 70% of their answer on Situation/Task, leaving only 30% for Action and Result — interviewers assess your personal problem-solving, not your team\'s backstory.',
      blocks: [
        { type:'infoCard', title:'The Golden Time Formula', html:`<div class="bubble">Situation &amp; Task  →  15–20% of time (set the stage briefly)
Action             →  60–65% of time (YOUR individual ownership)
Result             →  15–20% of time (quantifiable outcome + reflection)</div>` },
        { type:'infoCard', title:'The 4-Step Failure Response Framework', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">1</div><div><h3>The Real Failure</h3><p>A genuine technical or process oversight — never a fake failure like "I worked too hard."</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">2</div><div><h3>Immediate Mitigation</h3><p>What you did to fix the immediate problem without shifting blame.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">3</div><div><h3>Root Cause Analysis</h3><p>How you analyzed why it broke.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">4</div><div><h3>Permanent Prevention</h3><p>What process, test, or guardrail now prevents recurrence.</p></div></div>` },
        { type:'tierCallout',
          beginner:'If you don\'t have a workplace failure yet, a coursework or personal-project failure works — a missed deadline, a bug you shipped, a design you had to redo. The 4 steps matter more than the stakes.',
          experienced:'Resist picking your most dramatic failure. Interviewers weigh self-awareness and the prevention step far more than the severity of the original mistake.' },
      ]
    },
    {
      id: 'vault', navLabel: 'Scenario Vault',
      tag: 'Module 4', title: 'Conflict, Deadlines & Resume Gaps',
      lede: 'Browse the scenarios below at your own pace — each has a key focus area and a script to adapt, not memorize word-for-word.',
      blocks: [
        { type:'vault', items:[
            {category:'Conflict', q:'"Describe a disagreement with a manager or tech lead."', a:'<b>Strategy — Disagree and Commit:</b> "We disagreed on [architecture choice]. I gathered data/benchmarks on both options, presented the trade-offs, and once a decision was made, fully committed to executing it." Focus on data over emotion.'},
            {category:'Deadlines', q:'"How do you handle scope creep or tight, unrealistic deadlines?"', a:'<b>Strategy — Pragmatic Prioritization:</b> "I step back to evaluate scope vs. bandwidth, identify non-critical features for Phase 2, and present a prioritized roadmap with clear trade-offs." Shows you manage expectations instead of panicking.'},
            {category:'Resume gaps', q:'"How do you explain a gap on your resume?"', a:'<b>Strategy — Unapologetic Ownership:</b> "I took intentional time to [upskill / build a personal project]. During this period, I maintained my edge by [specific activity]." Frame it as deliberate growth, not passive down-time.'},
            {category:'Production bug', q:'"Tell me about a time you shipped code that broke production."', a:'Apply the 4-step failure framework: the real miss, immediate mitigation, root cause, and the guardrail you added so it can\'t recur.'},
            {category:'Teamwork', q:'"Describe a situation where you had to work with a difficult team member."', a:'Use the Golden Time Ratio — spend most of the answer on your own action (how you adapted communication or process), not on describing the other person.'},
          ] },
      ]
    },
    {
      id: 'practice', navLabel: 'Practice Tools',
      tag: 'Live Tools · Self-Paced', title: 'Project Pitch Builder & Story Timer',
      lede: 'Build your own pitch privately, then time yourself — no one is called on screen to present live.',
      blocks: [
        { type:'builder', id:'pitch', fields:[
            {id:'context', label:'Context & Scale', placeholder:'e.g. We needed to process 50k transactions/sec during sales...'},
            {id:'constraint', label:'The Constraint', placeholder:'e.g. ...without any downtime during live migration.'},
            {id:'solution', label:'Engineering Solution', placeholder:'e.g. Built an event-driven pipeline with Kafka...'},
            {id:'impact', label:'Business Impact (with a number)', placeholder:'e.g. ...cutting checkout failures by 80%.'},
          ],
          previewTemplate:'{{context|[Context & Scale]}} {{constraint|[Constraint]}} {{solution|[Solution]}} {{impact|[Impact]}}',
          previewEmpty:'Fill in all four parts — your pitch assembles here.',
          checks:[
            {label:'All four parts filled', test:{type:'allFieldsFilled', fields:['context','constraint','solution','impact']}, passText:'Full Context → Constraint → Solution → Impact arc present.', failText:'Fill in every part — a missing constraint or impact is the most common reason pitches fall flat.', neutralText:'Start typing to check.'},
            {label:'Impact has a number', test:{type:'hasNumber', field:'impact'}, passText:'Concrete and memorable.', failText:'Add a metric — latency, cost, or velocity improvement.', neutralText:'Start typing to check.'},
          ]
        },
        { type:'timer', id:'storytime', stages:[ {label:'3-Minute Project Pitch', seconds:180} ] },
      ]
    },
    {
      id: 'assignment', navLabel: 'Action Assignment',
      tag: 'Due Before Session 4', title: 'Your Action Assignment',
      lede: 'Two tasks to lock in storytelling and behavioral prep before the next session.',
      blocks: [
        { type:'checklist', id:'assign3', tasks:[
            {title:'Rewrite Your Primary Project Summary', body:'Use the Context → Constraint → Solution → Impact formula.'},
            {title:'Write 3 STAR Stories', body:'A Major Failure, a Conflict/Disagreement, and a Tight Deadline Delivery — each ending with a quantifiable metric and one key reflection.'},
          ]
        },
      ]
    },
  ]
};
