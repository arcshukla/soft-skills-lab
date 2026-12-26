/* =========================================================
   Session 5 — Ownership, Managing Up & Workplace Communication
   Ownership and managing up, plus workplace communication. Edit THIS file to change content.
   ========================================================= */
const SESSION_DATA = {
  cohortName: 'GeeksForGeeks Soft Skill Cohort - 3',
  sessionLabel: 'Session 5 of 6',
  eyebrow: 'PHASE 4: LONG-TERM CAREER SUCCESS · SESSION 5 OF 6',
  title: 'Ownership, Managing Up & Workplace Communication',

  modules: [
    {
      id: 'spectrum', navLabel: 'The Ownership Spectrum',
      tag: 'Module 1', title: 'The Ownership Spectrum',
      lede: 'Most early-career professionals wait to be handed step-by-step instructions. Senior leaders look for engineers operating at Level 3 and Level 4.',
      blocks: [
        { type:'ruleCard', letter:'1', title:'Passive Execution', body:'Waiting to be told exactly what to do.', quote:'"Tell me what to do."' },
        { type:'ruleCard', letter:'2', title:'Surfacing Problems, No Solutions', body:'Noticing an issue but handing it back unsolved.', quote:'"I found a problem, what should I do?"' },
        { type:'ruleCard', letter:'3', title:'Proactive Ownership', body:'Bringing the problem alongside real options.', quote:'"Here is the problem, and here are 2 viable solutions with trade-offs."' },
        { type:'ruleCard', letter:'4', title:'Full Autonomy', body:'Diagnosing, deciding, executing, and monitoring — end to end.', quote:'"I noticed a risk, analyzed options, executed Solution A, and monitored the metrics."' },
        { type:'tierCallout',
          beginner:'Levels 1–2 are a normal starting point, not a failure. The goal this session is to practice reaching for Level 3 on your next small blocker — it doesn\'t require seniority, just structure.',
          experienced:'If you\'re already at Level 3 routinely, the stretch goal is Level 4: don\'t just recommend — execute and report back with monitored outcomes.' },
        { type:'infoCard', title:'The 3-Option Recommendation Framework', html:`<p class="card-note">Never just say "this isn't working." Structure every blocker:</p>
          <div class="rule-card" style="margin:10px 0 0;"><div class="rule-letter soft">A</div><div><h3>The Quick Fix</h3><p>Low effort, temporary band-aid, with trade-offs.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">B</div><div><h3>The Recommended Path</h3><p>Balanced effort, scalable, with trade-offs.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">C</div><div><h3>The Complete Overhaul</h3><p>High effort, long timeline, with trade-offs.</p></div></div>` },
        { type:'examplePair', badLabel:'The unhelpful escalation', goodLabel:'The 3-option recommendation',
          badBubble:'This isn\'t working. The search is too slow. Can someone help?', badWhy:'<b>Why it fails:</b> hands the problem back with zero analysis — the manager now has to do the diagnostic work themselves.',
          goodBubble:'We hit a latency bottleneck with the search indexing service. I analyzed three options: Option A reduces payload size, Option B adds a Redis caching layer, and Option C rewrites the query architecture. I recommend Option B because it solves 90% of the latency within our current sprint timeline.', goodWhy:'<b>Why it works:</b> full strategic thinking, a clear recommendation, a decision the manager can approve in seconds.' },
      ]
    },
    {
      id: 'managingup', navLabel: 'Managing Up',
      tag: 'Module 2', title: 'Managing Up & Building Rapid Stakeholder Trust',
      lede: 'Managing up is not brown-nosing or doing your boss\'s job. It\'s predicting your manager\'s priorities, removing obstacles for them, and communicating in a way that minimizes their stress.',
      blocks: [
        { type:'ruleCard', letter:'A', title:'Never Let Your Manager Discover a Missed Deadline From Someone Else', body:'Bad news delivered early is an operational update; bad news delivered late is an excuse.' },
        { type:'examplePair', badLabel:'The surprise delay', goodLabel:'Early notification',
          badBubble:'[Manager finds out in a leadership meeting that the project is 2 weeks behind, from someone else]', badWhy:'<b>Why it fails:</b> a manager blindsided in front of leadership loses trust in you immediately.',
          goodBubble:'Wanted to flag early — we\'re tracking about a week behind on the migration due to an unexpected schema conflict. Here\'s the revised timeline and what I\'m doing to mitigate the slip.', goodWhy:'<b>Why it works:</b> delivered early, with a timeline and mitigation plan — reads as an update, not an excuse.' },
        { type:'ruleCard', letter:'B', title:'Align With Your Manager\'s KPIs', body:'If your manager is under pressure to reduce infrastructure costs, pitching an expensive new framework won\'t land well. Understand what success looks like for their team\'s metrics.' },
      ]
    },
    {
      id: 'accountability', navLabel: 'Accountability Mindset',
      tag: 'Module 3', title: 'The Accountability Mindset',
      lede: 'Extreme ownership vs. blame shifting — the same event, described two different ways.',
      blocks: [
        { type:'examplePair', badLabel:'When a bug hits production', goodLabel:'When a bug hits production',
          badBubble:'The requirements were vague, and QA didn\'t catch it.', badWhy:'Shifts blame to two other parties — no sign anything will change next time.',
          goodBubble:'I missed this edge case during unit testing. I\'ve patched it and added an automated test to prevent recurrence.', goodWhy:'Owns the miss and closes the loop with a permanent system fix.' },
        { type:'examplePair', badLabel:'When cross-team input lags', goodLabel:'When cross-team input lags',
          badBubble:'I emailed Team X, but they haven\'t replied yet.', badWhy:'Passive — waiting on email is treated as the end of the effort, not the start.',
          goodBubble:'Team X was unresponsive on email, so I hopped into their Slack channel and scheduled 5 minutes with their lead to unblock us.', goodWhy:'Escalates through a second channel rather than stalling.' },
        { type:'examplePair', badLabel:'When project scope shifts', goodLabel:'When project scope shifts',
          badBubble:'They keep changing what they want; I can\'t finish.', badWhy:'Frames the shift as someone else\'s problem, with no proposed path forward.',
          goodBubble:'Given the shift in scope, I recalculated our deliverables and presented a Phase 1 vs. Phase 2 roadmap to keep us aligned.', goodWhy:'Absorbs the change and turns it into a clear, re-planned path.' },
      ]
    },
    {
      id: 'builder', navLabel: '3-Option Builder',
      tag: 'Live Tool', title: 'The 3-Option Recommendation Builder',
      lede: 'Take your own current blocker and structure it into a recommendation your manager can approve in seconds.',
      blocks: [
        { type:'builder', id:'rec', fields:[
            {id:'problem', label:'The Problem (+ impact)', placeholder:'e.g. We hit a latency bottleneck with the search indexing service.'},
            {id:'a', label:'Option A — The Quick Fix', placeholder:'Low effort, temporary, with trade-offs'},
            {id:'b', label:'Option B — The Recommended Path', placeholder:'Balanced effort, scalable, with trade-offs'},
            {id:'c', label:'Option C — The Complete Overhaul', placeholder:'High effort, long timeline, with trade-offs'},
            {id:'rec', label:'Your Recommendation + Why', placeholder:'e.g. I recommend Option B because...'},
          ],
          previewTemplate:'{{problem|[The problem + impact]}} I analyzed three options: Option A {{a|[quick fix]}}, Option B {{b|[recommended path]}}, and Option C {{c|[complete overhaul]}}. {{rec|[Your recommendation, and why]}}',
          previewEmpty:'Your recommendation script will assemble here as you type...',
          checks:[
            {label:'Problem is stated up front', test:{type:'notEmpty', field:'problem'}, passText:'Gives your manager the context in one line.', neutralText:'Start typing to check.'},
            {label:'All 3 options are filled in', test:{type:'allFieldsFilled', fields:['a','b','c']}, passText:'A real range of trade-offs is visible.', failText:'Fill in all three — a partial set undercuts the framework.', neutralText:'Start typing to check.'},
            {label:'Recommendation names a specific option', test:{type:'includesAny', field:'rec', values:['option a','option b','option c']}, passText:'Clear which option you\'re backing.', failText:'Explicitly say "Option A/B/C" — don\'t make them guess.', neutralText:'Start typing to check.'},
          ]
        },
      ]
    },
    {
      id: 'comms', navLabel: 'Clear Communication',
      tag: 'Module 4', title: 'Clear Communication: Be Understood, Not Just Fluent',
      lede: 'Communication succeeds when the listener understands — not when the speaker sounds fluent. Before you speak or write, ask three things: Who is my audience? What is the situation? How should I sound?',
      blocks: [
        { type:'examplePair', badLabel:'Rambling explanation', goodLabel:'Structured explanation',
          badBubble:'So the release got delayed because, um, there were a few things, like the environment was kind of unstable and also some dependencies and I think maybe testing took longer than we thought, basically a lot of factors...', badWhy:'<b>Why it fails:</b> filler words, vague causes, and no new date — the listener leaves more worried than before.',
          goodBubble:'The release slipped for two reasons. One: the staging environment was unstable, and we have since rebuilt it. Two: a dependency upgrade broke two tests, which are now fixed. The new release date is Thursday.', goodWhy:'<b>Why it works:</b> a short numbered list, how each issue was resolved, and a clear new date — clarity and ownership in three sentences.' },
        { type:'infoCard', title:'The 7 Cs of Clear Communication', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">1</div><div><h3>Clear</h3><p>Easy to understand. "We need to review the architecture options" beats "we should reconsider the possible architectural directions".</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">2</div><div><h3>Concise</h3><p>Cut unnecessary words. "We are completing the task" is stronger than a wordy version.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">3</div><div><h3>Concrete</h3><p>Use specifics: "API latency rose from 200 ms to 2.5 seconds after the deployment", not "the system is slow".</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">4</div><div><h3>Correct</h3><p>Be accurate, and qualify technical claims that depend on configuration.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">5</div><div><h3>Coherent</h3><p>Use a logical order, for example Problem, Cause, Solution, Impact.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">6</div><div><h3>Complete</h3><p>Give listeners enough to act. Pair "the deployment failed" with the cause and the next steps.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">7</div><div><h3>Courteous</h3><p>Stay respectful, especially in disagreement. Raise risks and offer alternatives as questions.</p></div></div>` },
        { type:'examplePair', badLabel:'Vague', goodLabel:'Concrete',
          badBubble:'The system is slow after the last release.', badWhy:'<b>Why it fails:</b> nobody can act on "slow" — where, how slow, since when?',
          goodBubble:'API latency rose from 200 ms to 2.5 seconds after yesterday\'s deployment, mainly on the search endpoint. I am checking the new query path first.', goodWhy:'<b>Why it works:</b> a measured change, a location, and a next step.' },
        { type:'infoCard', title:'Language Hygiene', html:`<p class="card-note">Trim hedges and fillers: <b>"actually", "basically", "only", "I think maybe", "kind of"</b>, and spoken fillers like "um" and "you know". Use short sentences — long, heavily qualified ones reduce clarity. Professional English needs clarity and confidence, not complex vocabulary.</p>` },
        { type:'infoCard', title:'Confidence and Presence', html:`
          <p class="card-note">Confidence means handling unknowns well, not having every answer. When you do not know, <b>bridge</b> instead of freezing or inventing: <i>"I haven't worked on that detail yet. Here is how I would find out, and I will get back to you by tomorrow."</i></p>
          <p class="card-note" style="margin-top:8px;">Speak at a deliberate, "teaching" pace (anxiety speeds us up), pause before answering, keep eye contact and an open posture, and remember that listening and asking clarifying questions can be more influential than talking the most.</p>` },
        { type:'tierCallout',
          beginner:'Practice by writing before speaking: put your update in three lines (what is done, what is next, what is blocked), then say it out loud once. The structure carries you when nerves hit.',
          experienced:'Seniority raises the stakes of vagueness. Your updates travel up and across the organisation, so lead with the decision or the risk, and keep the detail one click away.' },
        { type:'readMore', title:'Go Deeper', lede:'The full communication guide, including interview answers and difficult conversations.', items:[
            {title:'Soft Skill: Mastering Workplace Communication', blurb:'The 7 Cs, STAR answers, asking for help, difficult conversations, and language hygiene.', url:'https://medium.com/@arc.shukla/softskill-mastering-workplace-communication-1e0c1cb52fce'},
          ] },
      ]
    },
    {
      id: 'updates', navLabel: 'Updates & Asking for Help',
      tag: 'Module 5', title: 'Channels, BLUF Updates & Asking for Help',
      lede: 'As you scale, your impact is measured by how clearly you align stakeholders and eliminate ambiguity — not just by the code you ship. Match the channel to the complexity of the message, and make every update easy to act on.',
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
        { type:'examplePair', badLabel:'Vague activity report', goodLabel:'Outcome-focused update',
          badBubble:'I have been working on the features and looking at some bugs. Should be fine.', badWhy:'<b>Why it fails:</b> activity with no outcome, no dates, and no signal of risk.',
          goodBubble:'Feature A is ready for testing. Feature B is delayed by one day because of an API issue; I have raised it with the platform team. Nothing else at risk this week.', goodWhy:'<b>Why it works:</b> leads with status, names the delay and its cause, and tells the manager what is not at risk.' },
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
        { type:'ruleCard', letter:'!', title:'Raise Blockers Early, Not at the Deadline', body:'Name the blocker and its impact on the timeline the moment you see it. Early bad news is a plan; late bad news is a surprise.' },
        { type:'examplePair', badLabel:'Asking for help without context', goodLabel:'Asking for help with what you already tried',
          badBubble:'I don\'t understand this code. Can you help?', badWhy:'<b>Why it fails:</b> forces the other person to start from zero, and signals you have not tried yet.',
          goodBubble:'I\'ve traced the request from the controller to the cache layer and confirmed the key is built correctly. What I can\'t explain is why the value is stale after a write. Could you point me to where invalidation happens?', goodWhy:'<b>Why it works:</b> shows what you reviewed, what you ruled out, and the one specific gap — easy to answer in a minute.' },
      ]
    },
    {
      id: 'hardtalks', navLabel: 'Difficult Conversations',
      tag: 'Module 6', title: 'Difficult Conversations: Clarity Without Confrontation',
      lede: 'Disagreeing, declining, and receiving feedback are where professional reputations are made. The goal is clarity without confrontation: stay on the facts, name the trade-off, and propose a way forward.',
      blocks: [
        { type:'examplePair', badLabel:'Disagreeing: attacking the idea', goodLabel:'Disagreeing: naming the risk',
          badBubble:'This design is wrong. It will not scale.', badWhy:'<b>Why it fails:</b> a verdict with no evidence invites defensiveness instead of discussion.',
          goodBubble:'I agree with the goal here. My concern is that the database could become a bottleneck as traffic grows. Would it be worth evaluating a caching layer for the read path?', goodWhy:'<b>Why it works:</b> agrees on the goal, names a specific risk, and asks a question instead of issuing a ruling.' },
        { type:'examplePair', badLabel:'Saying no: a flat refusal', goodLabel:'Saying no: the trade-off and an alternative',
          badBubble:'I can\'t do this.', badWhy:'<b>Why it fails:</b> closes the conversation and says nothing about why or what is possible.',
          goodBubble:'If we deliver all of this by Friday, quality will take a hit — testing is the part we would cut. I can have the core flow done by Friday and the rest by next Wednesday. Does that work?', goodWhy:'<b>Why it works:</b> explains the trade-off, offers an alternative date, and keeps the relationship collaborative.' },
        { type:'examplePair', badLabel:'Receiving feedback: defending', goodLabel:'Receiving feedback: acknowledging and committing',
          badBubble:'That wasn\'t my fault, the requirements kept changing.', badWhy:'<b>Why it fails:</b> may be true, but shifts blame and ends the learning.',
          goodBubble:'Thanks for flagging that. You\'re right that I should have confirmed the requirements earlier. From now on I\'ll write a short summary of the agreed scope and share it before I start.', goodWhy:'<b>Why it works:</b> acknowledges the point and commits to one concrete change.' },
        { type:'ruleCard', letter:'B', title:'Disagree and Commit — Separate the Person From the System', body:'"I agree with the goal of reducing latency here. My concern with Option A is the database write-load during peak hours. What if we evaluated Option B to offload reads to a cache instead?" Once a decision is made, commit to it fully.' },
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
      id: 'realtalk', navLabel: 'Corporate Real-Talk',
      tag: 'Interactive Value Segment · Self-Browse', title: 'Real Office Dynamics, Real Fixes',
      lede: 'Sample scenarios — browse at your own pace and reveal the ownership fix for each.',
      blocks: [
        { type:'accordion', items:[
            {tag:'Scenario 1', q:'Working with an Overbearing Micro-Manager', a:'<b>The Problem:</b> your lead demands constant updates every 2 hours. <br><b>The Fix:</b> over-communicate before they ask. A proactive 9:00 AM status note detailing your exact focus eliminates a manager\'s anxiety and earns you autonomy.'},
            {tag:'Scenario 2', q:'Inheriting a Messy, Undocumented Codebase', a:'<b>The Problem:</b> zero documentation, buggy code, expected to ship fast. <br><b>The Fix:</b> treat the missing documentation as your first high-visibility contribution — write it as you reverse-engineer, alongside a lightweight refactoring plan.'},
            {tag:'Scenario 3', q:'Feeling Unheard in Architecture Discussions', a:'<b>The Problem:</b> senior engineers talk over you during syncs. <br><b>The Fix:</b> move from verbal suggestions to a brief written RFC — a well-structured 1-page doc with data and trade-offs carries more weight than an interrupted comment.'},
          ] },
      ]
    },
    {
      id: 'assignment', navLabel: 'Action Assignment',
      tag: 'Session Homework & Leadership Takeaways', title: 'Your Action Assignment',
      lede: 'Tasks to put ownership and clear communication into practice this week.',
      blocks: [
        { type:'checklist', id:'assign5', tasks:[
            {title:'Use the 3-Option Framework on Your Next Blocker', body:'Before asking for help, structure the problem with Option A/B/C and a recommendation.'},
            {title:'Draft a 1-Page Proposal', body:'Audit your current work, identify one unassigned problem or documentation gap, and propose a fix.'},
            {title:'Send Your Manager a BLUF Update', body:'For your current project or study milestone — Done / In Progress / Blocker, with an ETA.'},
            {title:'Rewrite One Message With the 7 Cs', body:'Take a recent vague message or email and make it clear, concrete, and complete.'},
            {title:'Have an Alignment Chat With Your Lead', body:'Ask: "What is the single highest-priority outcome for our team this quarter, and how can my work best support it?"'},
          ]
        },
      ]
    },
  ]
};
