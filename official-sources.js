/* Stanford / Harvard / MIT direct publisher audit — Dec 27, 2026.
 * Entries retain their IDs and source videos for saved progress and earlier editions.
 * Some course pages expose only companion materials; those are labeled clearly.
 * Public availability of a page does not imply all graded work is public.
 */
(() => {
  const verified = {
  "c1": "https://cs50.harvard.edu/ai/",
  "c2": "https://stanford-cs221.github.io/autumn2021/",
  "c3": "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/",
  "c4": "https://cs50.harvard.edu/x/weeks/ai/",
  "c5": "https://cs50.harvard.edu/python/",
  "c6": "https://cs50.harvard.edu/x/",
  "c7": "https://stat110.hsites.harvard.edu/",
  "c8": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
  "c9": "https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/",
  "c10": "https://ocw.mit.edu/courses/6-0002-introduction-to-computational-thinking-and-data-science-fall-2016/",
  "c11": "https://cs229.stanford.edu/syllabus-autumn2018.html",
  "c14": "https://harvard-iacs.github.io/2022-CS109B/",
  "c15": "https://cs230.stanford.edu/",
  "c16": "https://introtodeeplearning.com/",
  "c17": "https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/",
  "c18": "https://cs330.stanford.edu/",
  "c19": "https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/",
  "c20": "https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1244/index.html",
  "c21": "https://cme295.stanford.edu/syllabus/2025/",
  "c22": "https://web.stanford.edu/class/cs25/recordings/",
  "c23": "https://deepgenerativemodels.github.io/syllabus.html",
  "c24": "https://cs336.stanford.edu/",
  "c25": "https://cs329a.stanford.edu/",
  "c26": "https://cs329z.stanford.edu/",
  "c27": "https://web.stanford.edu/class/archive/cs/cs234/cs234.1246/",
  "c28": "https://cs224r.stanford.edu/index.html",
  "c30": "https://see.stanford.edu/Course/CS223A",
  "c31": "https://ocw.mit.edu/courses/6-832-underactuated-robotics-spring-2009/",
  "c32": "https://cs231n.stanford.edu/2025/schedule.html",
  "c33": "https://web.stanford.edu/class/cs224w/",
  "c34": "https://hanlab.mit.edu/courses/2026-fall-65940",
  "c36": "https://tinyml.seas.harvard.edu/courses/",
  "c37": "https://ocw.mit.edu/courses/6-s897-machine-learning-for-healthcare-spring-2019/",
  "c38": "https://cs50.harvard.edu/business/weeks/4/",
  "c41": "https://stanford-cs221.github.io/autumn2025/",
  "c42": "https://see.stanford.edu/Course/CS229",
  "c43": "https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/video_galleries/lecture-videos/",
  "c44": "https://web.stanford.edu/class/archive/cs/cs193t/cs193t.1272/",
  "c45": "https://ocw.mit.edu/courses/res-ll-005-mathematics-of-big-data-and-machine-learning-january-iap-2020/resources/artificial-intelligence-and-machine-learning/",
  "c47": "https://ocw.mit.edu/courses/res-10-002-ethics-of-ai-bias-spring-2023/pages/video/",
  "c48": "https://cme296.stanford.edu/",
  "c49": "https://web.stanford.edu/class/cs224u/",
  "c50": "https://see.stanford.edu/Course/EE364A",
  "c51": "https://cme295.stanford.edu/syllabus/",
  "c52": "https://stanford-cs324.github.io/winter2022/",
  "c53": "https://ermongroup.github.io/cs228/",
  "c54": "https://stanford-cs329s.github.io/syllabus.html",
  "c55": "https://c.d2l.ai/stanford-cs329p/",
  "c56": "https://www.cs197.seas.harvard.edu/course-content",
  "c57": "https://cs50.harvard.edu/r/",
  "c58": "https://cs50.harvard.edu/sql/",
  "c59": "https://harvard-ml-courses.github.io/cs287-web/",
  "c60": "https://openlearninglibrary.mit.edu/courses/course-v1%3AMITx%2B6.036%2B1T2019/about",
  "c61": "https://ocw.mit.edu/courses/6-867-machine-learning-fall-2006/",
  "c62": "https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/",
  "c63": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
  "c64": "https://ocw.mit.edu/courses/6-01sc-introduction-to-electrical-engineering-and-computer-science-i-spring-2011/",
  "c65": "https://deeplearning.mit.edu/",
  "cs50ai-0": "https://cs50.harvard.edu/ai/weeks/0/",
  "cs50ai-1": "https://cs50.harvard.edu/ai/weeks/1/",
  "cs50ai-2": "https://cs50.harvard.edu/ai/weeks/2/",
  "cs50ai-3": "https://cs50.harvard.edu/ai/weeks/3/",
  "cs50ai-4": "https://cs50.harvard.edu/ai/weeks/4/",
  "cs50ai-5": "https://cs50.harvard.edu/ai/weeks/5/",
  "cs50ai-6": "https://cs50.harvard.edu/ai/weeks/6/",
  "c110": "https://cme296.stanford.edu/syllabus/",
  "c111": "https://cme296.stanford.edu/syllabus/",
  "c112": "https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/lists/lecture-notes/",
  "c113": "https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/lists/lecture-notes/",
  "c114": "https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/lists/lecture-notes/",
  "platform-0": "https://cs329z.stanford.edu/",
  "platform-1": "https://ailearninghub.law.stanford.edu/cursor/",
  "platform-2": "https://ailearninghub.law.stanford.edu/codex-without-the-code/",
  "platform-3": "https://ailearninghub.law.stanford.edu/gemini-notebook/",
  "platform-4": "https://ailearninghub.law.stanford.edu/claude-legal-artifacts/",
  "c12": "https://web.stanford.edu/class/stats214/",
  "c13": "https://harvard-iacs.github.io/2021-CS109A/",
  "c35": "https://hanlab.mit.edu/courses/2022-fall-6s965",
  "c46": "https://ocw.mit.edu/courses/res-ec-001-exploring-fairness-in-machine-learning-for-international-development-spring-2020/pages/module-one-introduction/"
};
  const companion = {
    c4:"Current CS50x AI lecture materials; the supplemental recording is from an earlier edition.",
    c11:"2018 course syllabus and readings; public recordings are retained separately.",
    c13:"Companion 2021 course site with schedule and labs; the original archived video remains available separately.",
    c15:"Public Stanford course site and companion materials; some exercises on linked platforms or enrolled-student materials may require access.",
    c18:"2023 course syllabus and homework accompany the archived 2022 recording.",
    c33:"Course site includes current or companion materials; the recording is from 2021.",
    c41:"Autumn 2025 course page has public slides and coursework; Canvas recordings require enrolled access. Use the separate public recording.",
    c42:"Spring 2026 course documents require Stanford affiliation. This direct link is an older public companion course; the 2026 lecture recording remains separate.",
    c49:"Spring 2023 course site and readings accompany the 2021 video.",
    c16:"Course site may default to a later edition; use its archive for the 2025 recording.",
    c65:"Instructor's archived lecture website; no MIT certificate was verified."
  };
  const noCertificate = "Public study materials; no verified free certificate. Graded enrollment may require separate access.";
  for (const c of courses) {
    if (verified[c.id]) {
      c.source = verified[c.id];
      c.directSource = c.source;
      if (companion[c.id]) c.directLabel = "Open companion course materials";
      else if (c.type === "lecture") c.directLabel = "Open official lecture page";
      else c.directLabel = "Open official course page";
      if (companion[c.id]) c.access = [c.access, companion[c.id]].filter(Boolean).join(" ");
      if (c.source.startsWith("https://ocw.mit.edu/")) c.access = "Free MIT OpenCourseWare materials; no MIT credit or certificate.";
      else if (c.school === "Stanford" && !c.certificate && !c.access) c.access = noCertificate;
      if (!c.resources.some(r=>r.url===c.source)) c.resources.unshift({label:c.directLabel,url:c.source});
    }
    if (c.id === "c0" || c.id.startsWith("cs50fund-")) {
      c.access = "Free recorded sessions. The live June 2026 Zoom series has ended; use the recording links. No free certificate verified for this short series.";
      if (c.id === "c0") c.duration = "7 sessions · 1 hour each (published schedule)";
      c.resources = [{label:"Official archived June 2026 session schedule",url:"https://cs50.harvard.edu/ai/zoom/"}];
      c.sourceLabel = "Archived official schedule";
    }
    if (c.id === "c1") {
      c.access = "Free OpenCourseWare. Free CS50 certificate after scoring at least 70% on every required project; a verified edX certificate is separate.";
      c.resources = c.resources.map(r=>r.label.includes("quizzes")?{...r,label:"Seven weeks of lectures, projects and notes"}:r);
    }
    if (["c5","c6","c57","c58"].includes(c.id)) c.access = "Free OpenCourseWare; a free CS50 certificate requires at least 70% on each required problem or problem set and the final project. Paid edX verification is separate.";
    if (c.id === "c36") c.access = "Free public TinyML materials; optional verified credentials are separate and not verified free.";
    if (c.id === "c60") {c.access="Free MIT Open Learning Library lectures, exercises and labs; no certificate is available.";c.duration="13 weeks · 12 study hours/week (official estimate)";}
    if (c.id === "c13") c.resources = c.resources.filter(r=>!r.url.startsWith("https://cs109.org/"));
    if (c.id === "c29") {c.access="Free public recorded lecture; official course description only. Full public coursework and a free certificate were not verified.";c.sourceLabel="Stanford course description";}
    if (c.id === "c35") c.resources.push({label:"Complete 2022 lecture playlist (linked from MIT HAN Lab)",url:"https://www.youtube.com/playlist?list=PL80kAHvQbh-ocildRaxjjBy6MR1ZsNCU7"});
    if (c.id === "c38") {c.parent="official-2026-cs50-business";c.access="Free Harvard CS50 business-course lecture; the full nine-week course is listed separately. Certificate requires the whole course's assignments.";}
    if (c.id === "c39") {c.access="Standalone overview recording; no public full course or free certificate verified.";c.sourceLabel="Harvard Business School information";}
    if (c.id === "c40") {c.format="Program preview (not a free course)";c.description="Free public preview of a separately paid Harvard executive program. This is not a course or certificate opportunity.";c.access="Free preview only; the executive program is not free.";c.duration="Preview recording; runtime not verified";c.noSecondary=true;}
    if (c.id === "c42") c.resources=[{label:"Public archived companion course",url:c.source},{label:"Spring 2026 course information (materials require Stanford affiliation)",url:"https://cs229.stanford.edu/index.html-spr26"}];
    if (c.id === "c45" || c.id === "c46" || c.id === "c47") c.resources = [{label:"Official MIT lesson page",url:c.source}];
  }
  const additions = [
  {
    "id": "official-2026-cs50-business",
    "school": "Harvard",
    "code": "CS50 Business",
    "title": "Computer Science for Business",
    "subject": "Applied AI & Business",
    "level": 1,
    "year": "2026",
    "format": "Full online course",
    "type": "video",
    "source": "https://cs50.harvard.edu/business/",
    "description": "Understand technical decisions in business, from data and algorithms to AI, web systems, networking, privacy and security. Directed toward managers and decision-makers.",
    "prereq": "No programming background required",
    "duration": "9 weeks of material",
    "access": "Free OpenCourseWare. The free CS50 completion certificate requires at least 70% on every assignment. Current overall assignment deadline: June 30, 2027, 23:59 UTC (see Harvard's FAQ for updates). Paid edX verification and academic credit are separate.",
    "resources": [
      {
        "label": "Nine weeks of lectures",
        "url": "https://cs50.harvard.edu/business/weeks/"
      },
      {
        "label": "All nine assignments",
        "url": "https://cs50.harvard.edu/business/assignments/"
      },
      {
        "label": "Official FAQ, requirements and current overall deadline",
        "url": "https://cs50.harvard.edu/business/faqs/"
      },
      {
        "label": "Free certificate requirements",
        "url": "https://cs50.harvard.edu/business/certificate/"
      }
    ],
    "certificate": "https://cs50.harvard.edu/business/certificate/",
    "certificateLabel": "Free CS50 certificate · assignments required"
  },
  {
    "id": "official-2026-stanford-cs221",
    "school": "Stanford",
    "code": "CS221 · Autumn 2026",
    "title": "Artificial Intelligence: Principles and Techniques",
    "subject": "AI Foundations",
    "level": 2,
    "year": "Autumn 2026",
    "format": "Open materials",
    "type": "materials",
    "source": "https://stanford-cs221.github.io/autumn2026/",
    "description": "Newer course edition with schedule, lecture slides and coursework on search, optimization, reasoning, uncertainty and learning. The linked Canvas recordings are not publicly verified; use the older recordings already in this catalog alongside these materials.",
    "prereq": "Python; probability; discrete mathematics",
    "duration": "Academic quarter (approx. 10 weeks)",
    "access": "Public course materials; enrolled-student recordings and graded work may require Stanford login. No free credential verified.",
    "resources": [
      {
        "label": "Course schedule and materials",
        "url": "https://stanford-cs221.github.io/autumn2026/"
      }
    ]
  },
  {
    "id": "official-mit-ai101",
    "school": "MIT",
    "code": "RES.6-013",
    "title": "AI 101",
    "subject": "AI Foundations",
    "level": 1,
    "year": "Fall 2021",
    "format": "Open workshop recording",
    "type": "lecture",
    "source": "https://ocw.mit.edu/courses/res-6-013-ai-101-fall-2021/",
    "description": "A beginner workshop introducing what machine learning can and cannot do, with an interactive model-training exercise and questions.",
    "prereq": "None",
    "duration": "Workshop; runtime not verified",
    "access": "Free MIT OpenCourseWare; no credit or certificate.",
    "resources": [
      {
        "label": "Watch the workshop on MIT OCW",
        "url": "https://ocw.mit.edu/courses/res-6-013-ai-101-fall-2021/resources/mitres6-013f21_ai_101-human_1/"
      }
    ]
  },
  {
    "id": "official-mit-foundation-models",
    "school": "MIT",
    "code": "6.S087",
    "title": "Foundation Models and Generative AI",
    "subject": "Language Models & Generative AI",
    "level": 1,
    "year": "January IAP 2024",
    "format": "Open lecture series",
    "type": "video",
    "source": "https://ocw.mit.edu/courses/6-s087-foundation-models-and-generative-ai-january-iap-2024/",
    "description": "A nontechnical introduction to the progression from earlier learning methods to self-supervised foundation models and their applications in science and business.",
    "prereq": "All backgrounds welcome",
    "duration": "Short IAP lecture series; total runtime not verified",
    "access": "Free MIT OpenCourseWare; no credit or certificate.",
    "resources": [
      {
        "label": "Lecture and podcast resources",
        "url": "https://ocw.mit.edu/courses/6-s087-foundation-models-and-generative-ai-january-iap-2024/"
      }
    ]
  },
  {
    "id": "official-mit-how-to-ai",
    "school": "MIT",
    "code": "MAS.S60",
    "title": "How to AI (Almost) Anything",
    "subject": "Applied AI & Business",
    "level": 3,
    "year": "Spring 2025",
    "format": "Open materials",
    "type": "materials",
    "source": "https://ocw.mit.edu/courses/mas-s60-how-to-ai-almost-anything-spring-2025/",
    "description": "Explore applications of foundation models to new data types, read recent work and develop critical research and engineering intuition through assignments.",
    "prereq": "Graduate level; AI and computing foundations recommended",
    "duration": "Academic semester; total study time not verified",
    "access": "Free MIT OpenCourseWare materials; no credit or certificate.",
    "resources": [
      {
        "label": "Lecture notes, written assignments and course website",
        "url": "https://ocw.mit.edu/courses/mas-s60-how-to-ai-almost-anything-spring-2025/"
      }
    ]
  },
  {
    "id": "official-mit-ai-k12",
    "school": "MIT",
    "code": "6.S062",
    "title": "Generative Artificial Intelligence in K–12 Education",
    "subject": "Applied AI & Business",
    "level": 2,
    "year": "Fall 2023",
    "format": "Open materials",
    "type": "materials",
    "source": "https://ocw.mit.edu/courses/6-s062-generative-artificial-intelligence-in-k12-education-fall-2023/",
    "description": "Explore generative AI foundations, critically examine educational claims and work through project-based learning tools for schools.",
    "prereq": "Interest in AI and education; undergraduate materials",
    "duration": "Academic semester; total study time not verified",
    "access": "Free MIT OpenCourseWare materials; no credit or certificate.",
    "resources": [
      {
        "label": "Public online publication, notes, assignments and podcasts",
        "url": "https://ocw.mit.edu/courses/6-s062-generative-artificial-intelligence-in-k12-education-fall-2023/"
      }
    ]
  },
  {
    "id": "official-mit-programming-ml",
    "school": "MIT",
    "code": "Universal AI · First course",
    "title": "Fundamentals of Programming and Machine Learning",
    "subject": "Machine Learning",
    "level": 1,
    "year": "Verified Dec 27, 2026",
    "format": "Free self-paced audit",
    "type": "video",
    "source": "https://learn.mit.edu/courses/p/program-v1%3AUAI%2BB2C.1",
    "description": "Learn Python, data analysis, supervised and unsupervised models, and practical exercises using real-world scenarios.",
    "prereq": "No coding or technical skills required",
    "duration": "3–4 weeks · 4–8 hours/week",
    "access": "This standalone first course is free to audit; no verified certificate. Remaining Universal AI program courses are paid and excluded.",
    "resources": [
      {
        "label": "Official free audit course and module outline",
        "url": "https://learn.mit.edu/courses/p/program-v1%3AUAI%2BB2C.1"
      }
    ]
  }
];
  for (const c of additions) {
    c.video = null;
    c.directSource = c.source;
    c.directLabel = c.type === "lecture" ? "Open official workshop page" : "Open official course page";
    c.certificate = c.certificate || null;
    courses.push(c);
  }
})();
