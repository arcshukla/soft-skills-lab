/* =========================================================
   Session 4 — Winning the Final Rounds: Hard Questions, Compensation & Closing
   Interview endgame: the pitch, closing questions, hard
   questions, and compensation. (Workplace communication
   now lives in Session 5.) Edit THIS file to change content.
   ========================================================= */
const SESSION_DATA = {
  cohortName: 'GeeksForGeeks Soft Skill Cohort - 3',
  sessionLabel: 'Session 4 of 6',
  eyebrow: 'PHASE 3: CLOSING THE LOOP · SESSION 4 OF 6',
  title: 'Winning the Final Rounds: Hard Questions, Compensation & Closing',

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
      id: 'hard', navLabel: 'Hard Questions',
      tag: 'Module 2', title: 'The Hard Questions: Answering Without Panic',
      lede: 'Every interviewer eventually asks something uncomfortable — a gap, a short stint, a weakness, a failed project. They are rarely trying to trap you. They are checking for honesty, self-awareness, and whether you stay calm. Use this vault to prepare your own answers, privately, at your own pace.',
      blocks: [
        { type:'infoCard', title:'A 4-Step Frame for Any Hard Question', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">1</div><div><h3>Pause and acknowledge</h3><p>Take a breath. "That's a fair question" buys you a few seconds and signals calm.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">2</div><div><h3>State the fact plainly</h3><p>No spin, no apology tour. One clear sentence.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">3</div><div><h3>Show what you did with it</h3><p>What you learned, built, or changed.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">4</div><div><h3>Bridge to the role</h3><p>Close by connecting it to why you are a good fit for this job.</p></div></div>` },
        { type:'examplePair', badLabel:'Defensive and vague', goodLabel:'Plain, owned, and forward-looking',
          badBubble:'Well, the gap was because the market was really bad and nobody was hiring, and also the company I left was not great, so it was not really my fault.', badWhy:'<b>Why it fails:</b> blames others, over-explains, and never says what you did with the time.',
          goodBubble:'I left my last role to care for a family member for about eight months. During that time I completed a cloud certification and built a small deployment pipeline project, and I returned ready to take on a role like this one.', goodWhy:'<b>Why it works:</b> the fact is stated plainly, the time is accounted for, and it ends pointing at the job.' },
        { type:'vault', items:[
            {category:'About you', q:'"Tell me about yourself."', a:'<b>Strategy:</b> a 60-second story in three beats — where you are now, how you got here, why this role. Not your life story. <br><br><b>Sample:</b> "I am a backend engineer with three years in fintech. I started by building internal tools, moved into payment services, and recently led a migration that cut checkout failures by 30%. I am looking for a role where I can work on reliability at larger scale, which is why this team interested me."'},
            {category:'About you', q:'"What is your biggest weakness?"', a:'<b>Strategy:</b> pick a real, non-critical weakness and show the system you use to manage it. Avoid disguised strengths like "I work too hard". <br><br><b>Sample:</b> "I tend to over-polish before sharing early drafts. I now post a rough version for feedback by the end of day one, which has saved me from rework twice."'},
            {category:'About you', q:'"Where do you see yourself in five years?"', a:'<b>Strategy:</b> describe the skills and scope you want to grow into, not a title. Keep it connected to the role. <br><br><b>Sample:</b> "I want to be someone the team trusts with ambiguous, high-impact problems — going deeper in distributed systems and eventually mentoring newer engineers."'},
            {category:'Career moves', q:'"Why are you leaving your current role?"', a:'<b>Strategy:</b> talk about what you are moving toward, never what is wrong with your employer. <br><br><b>Sample:</b> "I have learned a lot here, and I am looking for work on larger-scale systems, which this role offers."'},
            {category:'Career moves', q:'"Why have you changed jobs so often?"', a:'<b>Strategy:</b> acknowledge the pattern, give an honest reason for each move in one line, and show what you want now is stability and depth. <br><br><b>Sample:</b> "Two of those were contract roles that ended on schedule. I am now specifically looking for a longer-term team where I can own something end to end."'},
            {category:'Career moves', q:'"There is a gap on your resume. What happened?"', a:'<b>Strategy:</b> state it in one sentence, name what you did during it, and move forward. Do not over-explain. <br><br><b>Sample:</b> "I took time out for health reasons and I am fully back. In that period I kept learning — I finished a certification and built a small project I would be happy to walk you through."'},
            {category:'Career moves', q:'"Why are you switching domains or technologies?"', a:'<b>Strategy:</b> show the pull toward the new area plus proof you have already started. <br><br><b>Sample:</b> "I became interested in data engineering after building reporting pipelines at work. I have since completed two projects with Airflow and Spark, and I want to do this full time."'},
            {category:'Motivation', q:'"Why do you want to work here?"', a:'<b>Strategy:</b> name something specific — a product, an engineering post, a technical problem — and link it to your experience. Generic praise is forgettable. <br><br><b>Sample:</b> "I read your write-up on moving to event-driven order processing. I solved a similar consistency problem in my last project, and I would like to work on it at your scale."'},
            {category:'Motivation', q:'"Why should we hire you over other candidates?"', a:'<b>Strategy:</b> do not compare yourself to others. Use the 3-part Intersection Pitch from Module 1. <br><br><b>Sample:</b> "I bring four years of experience in distributed systems, which matches your current work on scaling checkout. I also enjoy environments that are growing fast."'},
            {category:'Pressure', q:'"Tell me about a time you failed."', a:'<b>Strategy:</b> a real, modest failure, with the fix and the permanent prevention. Session 3 covers the 4-step failure framework in detail. <br><br><b>Sample:</b> "I shipped a config change without a rollback plan and caused a short outage. I rolled it back, found the root cause, and added a pre-deploy checklist the team still uses."'},
            {category:'Pressure', q:'"What if you don\'t know the answer to a technical question?"', a:'<b>Strategy:</b> never bluff. State what you do know, how you would find out, and commit to a follow-up. <br><br><b>Sample:</b> "I have not worked on that part directly. My understanding is that it works like X, and I would verify it in the docs and test it in a sandbox. Happy to send you what I find."'},
            {category:'Pressure', q:'"Do you have any other offers?"', a:'<b>Strategy:</b> be honest and calm. You can confirm you are in other processes without naming names, and say this role is a strong priority for you. <br><br><b>Sample:</b> "I am in conversations with a couple of other companies, but this role is high on my list because of the problems your team is solving."'},
            {category:'Pressure', q:'"Is there anything you want to ask us, or anything you want to clarify?"', a:'<b>Strategy:</b> use this as your last chance to fix a weak answer or surface a hidden concern. <br><br><b>Sample:</b> "I want to come back to the caching question — I think I explained it poorly. The short version is that I would invalidate on write, then measure staleness."'},
          ] },
        { type:'tierCallout',
          beginner:'No work history to talk about? Replace "my last job" with a project, internship, or course — the same 4 steps apply. Gaps for study, family, or health are normal; say so plainly.',
          experienced:'Do not let a polished career story become a script. Interviewers notice rehearsed answers, so keep the structure but speak in your own words and use fresh examples.' },
      ]
    },
    {
      id: 'comp', navLabel: 'Compensation',
      tag: 'Module 3', title: 'Salary & Compensation: Range, Research, and Counter-Offers',
      lede: 'Lock into a specific number too early and you cap your leverage. Use market-backed ranges, know the parts of a package, and treat the offer as the start of a conversation.',
      blocks: [
        { type:'table', headers:['Term','What it means','Why it matters'], rows:[
          ['Fixed pay','Guaranteed salary, paid regardless of performance','The base your tax, loans, and rent depend on'],
          ['Variable pay / bonus','Pay linked to company or individual targets','Ask how often it is actually paid out in full'],
          ['Joining / sign-on bonus','One-time payment for joining','Often has a clawback if you leave early'],
          ['ESOPs / RSUs','Company equity granted over a vesting schedule','Check vesting period, cliff, and what happens if you leave'],
          ['Benefits','Insurance, learning budget, leave policy, remote or hybrid terms','Real money value, easy to overlook'],
          ['Notice period buyout','Employer pays your current employer to release you sooner','Negotiable; worth asking if the start date matters'],
        ] },
        { type:'ruleCard', letter:'A', title:'Defer Rigid Numbers Early', body:'Locking into a specific salary before understanding the full role scope — or before they like your profile — caps your leverage.' },
        { type:'ruleCard', letter:'B', title:'Research a Benchmark Range Before Any Screen', body:'Check market data for your role, level, and city on sources such as Levels.fyi, AmbitionBox, and Glassdoor. Use ranges, not one data point, and cross-check at least two sources.' },
        { type:'ruleCard', letter:'C', title:'Anchor With a Range, Anchored on Market Data', body:'A market-backed range signals that you know your value while keeping the conversation open to the whole package.' },
        { type:'infoCard', title:'Range-Anchoring Script', html:'<div class="bubble">"Based on market benchmarks for a [Target Title] role at this scale, I\'m seeing ranges between [X] and [Y]. My primary focus right now is finding the right technical fit, and I\'m open to discussing the total package once we agree there\'s a strong mutual fit."</div>' },
        { type:'examplePair', badLabel:'Blurting a number, or accepting on the spot', goodLabel:'Range plus time to consider',
          badBubble:'Recruiter: "What are you expecting?" — "Um, maybe 12 LPA? Whatever you can offer is fine."', badWhy:'<b>Why it fails:</b> a single low number with no basis becomes the ceiling, and "whatever is fine" gives away all leverage.',
          goodBubble:'"From the benchmarks I have seen for this role and level, the range is roughly 14 to 18 LPA. I would like to understand the full scope first, and I am open to discussing the total package once we are both sure it is a fit."', goodWhy:'<b>Why it works:</b> a researched range, a calm tone, and the conversation stays open.' },
        { type:'examplePair', badLabel:'Accepting immediately', goodLabel:'Appreciating, then asking for time',
          badBubble:'"Yes, that sounds great, I accept!" (said on the call within seconds of hearing the number.)', badWhy:'<b>Why it fails:</b> removes any chance to evaluate the full package or to ask for a better one.',
          goodBubble:'"Thank you, I am excited about this. Could I have two days to review the full package and come back to you?"', goodWhy:'<b>Why it works:</b> shows enthusiasm, protects your decision time, and is a normal request.' },
        { type:'infoCard', title:'When They Ask About Your Current Pay', html:`<p class="card-note">A common, polite redirect: <i>"I would rather focus on the value I will bring to this role and the market range for it. My expectation is in the range of X to Y."</i> If the company requires your current compensation for verification, share it accurately — <b>never inflate it</b>, since offers are often checked against payslips.</p>` },
        { type:'builder', id:'counter', fields:[
            {id:'role', label:'Role and company', placeholder:'e.g. Backend Engineer at Company'},
            {id:'proof', label:'Your strongest reason', placeholder:'e.g. my experience scaling payment services to 2M transactions a month'},
            {id:'range', label:'Your benchmarked range', placeholder:'e.g. 16 to 18 LPA'},
            {id:'flex', label:'What else you would consider', placeholder:'e.g. a joining bonus or earlier review cycle'},
          ],
          previewTemplate:'Thank you again for the offer for the {{role|[Role]}} position — I am very excited about the team. Based on {{proof|[your strongest reason]}} and the market range I have seen of {{range|[your range]}}, I was hoping we could discuss a figure toward the upper end of that range. I am also open to talking about {{flex|[other levers]}} if that helps. I would be glad to accept once we find something that works for both of us.',
          previewEmpty:'Your counter-offer message will assemble here as you type...',
          checks:[
            {label:'Role and company named', test:{type:'notEmpty', field:'role'}, passText:'The message is clearly about this specific offer.', neutralText:'Start typing to check.'},
            {label:'Reason is specific to you', test:{type:'minLength', field:'proof', value:20}, passText:'A concrete reason is more persuasive than a request alone.', failText:'Name a specific result or skill that justifies the ask.', neutralText:'Start typing to check.'},
            {label:'Range includes a number', test:{type:'hasNumber', field:'range'}, passText:'Backed by market data, not a feeling.', failText:'Add the benchmarked range you researched.', neutralText:'Start typing to check.'},
            {label:'Offers flexibility', test:{type:'notEmpty', field:'flex'}, passText:'Shows you are negotiating the package, not issuing an ultimatum.', neutralText:'Start typing to check.'},
          ]
        },
      ]
    },
    {
      id: 'compdilemmas', navLabel: 'Compensation Dilemmas',
      tag: 'Low-Pressure Interactive · Self-Select', title: '3 Compensation Moments',
      lede: 'Pick the response you would give, then see the reasoning instantly — no live calling-out, no camera.',
      blocks: [
        { type:'dilemma', scenario:'A recruiter calls for a first screening and asks: "What is your expected CTC?" You have not seen the role details or researched the market yet.', options:[
            {text:'Quote the first number that comes to mind, to get it over with.', verdict:'bad', reveal:'An unresearched number tends to become your ceiling, or rules you out.'},
            {text:'Say you are flexible and will take whatever is offered.', verdict:'bad', reveal:'Signals low confidence and gives away leverage before the conversation starts.'},
            {text:'Say you would like to understand the scope first, ask them for the budgeted range, and offer to share yours after researching.', verdict:'good', reveal:'Keeps the exchange two-sided and protects you from anchoring too low.'},
          ] },
        { type:'dilemma', scenario:'You receive an offer that is below your benchmarked range, and the recruiter says "this is our best and final."', options:[
            {text:'Decline immediately and end the conversation.', verdict:'warn', reveal:'You may be right to walk, but there is often room in the rest of the package, so test that first.'},
            {text:'Accept to avoid risking the offer.', verdict:'warn', reveal:'Understandable, but you can usually ask politely without risking a well-made offer.'},
            {text:'Thank them, share your benchmarked range and reasons, and ask what flexibility exists in bonus, joining terms, or review timing.', verdict:'good', reveal:'Negotiates the whole package respectfully and leaves the relationship intact.'},
          ] },
        { type:'dilemma', scenario:'You have an offer from Company A and an interview still pending with Company B, which you prefer. Company A asks for your decision by Friday.', options:[
            {text:'Accept A, then withdraw from B quietly.', verdict:'warn', reveal:'Safe but it abandons the option you prefer without ever checking its timing.'},
            {text:'Tell A you have another offer that pays more, even though B has not made one.', verdict:'bad', reveal:'Misrepresenting an offer is a serious trust risk and can get an offer withdrawn.'},
            {text:'Tell B honestly that you hold another offer with a deadline, and ask if their process can move faster. Ask A for a short extension if needed.', verdict:'good', reveal:'Honest, standard, and often works — recruiters speed up processes for strong candidates.'},
          ] },
      ]
    },
    {
      id: 'qa', navLabel: 'Closing Q&A',
      tag: 'Module 4', title: 'Asking Smart Questions at the End',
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
      id: 'assignment', navLabel: 'Action Assignment',
      tag: 'Due Before Session 5', title: 'Your Action Assignment',
      lede: 'Four tasks that prepare you for the last stretch of any interview process.',
      blocks: [
        { type:'checklist', id:'assign4', tasks:[
            {title:'Write Your 3-Part "Why Hire You" Pitch', body:'Targeting a specific company and role — not a generic version.'},
            {title:'Pick 3 Closing Questions', body:'Memorize them from the vault above for your next real interview.'},
            {title:'Write Answers to 3 Hard Questions', body:'Choose from the Hard Questions vault the ones you dread most, and write your 4-step version of each.'},
            {title:'Prepare Your Salary Benchmark Range', body:'Using Levels.fyi, AmbitionBox, or Glassdoor, before entering any active recruiter screens.'},
          ]
        },
      ]
    },
  ]
};
