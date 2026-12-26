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
        { type:'ruleCard', letter:'A', title:'Start With Business Context & Scale, Not the Tech Stack', body:'Hiring managers care about engineering in service of business goals. "We needed to process 50k transactions/sec during sales without database deadlocks" instantly grounds your technical choices in a real, high-stakes problem.' },
        { type:'examplePair', badLabel:'Tech-first opening', goodLabel:'Context-first opening',
          badBubble:'I used Kafka and built a Go service that handles messaging between our microservices.', badWhy:'<b>Why it fails:</b> leads with tools, not stakes — the interviewer has no reason yet to care what problem this solved.',
          goodBubble:'We needed to process 50k transactions/sec during flash sales without database deadlocks — so I built a Go service using Kafka to decouple order processing from payment confirmation.', goodWhy:'<b>Why it works:</b> the scale and stakes are stated first — every technical choice that follows now has a reason to exist.' },
        { type:'ruleCard', letter:'B', title:'State the Core Constraint Early', body:'Every project is easy without constraints. Highlighting one ("migrate live without downtime") demonstrates engineering maturity and risk management.' },
        { type:'examplePair', badLabel:'No constraint named', goodLabel:'Constraint named upfront',
          badBubble:'We migrated the database to a new system and it went smoothly.', badWhy:'<b>Why it fails:</b> "went smoothly" with no named constraint reads as low-difficulty — nothing here signals risk was managed.',
          goodBubble:'We had to migrate this live, with zero customer downtime, on a legacy system serving 2M daily active users.', goodWhy:'<b>Why it works:</b> "zero downtime" and "2M daily users" instantly signal this was a high-risk, carefully managed operation.' },
        { type:'infoCard', title:'The "ELI5 + Architecture" Formula', html:`<p class="card-note">When asked to explain a complex system: <b>Tier 1</b> — ground it in a non-technical analogy. <b>Tier 2</b> — connect the analogy back to the real system components.</p>`},
        { type:'flashcards', title:'Concept Flashcards', lede:'Click a card — cover the analogy in your own words out loud before flipping it to check.', cards:[
            {name:'Circuit Breaker Pattern', analogy:'Like an electrical fuse in a house that trips to stop a power surge from causing a fire.', tech:'A wrapper around network calls that trips after N failures, failing fast to prevent cascading degradation across downstream microservices.'},
            {name:'Sharding / Partitioning', analogy:'Like splitting a massive phone book into separate volumes (A–G, H–N, O–Z) so you don\'t search 1,000 pages at once.', tech:'Horizontal database distribution dividing datasets across separate physical nodes based on a partition key to improve read/write performance.'},
            {name:'Load Balancer', analogy:'Like a host at a busy restaurant seating guests evenly across every open table instead of overcrowding one.', tech:'Distributes incoming requests across multiple servers using an algorithm (round robin, least connections) to prevent any single server from being overwhelmed.'},
            {name:'Caching', analogy:'Like keeping frequently used ingredients on the kitchen counter instead of walking to the pantry every single time.', tech:'Stores frequently accessed data in a fast-access memory layer, reducing repeated expensive computation or database hits.'},
          ] },
        { type:'examplePair', badLabel:'The jargon dump', goodLabel:'Analogy first, then reality',
          badBubble:'We used a circuit breaker pattern implemented via Hystrix wrapping our Feign clients with a fallback mechanism and exponential backoff retry logic within our service mesh.', badWhy:'<b>Why it fails:</b> technically accurate, but every word assumes the listener already knows the system.',
          goodBubble:'Think of it like a fuse in your house — if too much current flows, it trips before causing a fire. Our circuit breaker works the same way: it trips after 5 consecutive failures, failing fast instead of letting errors cascade.', goodWhy:'<b>Why it works:</b> the analogy gives anyone an entry point, then the technical layer adds precision.' },
      ]
    },
    {
      id: 'tradeoffs', navLabel: 'Trade-Offs',
      tag: 'Module 2', title: 'The Trade-Off Matrix Technique',
      lede: 'Never present your solution as the only option. Software engineering is a series of trade-offs — showing you evaluated alternatives proves data-driven decisions, not favorite-framework bias.',
      blocks: [
        { type:'infoCard', title:'The Trade-Off Script', html:`<div class="bubble">"When approaching [Problem], we considered Option A ([e.g., SQL for ACID compliance]) and Option B ([e.g., NoSQL for high-write speed]). We ultimately chose Option B because [key trade-off], accepting the trade-off of [consequence], which we mitigated by [safeguard]."</div>` },
        { type:'examplePair', badLabel:'No alternatives considered', goodLabel:'Full trade-off framework',
          badBubble:'We just used MongoDB because it\'s what I know best and it\'s fast.', badWhy:'<b>Why it fails:</b> "what I know best" signals preference-driven decisions, not engineering judgment — no alternative was ever weighed.',
          goodBubble:'We considered SQL for ACID compliance and NoSQL for high write throughput. We chose NoSQL because our write volume was 20x our read volume, accepting eventual consistency as the trade-off — which we mitigated with a reconciliation job running every 5 minutes.', goodWhy:'<b>Why it works:</b> names both options, the deciding factor, the honest trade-off, and how it was managed.' },
        { type:'examplePair', badLabel:'Picked the trendy option', goodLabel:'Monolith vs microservices, weighed',
          badBubble:'We moved to microservices because that\'s what modern companies do.', badWhy:'<b>Why it fails:</b> follows a trend, not a requirement. No problem is named, no downside acknowledged.',
          goodBubble:'We considered keeping the monolith for simpler deploys, or splitting into microservices so three teams could ship independently. We split the checkout path only, accepting more operational overhead and network latency, which we mitigated with centralized tracing and a 200ms timeout budget per call.', goodWhy:'<b>Why it works:</b> the split was driven by a real constraint (team independence), scoped narrowly, and the cost was named and managed.' },
        { type:'examplePair', badLabel:'Caching with no cost named', goodLabel:'Caching, with the honest trade-off',
          badBubble:'I added Redis caching and it made everything faster.', badWhy:'<b>Why it fails:</b> "everything faster" is vague, and it hides the stale-data risk an interviewer will immediately think of.',
          goodBubble:'Product pages were hitting the database 8k times a minute. We considered no cache, or a 60-second Redis cache. We chose the cache, accepting that prices could be up to a minute stale, which we mitigated by invalidating the key on every price update. DB load dropped about 70%.', goodWhy:'<b>Why it works:</b> a measured problem, two options, the staleness cost stated plainly, and a concrete safeguard.' },
        { type:'examplePair', badLabel:'Build vs buy, no reasoning', goodLabel:'Build vs buy, reasoned',
          badBubble:'We built our own auth system because I wanted to learn how it works.', badWhy:'<b>Why it fails:</b> the decision is about personal learning, and security risk is never mentioned.',
          goodBubble:'We compared building auth in-house with adopting a managed provider. We bought, accepting a per-user monthly cost and less control over the login UI, because a custom build would have cost us roughly six engineer-weeks and carried security risk. We mitigated the lock-in by keeping our user IDs provider-independent.', goodWhy:'<b>Why it works:</b> puts a cost on both options, picks on business grounds, and plans for the downside (lock-in).' },
        { type:'examplePair', badLabel:'Sync call, no alternative', goodLabel:'Sync vs async, justified',
          badBubble:'The order service just calls the email service directly. It works fine.', badWhy:'<b>Why it fails:</b> "works fine" ignores what happens when the email service is slow or down.',
          goodBubble:'We considered a direct call for simplicity, or publishing an event to a queue. We chose the queue because email outages were blocking checkout, accepting eventual delivery and extra infrastructure, which we mitigated with retries and a dead-letter queue we alert on.', goodWhy:'<b>Why it works:</b> ties the choice to a real failure, names the cost (delay plus complexity), and shows how it is monitored.' },
        { type:'table', headers:['Common decision','Typically gains','Typically costs'], rows:[
          ['SQL vs NoSQL','Consistency and joins / write scale and flexible schema','Scaling writes / eventual consistency'],
          ['Cache vs no cache','Speed, lower DB load','Stale data, invalidation complexity'],
          ['Monolith vs microservices','Simplicity / independent deploys','Deploy coupling / operational overhead'],
          ['Build vs buy','Control / speed to ship','Maintenance burden / vendor lock-in'],
          ['Sync vs async','Simple flow / resilience and throughput','Tight coupling / eventual consistency'],
          ['Optimize now vs later','Performance today / delivery speed','Engineering time / possible rework'],
        ] },
        { type:'tierCallout',
          beginner:'No production decisions yet? Use a project choice: why you picked a database, framework, or hosting for a coursework or personal project. Naming one real downside is what matters.',
          experienced:'Don\'t stop at the technical cost. Add the business or people cost too (delivery time, on-call burden, hiring difficulty). That is what separates senior answers.' },
        { type:'builder', id:'tradeoff', fields:[
            {id:'problem', label:'The Problem', placeholder:'e.g. choosing a database for a high-write order system'},
            {id:'a', label:'Option A (rejected)', placeholder:'e.g. SQL for ACID compliance'},
            {id:'b', label:'Option B (chosen)', placeholder:'e.g. NoSQL for high-write speed'},
            {id:'reason', label:'Why You Chose It', placeholder:'e.g. write volume was 20x read volume'},
            {id:'tradeoff', label:'Trade-Off Accepted', placeholder:'e.g. eventual consistency'},
            {id:'mitigation', label:'How You Mitigated It', placeholder:'e.g. a reconciliation job every 5 minutes'},
          ],
          previewTemplate:'When approaching {{problem|[the problem]}}, we considered {{a|[Option A]}} and {{b|[Option B]}}. We ultimately chose {{b|[Option B]}} because {{reason|[key reason]}}, accepting the trade-off of {{tradeoff|[consequence]}}, which we mitigated by {{mitigation|[safeguard]}}.',
          previewEmpty:'Your trade-off script will assemble here as you type...',
          checks:[
            {label:'Both options are named', test:{type:'allFieldsFilled', fields:['a','b']}, passText:'A real alternative was weighed, not just the final choice.', failText:'Name both the rejected and chosen option.', neutralText:'Start typing to check.'},
            {label:'Admits a real consequence', test:{type:'notEmpty', field:'tradeoff'}, passText:'A genuine downside is named, not just praise for the winner.', neutralText:'Start typing to check.'},
            {label:'Names a mitigation', test:{type:'notEmpty', field:'mitigation'}, passText:'Shows the downside was managed, not ignored.', neutralText:'Start typing to check.'},
          ]
        },
      ]
    },
    {
      id: 'behavioral', navLabel: 'STAR / CAR & Failure',
      tag: 'Module 3', title: 'The STAR/CAR Framework & Answering "Tell Me About a Time You Failed"',
      lede: 'Candidates spend 70% of their answer on Situation/Task, leaving only 30% for Action and Result — interviewers assess your personal problem-solving, not your team\'s backstory.',
      blocks: [
        { type:'ratioBar', title:'The Golden Time Formula', segments:[
            {label:'S/T', pct:17.5, color:'var(--brand-soft)', legend:'Situation & Task — set the stage briefly'},
            {label:'ACTION', pct:65, color:'var(--brand)', legend:'Action — YOUR individual ownership'},
            {label:'RESULT', pct:17.5, color:'var(--good)', legend:'Result — quantifiable outcome + reflection'},
          ], note:'<b>Why:</b> interviewers assess your personal problem-solving and leadership, not your team\'s background setting. Concentrating on Action shows proactive ownership.' },
        { type:'examplePair', badLabel:'70% on Situation/Task', goodLabel:'20/65/15 balance',
          badBubble:'So our team was working on this big project, there were like 6 of us, and we had a really tight deadline because the client moved up the launch date, and there was also some confusion about requirements... [continues for 90 seconds before reaching any action]', badWhy:'<b>Why it fails:</b> the interviewer has almost nothing to evaluate — nearly the entire answer is scene-setting.',
          goodBubble:'Our launch date moved up by a week with unclear requirements. [Situation, 10s] I audited the ambiguous specs myself, flagged 3 blockers to the PM within a day, then built a fallback for the riskiest one. [Action, 40s] We shipped on time with zero P1 bugs. [Result, 10s]', goodWhy:'<b>Why it works:</b> minimal setup, maximum detail on individual action, and a crisp quantified close.' },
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
      id: 'vault', navLabel: 'Question Vault',
      tag: 'Module 4', title: 'The Tough Question Vault',
      lede: '18 real behavioral questions across 5 categories. Filter by category and browse at your own pace — each has a strategy and a sample answer to adapt, not memorize word-for-word.',
      blocks: [
        { type:'vault', items:[
            {category:'Conflict', q:'Describe a disagreement with a manager or tech lead.', a:'<b>Strategy — Disagree and commit.</b> Use data over emotion, and show you backed the team decision once made, even if your preference differed. <br><br><b>Sample:</b> "We disagreed on the architecture choice. I gathered benchmarks on both options, presented the trade-offs, and once a decision was made, I fully committed to executing it."'},
            {category:'Conflict', q:'Tell me about a time you had to work with a difficult team member.', a:'<b>Strategy:</b> focus on the specific behavior change <b>you</b> made to improve the working relationship — never a blanket character judgment of the other person. <br><br><b>Sample:</b> "Rather than escalating immediately, I set up a 1:1 to understand what was driving their pushback — turned out it was a scoping concern I hadn\'t addressed."'},
            {category:'Conflict', q:'Describe a time you had to give difficult feedback to a peer.', a:'<b>Strategy:</b> show you led with one specific, observable behavior — not a vague or personal criticism. <br><br><b>Sample:</b> "I focused on one specific PR pattern rather than generalizing about their work, and framed it around the impact on review time."'},
            {category:'Conflict', q:'Tell me about a time you had to persuade someone to see your point of view.', a:'<b>Strategy:</b> lead with the other person\'s incentives and priorities, not just your own logic. <br><br><b>Sample:</b> "I reframed the proposal around the metric their team was actually measured on, not the one I cared about."'},
            {category:'Failure', q:'Tell me about a time you shipped code that broke production.', a:'<b>Strategy:</b> own it fast, show the immediate fix, and end with the guardrail you added afterward — never shift blame. <br><br><b>Sample:</b> "I caught the pattern in monitoring within 10 minutes, rolled back immediately, then added an alert that would catch this exact case earlier next time."'},
            {category:'Failure', q:'Tell me about a time you missed a deadline.', a:'<b>Strategy:</b> show what changed in how early you now flag risk — not just an excuse for what happened. <br><br><b>Sample:</b> "I underestimated a dependency\'s complexity and didn\'t flag the risk early enough. Since then, I flag anything uncertain in the first 48 hours, not the last 48."'},
            {category:'Failure', q:'Tell me about a mistake you made and how you handled it.', a:'<b>Strategy:</b> keep it small, real, and honestly owned — a concrete fix beats a philosophical lesson. <br><br><b>Sample:</b> "I misread a config value in a migration script. I caught it in staging, not production, because I\'d started running a diff check before every deploy."'},
            {category:'Failure', q:'How do you handle receiving critical feedback?', a:'<b>Strategy:</b> show you can separate the feedback from your ego, and cite a real behavior change that followed. <br><br><b>Sample:</b> "My manager once told me my PR descriptions were too thin to review efficiently. I changed my template that same week."'},
            {category:'Pressure', q:'How do you handle scope creep or unrealistic deadlines?', a:'<b>Strategy — Pragmatic prioritization.</b> Bring stakeholders options and trade-offs, not panic or complaints. <br><br><b>Sample:</b> "I stepped back to separate must-have from nice-to-have, then brought stakeholders a prioritized roadmap with clear trade-offs for Phase 2."'},
            {category:'Pressure', q:'Tell me about a time you had too much on your plate.', a:'<b>Strategy:</b> show your actual triage method — never just "I worked harder." <br><br><b>Sample:</b> "I ranked tasks by deadline times impact, then openly renegotiated the lowest-priority one with my manager instead of silently falling behind on everything."'},
            {category:'Pressure', q:'Tell me about a time you had to say no to a stakeholder.', a:'<b>Strategy:</b> give a reason and an alternative — a refusal alone reads as inflexible. <br><br><b>Sample:</b> "I couldn\'t commit to the date as scoped, so I offered a smaller v1 that could realistically ship on time."'},
            {category:'Pressure', q:'How do you handle stress or the risk of burnout?', a:'<b>Strategy:</b> name a real, specific coping system — a cliché like "I stay positive" reads as unprepared. <br><br><b>Sample:</b> "I noticed my output dipping during a crunch, so I started blocking recovery time on my calendar the same way I block meetings."'},
            {category:'Leadership', q:'Tell me about a time you led without formal authority.', a:'<b>Strategy:</b> show influence through clarity and initiative — never through title. <br><br><b>Sample:</b> "No one owned the migration, so I wrote the plan, got buy-in from two teams, and drove the timeline myself."'},
            {category:'Leadership', q:'Tell me about a time you went above and beyond.', a:'<b>Strategy:</b> tie it to real, measurable impact — not just extra hours worked. <br><br><b>Sample:</b> "I noticed a recurring support ticket pattern and built a fix nobody had asked for — it saved the team roughly 5 hours a week."'},
            {category:'Leadership', q:'Describe your leadership style.', a:'<b>Strategy:</b> back any claimed style with one concrete story — adjectives alone are forgettable. <br><br><b>Sample:</b> "I lead by clarifying scope early. On a recent project that meant writing a one-page brief before anyone touched code."'},
            {category:'Adaptability', q:'How do you explain a gap on your resume?', a:'<b>Strategy — Unapologetic ownership.</b> Frame it as a deliberate period of growth or focus, never passive downtime. <br><br><b>Sample:</b> "I took intentional time to upskill in cloud infrastructure and built a project deploying a full CI/CD pipeline from scratch."'},
            {category:'Adaptability', q:'Tell me about a time your priorities changed suddenly.', a:'<b>Strategy:</b> show calm re-planning in the moment, not frustration at the disruption. <br><br><b>Sample:</b> "Our top-priority feature got reprioritized mid-sprint. I re-sequenced my week within the day and flagged the new risk areas to my team."'},
            {category:'Adaptability', q:'How do you handle ambiguity or an unclear task?', a:'<b>Strategy:</b> show sharp clarifying questions and a reasonable working assumption — not freezing until every detail is confirmed. <br><br><b>Sample:</b> "I drafted my interpretation of the ask and confirmed it in a 10-minute call before writing any code, rather than guessing silently."'},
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
