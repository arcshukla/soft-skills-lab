/* =========================================================
   Session 1 — Personal Branding & Digital Presence
   Edit THIS file to change content — never index.html or the engine.
   ========================================================= */
const SESSION_DATA = {
  cohortName: 'GeeksForGeeks Soft Skill Cohort - 3',
  sessionLabel: 'Session 1 of 6',
  eyebrow: 'PHASE 1: PERSONAL BRANDING · SESSION 1 OF 6',
  title: 'Personal Branding & Digital Presence',

  modules: [
    /* ---------------------------------------------------- 1 */
    {
      id: 'why', navLabel: 'Why It Matters',
      tag: 'Module 1', title: 'Your Brand Is Working Even When You\'re Not',
      lede: 'A resume alone does not land a job. Your resume, your LinkedIn profile, and your online footprint work together as a discovery system — and a recruiter runs it long before you ever get on a call. Make it work for you on purpose.',
      blocks: [
        { type:'infoCard', title:'The 3 Questions Every Recruiter Is Silently Asking', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">1</div><div><h3>Can you do the job?</h3><p>Skills and keywords that match the role — visible in your headline, resume, and projects within seconds.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">2</div><div><h3>Have you done it at scale?</h3><p>Numbers, users, team size, data volume. Scale turns "I know it" into "I have used it."</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter">3</div><div><h3>Can we trust your impact?</h3><p>Proof that holds up: linked repos, demos, recommendations, and a profile that tells the same story as your resume.</p></div></div>` },
        { type:'table', headers:['Asset','Its job','One-line rule'], rows:[
          ['Resume','Proof — what you did and what it changed','Metrics over words'],
          ['LinkedIn','Presence — be found, be understood, be trusted','Consistency over virality'],
          ['GitHub / Blog','Evidence — how you actually think and build','Show the work, not the claim'],
          ['Personal website (optional)','Authority — one home for everything','Tailoring over perfection'],
        ] },
        { type:'ratioBar', title:'The 8-Second Scan', segments:[
            {label:'Header & title', pct:20, color:'var(--brand-soft)', legend:'Who are you and what role are you aiming for?'},
            {label:'Projects / experience', pct:50, color:'var(--brand)', legend:'Is there proof, with numbers?'},
            {label:'Skills & links', pct:30, color:'var(--good)', legend:'Do the keywords and the GitHub / LinkedIn links back it up?'},
          ], note:'Recruiters give a resume a few seconds on the first pass. Your job is to make those seconds count — clear structure, one title, numbers where the eye lands.' },
        { type:'examplePair', badLabel:'Three assets, three different stories', goodLabel:'Three assets, one story',
          badBubble:'Resume: "Java Developer". LinkedIn headline: "Aspiring Technology Professional". GitHub: six untouched class assignments.', badWhy:'<b>Why it fails:</b> a recruiter who checks all three cannot tell what you are good at — so trust drops instead of compounding.',
          goodBubble:'Resume: "Backend Engineer — Java, Spring, AWS". LinkedIn headline repeats the same keywords. GitHub: three pinned repos (an order-service API, a Kafka pipeline, a load-test tool) with real READMEs.', goodWhy:'<b>Why it works:</b> each asset reinforces the others, so every extra click makes the recruiter more confident.' },
        { type:'tierCallout',
          beginner:'You may have no job history yet — that is fine. Coursework, personal projects, hackathons, and what you are learning in public all count as proof if you frame them with a problem, a stack, and a result.',
          experienced:'You already have a profile and a resume. Use this session as an audit: most fixes are small, high-leverage edits — a sharper summary, numbers on three bullets, a Featured section, two specific recommendations.' },
        { type:'readMore', title:'Go Deeper', lede:'The full framework behind this session, written up as a guide you can keep.', items:[
            {title:'IMPACT – VISIBLE – CLEAR: The Modern Guide to Resume, LinkedIn & Career Visibility', blurb:'One framework each for your resume, your LinkedIn profile, and your personal website.', url:'https://medium.com/@arc.shukla/impact-visible-clear-the-modern-guide-to-resume-linkedin-career-visibility-43f87778071c'},
          ] },
      ]
    },

    /* ---------------------------------------------------- 2 */
    {
      id: 'linkedin', navLabel: 'LinkedIn Profile',
      tag: 'Module 2', title: 'LinkedIn Is a Discovery Engine, Not an Online Resume',
      lede: 'Recruiters search LinkedIn by keyword. Every section of your profile is either helping you get found, helping you get understood, or doing nothing. Here is how to make each one earn its place.',
      blocks: [
        { type:'infoCard', title:'Visuals: Photo & Banner', html:`<p class="card-note">Use a clear, professional photo (face visible, plain background, good light). Use the banner to say what you do and who you help, for example: <b>"Backend Engineering | Distributed Systems | Building Reliable APIs"</b>. A default grey banner is a wasted billboard.</p>` },
        { type:'ruleCard', letter:'H', title:'The Headline Formula', body:'You get 220 characters, and the headline drives search. Use: <b>[Role / Domain] | Building [Tech Stack] | [Key Achievement or Scale]</b>.' },
        { type:'examplePair', badLabel:'Generic student headline', goodLabel:'Formula headline',
          badBubble:'Student at XYZ College', badWhy:'<b>Why it fails:</b> zero keywords, zero specialization, zero achievement. A recruiter searching "Java" or "backend" will never surface this profile.',
          goodBubble:'Backend Engineer | Building Java, Microservices, AWS | Built systems handling 10k daily users', goodWhy:'<b>Why it works:</b> every segment is a searchable keyword, and the achievement makes it memorable instantly.' },
        { type:'examplePair', badLabel:'Passive job-seeker headline', goodLabel:'Data-focused formula headline',
          badBubble:'Software Engineer looking for opportunities', badWhy:'<b>Why it fails:</b> "looking for opportunities" is about your need, not your value.',
          goodBubble:'Data Analyst | SQL, Python, Tableau | Cut reporting time from 3 days to 4 hours for a 12-person team', goodWhy:'<b>Why it works:</b> a concrete before/after number makes the value tangible instantly.' },
        { type:'infoCard', title:'The "About" Section: Story in Three Blocks', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">1</div><div><h3>The space you work in</h3><p>A human opening: why you build what you build, and the problem area you care about. First person, no job-description voice.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">2</div><div><h3>Your impact, with metrics</h3><p>"Reduced API latency by 40%" beats "responsible for backend" every time. Name your toolkit inside the story.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">3</div><div><h3>What you care about + a call to action</h3><p>Close with what you are looking for or happy to discuss: "Open to backend and platform engineering roles."</p></div></div>` },
        { type:'examplePair', badLabel:'The CV dump', goodLabel:'Space → Impact → Care + CTA',
          badBubble:'I am a Computer Science student at XYZ University. I have knowledge of Java, Python, and SQL. I am looking for internship opportunities. Please contact me if interested.', badWhy:'<b>Why it fails:</b> no hook, no personality, no proof of impact.',
          goodBubble:'I build software because I like turning messy, ambiguous problems into systems that just work. My toolkit: Python, Go, distributed systems, and a healthy obsession with reducing latency. Recently, I cut API response times by 40% on a project simulating 10k concurrent users. Open to discussing backend or platform engineering roles.', goodWhy:'<b>Why it works:</b> a human hook, a toolkit, a measured result, and a clear invitation — in one flowing paragraph.' },
        { type:'infoCard', title:'Experience: Make It Slightly Narrative', html:`<p class="card-note">LinkedIn experience can carry what a one-page resume cannot. Under each role, add <b>links, demos, architecture diagrams, talks, and articles</b> as media. Each one is a credibility signal, and together they turn a list of duties into a story.</p>` },
        { type:'infoCard', title:'LinkedIn SEO: Be Found by the Right Search', html:`<p class="card-note">Repeat your core keywords naturally in the <b>headline, About, experience, and skills</b>. Keep skills to your <b>top 15</b>, ordered by what you want to be hired for, and remove outdated ones. Write "Kafka, event-driven architecture" rather than just "Kafka" — context helps both search and humans.</p>` },
        { type:'tierCallout',
          beginner:'No work history to list? Put your best project or internship under Experience or Projects, add a link, and use the same keywords in your headline and skills.',
          experienced:'Audit for staleness: old tech in skills, an About section written three jobs ago, and a headline that still reads like a job title instead of a value statement.' },
      ]
    },

    /* ---------------------------------------------------- 3 */
    {
      id: 'visibility', navLabel: 'Projects, Featured & Recommendations',
      tag: 'Module 3', title: 'Projects, Featured, Recommendations & Staying Visible',
      lede: 'This is the part of LinkedIn most people skip, and it is where trust is built. Your Projects, Featured section, and Recommendations let other people and real artifacts do the convincing.',
      blocks: [
        { type:'ruleCard', letter:'P', title:'Projects Section', body:'Add each meaningful project with a title, dates, a link, and 2–3 lines in the <b>Problem → Solution → Outcome</b> pattern, plus the tech used. Associate it with the school or job it belongs to, and tag teammates. This is the single best place for a fresher to show proof.' },
        { type:'examplePair', badLabel:'Project listed by name only', goodLabel:'Project with problem, solution, outcome',
          badBubble:'Chat App — made using Node.js.', badWhy:'<b>Why it fails:</b> no problem, no result, no link — nothing for a recruiter to trust or search on.',
          goodBubble:'Real-time Chat App — Problem: group chat lagged past 500 users. Solution: WebSockets with Redis pub/sub. Outcome: 1,000+ concurrent users, ~35% lower latency. Tech: Node.js, WebSockets, Redis. [GitHub + live demo link]', goodWhy:'<b>Why it works:</b> a clear problem, a specific approach, a measured result, searchable keywords, and a link to verify.' },
        { type:'ruleCard', letter:'F', title:'Featured Section', body:'Pin the things you want a visitor to open first: your resume (PDF), your best repo or portfolio, a blog post, a talk or demo video, a case study. Treat it like the front shelf of a shop — 3 to 5 items, best first.' },
        { type:'ruleCard', letter:'R', title:'Recommendations', body:'Ask managers, mentors, teammates, and professors — and make the request specific. A recommendation about one named project is far stronger than a generic "great to work with".' },
        { type:'builder', id:'recask', fields:[
            {id:'person', label:'Who are you asking?', placeholder:'e.g. Priya (my project mentor)'},
            {id:'project', label:'The specific project or moment', placeholder:'e.g. when we scaled the onboarding platform'},
            {id:'topic', label:'What would you like them to speak to?', placeholder:'e.g. how I debugged the slow search and shipped the fix'},
          ],
          previewTemplate:'Hi {{person|[Name]}}, I am updating my LinkedIn and would really value a short recommendation from you. If you are open to it, could you write 3–4 lines about {{project|[the project]}} — especially {{topic|[what you want them to mention]}}? Happy to share a few bullet points to make it quick. Thank you!',
          previewEmpty:'Your recommendation request will assemble here as you type...',
          checks:[
            {label:'Names a specific project or moment', test:{type:'minLength', field:'project', value:10}, passText:'Specific requests get specific, credible recommendations.', failText:'Add a concrete project or moment — not "our time working together".', neutralText:'Start typing to check.'},
            {label:'Asks them to speak to something concrete', test:{type:'minLength', field:'topic', value:15}, passText:'You have told them what a useful recommendation would cover.', failText:'Say what you would like them to mention — make it easy to write.', neutralText:'Start typing to check.'},
          ]
        },
        { type:'infoCard', title:'A Weekly Visibility Routine (about 30 minutes)', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">1</div><div><h3>One post</h3><p>A lesson, an insight, or a small build log — not a polished article.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">2</div><div><h3>Two thoughtful comments</h3><p>On people you admire. Add a perspective, ask a real follow-up, or share a related lesson.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">3</div><div><h3>Five meaningful connections</h3><p>With a short personal note. Consistency beats virality.</p></div></div>` },
        { type:'examplePair', badLabel:'The empty comment', goodLabel:'The perspective comment',
          badBubble:'Great post! Very insightful 👍', badWhy:'<b>Why it fails:</b> could be posted on literally any content ever published — proves you read the headline, not the post.',
          goodBubble:'This mirrors what we hit scaling our checkout service last year — curious how you handled cache invalidation across regions? We ended up eating some stale-read bugs before landing on a TTL-based approach.', goodWhy:'<b>Why it works:</b> adds a real experience, asks a specific question, and signals genuine hands-on knowledge.' },
        { type:'examplePair', badLabel:'The self-promotion comment', goodLabel:'The lesson-sharing comment',
          badBubble:'Nice! I also write about this on my blog, check it out: [link]', badWhy:'<b>Why it fails:</b> hijacks someone else\'s post to promote yourself — reads as opportunistic, not engaged.',
          goodBubble:'Learned this the hard way on a side project — assumed the cache would just invalidate itself and shipped a nasty bug to prod. Would love to know if you hit any edge cases with concurrent writes.', goodWhy:'<b>Why it works:</b> shares a real lesson without self-promoting, and the follow-up question invites a genuine reply.' },
        { type:'table', headers:['Platform','What belongs here'], rows:[
          ['LinkedIn','Career narrative, achievements, industry insights'],
          ['GitHub','Code quality, project depth, collaboration'],
          ['Medium / blog','Technical breakdowns — "How I solved X using Y"'],
          ['Instagram / Twitter','Keep personal separate — audit privacy settings'],
        ] },
      ]
    },

    /* ---------------------------------------------------- 4 */
    {
      id: 'resume', navLabel: 'Resume Architecture',
      tag: 'Module 4', title: 'The IMPACT Resume: Proof, Not Duties',
      lede: 'Your resume\'s job is to be proof. Build it with the IMPACT framework — Identity, Metrics, Performance, Abilities, Credentials, Tailoring — and turn every duty into a measured outcome.',
      blocks: [
        { type:'infoCard', title:'IMPACT: One Letter per Section', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">I</div><div><h3>Identity (header)</h3><p>Say who you are in about 3 seconds: name, <b>one</b> target title, location, contact, LinkedIn / portfolio. No photo, no icons, no stack of job titles.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">M</div><div><h3>Metrics (summary)</h3><p>Role + Years + Domain + Scale + Outcomes. Proof, not adjectives.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">P</div><div><h3>Performance (experience & projects)</h3><p>Outcomes, not responsibilities. 3–5 bullets per role, each with impact and a number wherever possible.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">A</div><div><h3>Abilities (skills)</h3><p>Group them (Core, Tools, Platforms, Leadership), mirror the job description, drop outdated tech. No rating bars.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">C</div><div><h3>Credentials (education)</h3><p>Degree, institution, year. Certifications only if recent or relevant.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter">T</div><div><h3>Tailoring</h3><p>The biggest mistake is one resume for every job. Adjust the summary, reorder bullets, and mirror keywords for each application.</p></div></div>` },
        { type:'examplePair', badLabel:'Vague summary', goodLabel:'Metric-driven summary',
          badBubble:'Passionate leader with strong leadership and communication skills, looking for a challenging role.', badWhy:'<b>Why it fails:</b> adjectives anyone can claim, and nothing a recruiter can verify.',
          goodBubble:'Backend engineer with 4 years in fintech. Built payment services processing 2M transactions a month, cut checkout failures by 30%, and mentored 3 junior engineers.', goodWhy:'<b>Why it works:</b> role, years, domain, scale, and outcomes — proof in two lines.' },
        { type:'ruleCard', letter:'XYZ', title:'The XYZ Rule for Every Bullet', body:'"Accomplished <b>X</b>, as measured by <b>Y</b>, by doing <b>Z</b>." Convert the STAR story behind the work into one XYZ line.' },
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
          beginner:'No real numbers yet? Use the 4 proxies above — test coverage, latency, scale context, or relative improvement — and always label an estimate as an estimate.',
          experienced:'A suspiciously precise, unexplained number damages credibility if an interviewer asks how you measured it. Keep your numbers defensible, and keep to 1–2 pages (two at most for senior roles).' },
        { type:'infoCard', title:'The Modular Cover Letter', html:'<p class="card-note">Swap only three pieces per application — everything else stays: <b>1) The Hook</b> (name the role and company specifically), <b>2) The Proof Block</b> (top 2 bullets matched to the job description + 3 keywords), <b>3) Call to Action</b> (request a meeting, share your portfolio). Total tailoring time: under 5 minutes.</p>' },
        { type:'readMore', title:'Go Deeper', lede:'A full walkthrough of the one-page student resume, with a checklist to test yours against.', items:[
            {title:'The Perfect One-Page Resume for Students: Format, Mistakes to Avoid & Must-Haves', blurb:'Layout, section order, common mistakes, and a pre-submission checklist.', url:'https://medium.com/@arc.shukla/the-perfect-one-page-resume-for-students-format-mistakes-to-avoid-and-must-haves-5f5700e6ab81'},
            {title:'IMPACT – VISIBLE – CLEAR: The Modern Guide', blurb:'The full IMPACT resume framework alongside LinkedIn and website frameworks.', url:'https://medium.com/@arc.shukla/impact-visible-clear-the-modern-guide-to-resume-linkedin-career-visibility-43f87778071c'},
          ] },
      ]
    },

    /* ---------------------------------------------------- 5 */
    {
      id: 'template', navLabel: 'Sample Resume',
      tag: 'Module 5', title: 'A One-Page Resume You Can Copy the Structure Of',
      lede: 'Here is the structure that works for students, interns, and early-career engineers: one page, single column, plain text, projects front and center. Names and numbers below are placeholders — replace them with your own real ones.',
      blocks: [
        { type:'infoCard', title:'Sample: Student / Intern Resume', html:`
          <div class="resume-sheet">
            <h4>Firstname Lastname</h4>
            <div class="rs-contact">City, Country &nbsp;|&nbsp; +00 00000 00000 &nbsp;|&nbsp; name@email.com &nbsp;|&nbsp; linkedin.com/in/yourname &nbsp;|&nbsp; github.com/yourname</div>

            <div class="rs-sec">Education</div>
            <div class="rs-row"><span>B.Tech in Computer Science, Your Institute Name</span><span>2022 – 2026</span></div>
            <div>CGPA: 8.4 / 10 &nbsp;|&nbsp; Relevant coursework: Data Structures, DBMS, Operating Systems, Computer Networks</div>

            <div class="rs-sec">Projects</div>
            <div class="rs-row"><span>Real-Time Chat Application</span><span>github.com/yourname/chat</span></div>
            <ul>
              <li>Built a group chat app using <b>Node.js, WebSockets, and Redis</b> to fix message lag at higher user counts.</li>
              <li>Supported <b>1,000+ concurrent users</b> and reduced message latency by <b>35%</b> using Redis pub/sub.</li>
            </ul>
            <div class="rs-row"><span>Order Tracking REST API</span><span>github.com/yourname/orders</span></div>
            <ul>
              <li>Designed 12 REST endpoints in <b>Spring Boot with PostgreSQL</b> for a small retail inventory use case.</li>
              <li>Added caching and indexes, cutting average response time from 420 ms to <b>180 ms</b> across a 10k-record test set.</li>
            </ul>

            <div class="rs-sec">Experience</div>
            <div class="rs-row"><span>Software Engineering Intern, Company Name</span><span>Jun 2025 – Aug 2025</span></div>
            <ul>
              <li>Automated a manual QA report with Python, saving the team about <b>3 hours per week</b>.</li>
              <li>Wrote 40+ unit tests, raising module coverage from <b>45% to 78%</b>.</li>
            </ul>

            <div class="rs-sec">Skills</div>
            <div><b>Languages:</b> Java, Python, JavaScript, SQL &nbsp;|&nbsp; <b>Frameworks:</b> Spring Boot, Node.js, React &nbsp;|&nbsp; <b>Tools:</b> Git, Docker, Postman &nbsp;|&nbsp; <b>Databases:</b> PostgreSQL, MongoDB, Redis</div>

            <div class="rs-sec">Achievements</div>
            <ul><li>Top 10 finalist, college hackathon (60+ teams) &nbsp;|&nbsp; AWS Cloud Practitioner certified</li></ul>
          </div>
          <p class="resume-note">Layout: one page, single column, 10.5–11 pt Arial or Times New Roman, black with one accent colour, line spacing of at least 1.15. Save as <b>Firstname_Lastname_Resume.pdf</b>.</p>` },
        { type:'infoCard', title:'Why Each Section Is Where It Is', html:`
          <p class="card-note"><b>Education near the top</b> because it is your strongest credential at this stage. <b>Projects before experience</b> because they are your main proof if internships are short or few. <b>Skills grouped by category</b>, not a long unstructured list. <b>Achievements last</b> and optional. Every project follows <b>Problem / Solution / Impact / Technologies / Link</b>.</p>` },
        { type:'infoCard', title:'For Experienced Professionals: The Summary Line', html:`
          <p class="card-note">Replace the education-first layout with a short summary at the top, then experience. Use <b>Role + Years + Domain + Scale + Outcomes</b>, for example: <i>"Platform engineer with 8 years in logistics tech. Led a team of 6 to scale an order platform to 5M shipments a month and cut deployment time by 60%."</i> Keep to two pages at most and tailor it per role.</p>` },
        { type:'builder', id:'summary', fields:[
            {id:'role', label:'Role', placeholder:'e.g. Backend engineer'},
            {id:'years', label:'Years + Domain', placeholder:'e.g. 4 years in fintech'},
            {id:'scale', label:'Scale', placeholder:'e.g. payment services processing 2M transactions a month'},
            {id:'outcome', label:'Outcome (with a number)', placeholder:'e.g. cut checkout failures by 30%'},
          ],
          previewTemplate:'{{role|[Role]}} with {{years|[Years + domain]}}. Built {{scale|[scale]}} and {{outcome|[outcome]}}.',
          previewEmpty:'Your summary will assemble here as you type...',
          checks:[
            {label:'Years and domain are stated', test:{type:'hasNumber', field:'years'}, passText:'Recruiters can place your level immediately.', failText:'Add the number of years (or "final-year student") and your domain.', neutralText:'Start typing to check.'},
            {label:'Scale is stated', test:{type:'notEmpty', field:'scale'}, passText:'Scale turns "I know it" into "I have used it."', neutralText:'Start typing to check.'},
            {label:'Outcome includes a number', test:{type:'hasNumber', field:'outcome'}, passText:'Proof, not adjectives.', failText:'Add a metric, even an honest estimate.', neutralText:'Start typing to check.'},
            {label:'No empty buzzwords', test:{type:'excludesAny', field:'role', values:['passionate','hardworking','team player','dynamic','motivated']}, passText:'Clean and concrete.', failText:'Swap adjectives like "passionate" for something provable.', neutralText:'Start typing to check.'},
          ]
        },
        { type:'readMore', title:'Go Deeper', items:[
            {title:'The Perfect One-Page Resume for Students', blurb:'The full format guide and the pre-submission checklist behind this sample.', url:'https://medium.com/@arc.shukla/the-perfect-one-page-resume-for-students-format-mistakes-to-avoid-and-must-haves-5f5700e6ab81'},
          ] },
      ]
    },

    /* ---------------------------------------------------- 6 */
    {
      id: 'ats', navLabel: 'ATS & Workday',
      tag: 'Module 6', title: 'ATS Is Not Your Enemy — Misunderstanding It Is',
      lede: 'An ATS is a mix of parsing, indexing, and recruiter search. It matters at two moments: when you upload (is your resume parsed correctly?) and when a recruiter searches (do your keywords match?). At most levels it decides whether you are findable, more often than it rejects you.',
      blocks: [
        { type:'infoCard', title:'SCAN: Four Habits That Keep You Parseable', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">S</div><div><h3>Skills & keywords</h3><p>Mirror the exact wording of the job description, with context: "Kafka, event-driven architecture" rather than just "Kafka".</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">C</div><div><h3>Clean formatting</h3><p>Standard fonts (Calibri, Arial, Times New Roman). No tables, text boxes, icons, or graphics — they often fail to parse.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter">A</div><div><h3>Action-oriented language</h3><p>Start bullets with strong verbs. Drop "responsible for", "worked on", and "helped with".</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter">N</div><div><h3>No confusion</h3><p>Consistent date formats, and a one-line explanation for any career break.</p></div></div>` },
        { type:'table', headers:['Myth','Reality'], rows:[
          ['ATS automatically rejects most resumes','It mostly decides whether you are searchable and how your profile is parsed'],
          ['Any section name works if the content is good','Systems like Workday recognise a fixed set of sections; others can get merged into the nearest job'],
          ['One resume works everywhere','Keep a plain, standardised version for the system and a richer one for humans'],
          ['Using a system-friendly version is gaming it','It is understanding how the system reads you'],
        ] },
        { type:'infoCard', title:'Workday Edge Cases to Avoid', html:`<p class="card-note">Workday prefers wording that is simple, canonical, and repetitive; decorative or marketing language tends to get dropped. These are practical observations, not official Workday documentation.</p>` },
        { type:'table', headers:['Area','Avoid','Prefer'], rows:[
          ['Company names','Legal names and suffixes: "Oracle Corporation India Pvt Ltd"','The public name from the company\'s LinkedIn page: "Oracle"'],
          ['Job titles','Commas, slashes, custom titles: "Director — Platform & Product"','A standard title: "Engineering Director" (real title can stay in the human version)'],
          ['Dates','"Jan\'20 — Present", "2020–Now", "FY20–FY25"','"Jan 2020 — Present"'],
          ['Special characters','Arrows, ✓ ✦ ★, em dashes, smart quotes, nested bullets','Plain hyphens, standard bullets, straight quotes'],
          ['Section headers','"Achievements", "Thought Leadership", "Awards & Recognition"','Fold key points into Experience bullets, or fix them in the profile after import'],
          ['Skills','Skill clouds and "Languages: Java | Python" labels','A plain comma-separated list'],
          ['Education','"MCA", university abbreviations','"Master of Computer Applications (MCA)", full institution name'],
          ['Abbreviations','Internal acronyms and product brand names','Spell out once, then abbreviate: "Maersk Project Logistics (MPL)"'],
          ['Links & email','mailto: and http:// links in the body','Plain email and a LinkedIn URL without the protocol'],
        ] },
        { type:'infoCard', title:'Two Resumes, One Source of Truth', html:`<p class="card-note">Treat <b>LinkedIn as the source of truth</b>, your <b>resume as the storytelling document</b>, and a <b>system-friendly version as the gate you pass through</b>. After you upload, always open the parsed profile and correct dropped or merged fields. Early-career roles in the system version can stay as one line: <b>Title | Company | Location | Dates</b>.</p>` },
        { type:'examplePair', badLabel:'Creative layout, hard to parse', goodLabel:'Plain layout, easy to parse',
          badBubble:'Two-column resume with skill-rating bars, icons for phone and email, a table for experience, and a section called "Thought Leadership".', badWhy:'<b>Why it fails:</b> columns, tables, and icons often scramble in a parser, and a non-standard section can get attached to the wrong job.',
          goodBubble:'Single column. Standard headings (Education, Projects, Experience, Skills). Plain bullets. Dates written "Jun 2025 — Aug 2025". Saved as Firstname_Lastname_Resume.pdf.', goodWhy:'<b>Why it works:</b> every field lands where the system expects it, so a recruiter\'s keyword search can actually find you.' },
        { type:'checklist', id:'atscheck', tasks:[
            {title:'Keywords from the job description appear naturally', body:'In the summary, skills, and at least two bullets.'},
            {title:'Every major project or role has a number', body:'Even an honest estimate.'},
            {title:'Plain formatting, standard fonts, no tables or icons', body:'Single column, no text boxes.'},
            {title:'Dates, company names, and titles use canonical forms', body:'Match your LinkedIn page.'},
            {title:'Saved as a PDF with a professional file name', body:'Firstname_Lastname_Role.pdf'},
          ]
        },
        { type:'readMore', title:'Go Deeper', lede:'Two short reads from the field on how these systems actually behave.', items:[
            {title:'ATS Is Not Your Enemy — Misunderstanding It Is', blurb:'Myths vs. facts, section names, titles, and how to keep two resume versions.', url:'https://medium.com/@arc.shukla/ats-is-not-your-enemy-misunderstanding-it-is-404405c94b18'},
            {title:'Workday Resume Metadata: Keywords & Edge Cases to Avoid', blurb:'A 14-point list of parser and index traps, with safer alternatives.', url:'https://medium.com/@arc.shukla/workday-resume-metadata-keywords-edge-cases-to-avoid-0b2607c9aca4'},
          ] },
      ]
    },

    /* ---------------------------------------------------- 7 */
    {
      id: 'portfolio', navLabel: 'GitHub, Blog & Website',
      tag: 'Module 7', title: 'GitHub as a Living Portfolio, Plus Blog and Website',
      lede: 'A green contribution graph is not enough. Recruiters want to see how you think — a well-documented project beats ten empty repos.',
      blocks: [
        { type:'examplePair', badLabel:'The one-liner README', goodLabel:'The landing-page README',
          badBubble:'This is a project I made for my course. It uses Python and does some stuff with data.', badWhy:'<b>Why it fails:</b> no problem statement, no setup steps, no visuals.',
          goodBubble:'## Problem\nRetail teams manually reconcile inventory across 3 warehouses, taking 2+ hours/day.\n\n## What it does\nSyncs inventory in real time using a Kafka event pipeline.\n\n## Setup\n1. clone repo  2. docker-compose up  3. visit localhost:3000', goodWhy:'<b>Why it works:</b> a stranger understands the problem, the solution, and how to run it in under 30 seconds.' },
        { type:'ruleCard', letter:'1', title:'Pin 3–6 Strategic Repos', body:'Curate repos that tell a coherent story about your skills — not just class assignments. Recruiters often check GitHub before an interview, so keep READMEs current.' },
        { type:'ruleCard', letter:'2', title:'Technical Blogging', body:'"How I solved X using Y", "Lessons from building Z", or a concept breakdown — cross-link from LinkedIn and GitHub so credibility compounds across channels.' },
        { type:'infoCard', title:'A Personal Website (Optional): CLEAR', html:`
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">C</div><div><h3>Core message</h3><p>A hero section that says who you are, what you do, and who it helps.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">L</div><div><h3>Leadership story</h3><p>Themes — scale, impact, leadership — not a copy of the resume.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">E</div><div><h3>Evidence</h3><p>Case studies, architecture designs, articles, talks, testimonials.</p></div></div>
          <div class="rule-card" style="margin:0 0 10px;"><div class="rule-letter soft">A</div><div><h3>Assets</h3><p>Resume, LinkedIn, GitHub, and blog — easy to find.</p></div></div>
          <div class="rule-card" style="margin:0;"><div class="rule-letter soft">R</div><div><h3>Reach</h3><p>A clear way to contact you, and a clear call to action.</p></div></div>` },
      ]
    },

    /* ---------------------------------------------------- 8 */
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
            {title:'About section tells a story with impact and a call to action', body:'The space you work in, your impact with metrics, and what you care about.'},
            {title:'Projects and Featured sections are filled in', body:'Each project has a problem, solution, outcome, and a link.'},
            {title:'Two specific recommendations requested', body:'Each names a project, not just "working together".'},
            {title:'3–6 pinned repos tell one coherent story', body:'Not just class assignments — a specialization is visible.'},
            {title:'Resume is single-column, plain text, PDF', body:'No skill bars, no photo, no multi-color text.'},
          ]
        },
      ]
    },

    /* ---------------------------------------------------- 9 */
    {
      id: 'assignment', navLabel: 'Action Assignment',
      tag: 'Due Before Session 2', title: 'Your Action Assignment',
      lede: 'A 7-day plan. Do one step a day, or batch them over a weekend — then bring your updated resume and profile links to discuss.',
      blocks: [
        { type:'checklist', id:'assign1', tasks:[
            {title:'Day 1 — Fix your resume summary', body:'Role + Years + Domain + Scale + Outcomes, with no adjectives.'},
            {title:'Day 2 — Add metrics to 3 bullets', body:'Apply the XYZ formula; use an honest estimate if you have to.'},
            {title:'Day 3 — Rewrite your LinkedIn headline and About', body:'Headline formula, then a three-block story.'},
            {title:'Day 4 — Clean up skills and Featured', body:'Top 15 skills only; pin your resume, best repo, and one write-up.'},
            {title:'Day 5 — Upgrade one README and one project entry', body:'Problem, solution, setup steps, and a link.'},
            {title:'Day 6 — Post once and request two recommendations', body:'A small insight or build log; specific requests to two people.'},
            {title:'Day 7 — Final review', body:'Save as Firstname_Lastname_Role.pdf and check that resume, LinkedIn, and GitHub tell the same story.'},
          ]
        },
      ]
    },
  ]
};
