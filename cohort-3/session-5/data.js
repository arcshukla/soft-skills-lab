/* =========================================================
   Session 5 — Taking Ownership & Managing Up
   Full depth from Cohort 2 Session 9 (Taking Ownership &
   Thinking Beyond Tasks). Edit THIS file to change content.
   ========================================================= */
const SESSION_DATA = {
  cohortName: 'GeeksForGeeks Soft Skill Cohort - 3',
  sessionLabel: 'Session 5 of 6',
  eyebrow: 'PHASE 4: LONG-TERM CAREER SUCCESS · SESSION 5 OF 6',
  title: 'Taking Ownership & Managing Up',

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
      lede: 'Three tasks to put ownership thinking into practice this week.',
      blocks: [
        { type:'checklist', id:'assign5', tasks:[
            {title:'Use the 3-Option Framework on Your Next Blocker', body:'Before asking for help, structure the problem with Option A/B/C and a recommendation.'},
            {title:'Draft a 1-Page Proposal', body:'Audit your current work, identify one unassigned problem or documentation gap, and propose a fix.'},
            {title:'Have an Alignment Chat With Your Lead', body:'Ask: "What is the single highest-priority outcome for our team this quarter, and how can my work best support it?"'},
          ]
        },
      ]
    },
  ]
};
