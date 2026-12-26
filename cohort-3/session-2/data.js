/* =========================================================
   Session 2 — Outbound Strategy & First Impressions
   Condensed from Cohort 2 Sessions 3 (Outbound Strategy &
   Handling Recruiters) & 4 (Interview Etiquette & First
   Impressions). Edit THIS file to change content.
   ========================================================= */
const SESSION_DATA = {
  cohortName: 'GeeksForGeeks Soft Skill Cohort - 3',
  sessionLabel: 'Session 2 of 6',
  eyebrow: 'PHASE 1: GETTING IN THE ROOM · SESSION 2 OF 6',
  title: 'Outbound Strategy & First Impressions',

  modules: [
    {
      id: 'why', navLabel: 'Why Outbound Works',
      tag: 'Module 1', title: 'Why Outbound Works',
      lede: 'The moment a job goes live, it collects 500+ ATS applications within 48 hours — most recruiters review only the top 10%. A concise, direct message bypasses that queue entirely, landing on a decision-maker\'s screen before the pile even forms.',
      blocks: [
        { type:'tierCallout',
          beginner:'Cold outreach feels uncomfortable the first time for almost everyone. The discomfort is misleading you — see the fear-vs-reality list below before you write off the idea.',
          experienced:'You may already network informally. The shift here is making it a repeatable system: a template, a 5-minute ask, and a follow-up cadence — not a one-off favor you call in occasionally.' },
        { type:'accordion', items:[
            {tag:'The Fear', q:'"This is basically spam — I\'d be bothering a stranger."', a:'<b>The Reality:</b> spam is mass, generic, and asks the reader to do work. A 40-word note about <i>their</i> team, asking for 5 minutes, is closer to networking than spam — the difference is specificity.'},
            {tag:'The Fear', q:'"They\'ll think I\'m desperate for sending this."', a:'<b>The Reality:</b> recruiters cold-message candidates every day — it\'s a normal part of how tech hiring works on both sides. Reaching out first reads as initiative, not desperation.'},
            {tag:'The Fear', q:'"What if they just say no?"', a:'<b>The Reality:</b> a "no" costs 10 seconds. Never sending at all costs you the interview, guaranteed. One reply per 8–10 well-targeted messages is a normal, winning rate.'},
            {tag:'The Fear', q:'"I don\'t know anyone there — why would they reply?"', a:'<b>The Reality:</b> cold outbound relies on relevance, not a personal connection. A message naming a real team, project, or problem gets read on its merits.'},
          ] },
      ]
    },
    {
      id: 'rules', navLabel: 'Core Rules & Audience',
      tag: 'Module 2', title: 'The 3 Core Rules of Cold Outreach',
      lede: 'Every rule has a reason — understanding the why is what makes it stick.',
      blocks: [
        { type:'ruleCard', letter:'A', title:'Keep It Under 75 Words', body:'Recruiters scan on mobile between meetings. The instant a message requires scrolling, it gets marked "read for later" — which usually means never.' },
        { type:'examplePair', badLabel:'177 words', goodLabel:'41 words',
          badBubble:'Hello, I hope this email finds you well. My name is Arjun and I am a final year Computer Science student currently exploring exciting new opportunities... [continues for 3 more scrolls]', badWhy:'<b>Why it fails:</b> requires 3+ screen scrolls on mobile — the ask never gets reached.',
          goodBubble:'Hi Priya — noticed your team is scaling the payments pipeline. I built a similar event-driven system handling 2M+ txns/day at a campus fintech project. Open to a quick 5-min chat this week to see if it\'s relevant?\n\n— Arjun', goodWhy:'<b>Why it works:</b> fits in one glance, states value immediately, ends with a low-friction ask.' },
        { type:'ruleCard', letter:'B', title:'Cut the Generic Fluff', body:'"I hope this finds you well" signals mass-produced spam immediately. Lead with "I built X to solve Y" instead of "I need a job."' },
        { type:'ruleCard', letter:'C', title:'Ask for 5 Minutes, Not 30', body:'A 30-minute request feels like a calendar commitment. A 5-minute sanity check feels low-risk and easy to accept.' },
        { type:'table', headers:['Dimension','Recruiter / TA','Engineering Manager'], rows:[
          ['Primary KPI','Time-to-hire, pipeline volume','System stability, delivery velocity'],
          ['Main pain point','Unqualified candidates','Unfilled roles slowing ship dates'],
          ['Emphasize','Core skills, experience, domain','Technical trade-offs, system impact'],
        ] },
        { type:'infoCard', title:'Spot the Audience', html:'<p class="card-note">Pick who\'s most likely speaking, then see the reasoning — the language gives it away once you know what to listen for.</p>' },
        { type:'dilemma', scenario:'"I noticed you\'re scaling the payments team and have 3 open backend reqs this quarter."', options:[
            {text:'Recruiter / TA', verdict:'good', reveal:'Pipeline volume and role-count language is a recruiter\'s world, not an engineer\'s.'},
            {text:'Engineering Manager', verdict:'bad', reveal:'Actually Recruiter / TA — "3 open reqs" is pipeline-volume language, not a technical lead-in.'},
          ] },
        { type:'dilemma', scenario:'"I read your write-up on migrating the monolith to microservices — I hit the same data-consistency wall last year."', options:[
            {text:'Recruiter / TA', verdict:'bad', reveal:'Actually Engineering Manager — this speaks to technical architecture and trade-offs, not pipeline metrics.'},
            {text:'Engineering Manager', verdict:'good', reveal:'Speaks to technical architecture and trade-offs — a hiring manager\'s priority, not pipeline metrics.'},
          ] },
        { type:'dilemma', scenario:'"I\'m currently serving notice and can join within 3 weeks, open to backend or infra roles."', options:[
            {text:'Recruiter / TA', verdict:'good', reveal:'Notice period and role flexibility are exactly what a recruiter screens for first.'},
            {text:'Engineering Manager', verdict:'bad', reveal:'Actually Recruiter / TA — notice period and role flexibility are recruiter screening criteria, not engineering concerns.'},
          ] },
      ]
    },
    {
      id: 'playbook', navLabel: 'Playbook & Scenarios',
      tag: 'Module 3', title: 'Templates, Follow-Ups & Tough Conversations',
      lede: 'High-converting templates per audience, the follow-up rule, and self-browse answers to the conversations every job-seeker eventually hits.',
      blocks: [
        { type:'infoCard', title:'The Golden Follow-Up Rule', html:'<p class="card-note">Follow up 3–5 days after your first message — always with a <b>value-add</b>, never just "checking in." Over 50% of cold conversions happen on the first follow-up.</p>' },
        { type:'examplePair', badLabel:'The bare nudge', goodLabel:'The value-add nudge',
          badBubble:'Hi, just checking in to see if you had a chance to look at my message. Let me know!', badWhy:'<b>Why it fails:</b> gives zero new reason to reply — adds guilt without adding value.',
          goodBubble:'Hi Priya, quick update since my last note — we just shipped a caching layer that cut p99 latency by 40%. Thought this might align with what your team is tackling. Still open for a 5-minute touchpoint this week!', goodWhy:'<b>Why it works:</b> gives a fresh, concrete reason to re-engage.' },
        { type:'vault', items:[
            {category:'Salary', q:'"What are your salary expectations?"', a:'<b>Strategy — Range Anchoring:</b> a rigid single number too early caps your leverage. Give a realistic market range and signal fit matters most. <br><br><b>Try:</b> "Based on similar roles at this level, I\'m looking in the ₹10–14 LPA range — though the technical fit and scope matter most to me."'},
            {category:'Decline', q:'An inbound offer for an under-leveled role', a:'<b>Strategy — Relationship Nurturing:</b> rejecting abruptly closes doors permanently. Thank them, define your target level, offer to stay on their radar or refer a peer.'},
            {category:'Silence', q:'Recruiter goes silent after initial contact', a:'<b>Strategy — Professional Nudge:</b> silence usually means shifting priorities, not rejection. Send one polite, low-friction timeline query after 4–5 business days — not three in a week.'},
            {category:'No roles', q:'"We don\'t have any openings right now."', a:'<b>Strategy — Redirect to the Long Game:</b> a closed door today isn\'t closed forever. Ask to check back in a couple of months, or ask about a different team.'},
            {category:'Why switch', q:'"Why are you looking to leave / switch fields?"', a:'<b>Strategy — Forward-Looking, Never Negative:</b> frame the move around what you\'re moving toward, not what you\'re running from. Bad-mouthing a current employer raises a red flag.'},
            {category:'On the spot', q:'"Can you hop on a call right now?"', a:'<b>Strategy — Buy Time Without Losing the Opening:</b> it\'s fine to ask for a scheduled slot instead. "I\'d love to — I\'m stepping into something right now, could we set up 15 minutes tomorrow instead?"'},
          ] },
      ]
    },
    {
      id: 'presence', navLabel: 'Virtual Presence & Crisis',
      tag: 'Module 4', title: 'The Virtual Stage & Crisis Recovery',
      lede: 'Camera at eye level, light facing you, a dedicated mic. The first 5 minutes set the tone — and when something goes wrong mid-interview, how you recover matters more than the glitch itself.',
      blocks: [
        { type:'ruleCard', letter:'A', title:'The 60–90 Second Pitch', body:'A tight Present → Past → Future structure (current strength → past impactful metric → why this role) shows structured thinking.' },
        { type:'ruleCard', letter:'B', title:'Pivot From Monologue to Check-In', body:'Add lightweight check-ins like "Does that make sense, or would you like me to dive deeper?" — converts an interrogation into a collaborative session.' },
        { type:'vault', items:[
            {category:'Tech fails', q:'Scenario 1 — Tech Meltdown', a:'<b>What usually goes wrong:</b> panics, stammers, over-apologizes for 3 minutes. <br><b>Recovery:</b> "My apologies — it looks like my stream glitched. Give me 10 seconds to switch to my backup line." Calm, specific, time-boxed.'},
            {category:'Disengaged', q:'Scenario 2 — The Distracted Interviewer', a:'<b>What usually goes wrong:</b> gets flustered, speeds up, starts rambling. <br><b>Recovery:</b> "I\'ll pause there for a second — does that make sense, or should I dive deeper into the indexing approach?" A direct question resets the dynamic.'},
            {category:'Knowledge gap', q:'Scenario 3 — "I Have No Idea"', a:'<b>What usually goes wrong:</b> fakes an answer or freezes. <br><b>Recovery:</b> "I haven\'t worked directly with that in production, but based on a similar concept, here\'s how I\'d approach diagnosing it..." Honest, then pivots to reasoning.'},
            {category:'Self-correct', q:'Scenario 4 — Catching Your Own Mistake', a:'<b>What usually goes wrong:</b> notices the flaw mid-answer, tries to gloss over it. <br><b>Recovery:</b> "Stepping back — I notice a bottleneck here if traffic spikes. Let me refactor to handle concurrency better." Self-correction signals rigor.'},
            {category:'Time', q:'Scenario 5 — Running Out of Time', a:'<b>What usually goes wrong:</b> rushes broken code in the last 60 seconds. <br><b>Recovery:</b> "Since we have 2 minutes left, let me talk you through the remaining logic and edge cases instead of rushing the syntax."'},
          ] },
      ]
    },
    {
      id: 'practice', navLabel: 'Practice Tools',
      tag: 'Live Tools · Self-Paced', title: 'Message Inspector & Pitch Timer',
      lede: 'Draft and time your own material privately — no messages or video pulled on screen without you choosing to share them.',
      blocks: [
        { type:'builder', id:'outreach', fields:[
            {id:'msg', label:'Draft a 50–75 Word Outreach Message', placeholder:'Hi [Name], noticed your team is...'},
          ],
          previewTemplate:'{{msg}}',
          previewEmpty:'Start drafting — your message checks live against the 3 core rules.',
          checks:[
            {label:'Under 75 words', test:{type:'maxWords', field:'msg', value:75}, passText:'Scannable in one glance on mobile.', failText:'Trim it — a long message gets marked "read for later."', neutralText:'Start typing to check.'},
            {label:'No generic fluff phrases', test:{type:'excludesAny', field:'msg', values:['i hope this email finds you well','i hope this finds you well','to whom it may concern','passionate about technology','looking for job opportunities']}, passText:'Reads as specific, not templated.', failText:'Found a generic opener — replace with a line proving you looked at their actual work.', neutralText:'Start typing to check.'},
            {label:'Ask is light (not 30+ minutes)', test:{type:'excludesAny', field:'msg', values:['30 minute','30-minute','in detail','walk through my background']}, passText:'Low-friction ask — easy to say yes to.', failText:'A heavy ask ("30 minutes", "in detail") feels like a calendar commitment before trust is built. Ask for 5 minutes instead.', neutralText:'Start typing to check.'},
          ]
        },
        { type:'timer', id:'pitch', stages:[ {label:'Present → Past → Future Pitch', seconds:90} ] },
        { type:'infoCard', title:'Curveball Practice Bank', html:'<p class="card-note">Read one, look away, then say your recovery out loud before checking the tip — practice this solo as many times as you like.</p>' },
        { type:'accordion', items:[
            {q:'Your audio glitches mid-answer.', a:'<b>Recovery:</b> "My apologies — switching to my backup line, give me 10 seconds." Stay calm, don\'t over-apologize.'},
            {q:'"Can you walk me through a time this design would fail at scale?"', a:'<b>Recovery:</b> name the actual bottleneck honestly, then propose the fix — don\'t defend the original design past the point it holds up.'},
            {q:'The interviewer interrupts with a much harder follow-up.', a:'<b>Recovery:</b> take the 2-second pause, acknowledge the shift ("good question — let me think through that"), then answer at your own pace.'},
          ] },
        { type:'infoCard', title:'Post-Interview Thank-You Template', html:`<div class="bubble">Subject: Thank you — [Role Title] Interview / [Your Name]

Hi [Interviewer Name],
Thank you for taking the time to speak today! I really enjoyed our discussion around [specific topic discussed].
Our chat reinforced my excitement about the [Role Title] position and the engineering challenges [Company Name] is tackling.

Looking forward to the next steps!
Best, [Your Name] | [LinkedIn Link]</div><p class="card-note" style="margin-top:10px;">Send within 12–24 hours, citing a specific technical point — generic "thank you for your time" notes get ignored.</p>` },
      ]
    },
    {
      id: 'assignment', navLabel: 'Action Assignment',
      tag: 'Due Before Session 3', title: 'Your Action Assignment',
      lede: 'Three concrete tasks that move you from theory to pipeline.',
      blocks: [
        { type:'checklist', id:'assign2', tasks:[
            {title:'Send 3 Real Outreach Messages', body:'Real company, real name, real role — using the 75-word rule and a value-first opener.'},
            {title:'Set a Follow-Up Reminder', body:'3–5 days out, with a value-add ready, for each message sent.'},
            {title:'Record Your 60–90 Second Pitch', body:'Time it, self-audit for pacing, and keep the crisis recovery scripts handy for your next real interview.'},
          ]
        },
      ]
    },
  ]
};
