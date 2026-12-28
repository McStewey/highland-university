// Free public learning resources only. Provider courses are deliberately separate
// from the academic university catalog and are never counted as universities.
const platformSubject="AI Platforms & Practical Applications";
groups.push(platformSubject);
const platformNames=["ChatGPT","Claude","Claude Code","Grok","Google Gemini","Microsoft Copilot","NotebookLM","Perplexity","Cursor","OpenAI Codex"];
const providers="Official provider training";
const pRows=[
["Stanford","CS329Z · Lecture 15","How Coding Agents Work: SWE-agent & Claude Code",["Claude Code"],3,"Autumn 2026","Standalone course lecture",Y("kx6314HoVPI"),"https://cs329z.stanford.edu/","Graduate lecture about the design and evaluation of coding agents in ordinary software engineering.","LLM and coding basics","1 lecture · runtime not verified","Free public YouTube recording",[U("Course schedule and project","https://cs329z.stanford.edu/")]],
["Stanford","SLS AI Learning Hub","Cursor: Plan, Build, Debug, and Review",["Cursor"],2,"2026","Free self-paced tutorial",null,"https://ailearninghub.law.stanford.edu/cursor/","Work through a small practice project, plan a feature and review the AI-generated changes. Focuses on human verification.","Basic familiarity with files, optional free-tier Cursor account","8 modules; self-paced","Free public course materials",[U("Module sequence and downloadable practice project","https://ailearninghub.law.stanford.edu/cursor/")]],
["Stanford","SLS AI Learning Hub","Codex Without the Code",["OpenAI Codex"],1,"2026","Free self-paced tutorial",null,"https://ailearninghub.law.stanford.edu/codex-without-the-code/","Learn to describe a project, review changes, use Git, and verify AI-assisted work. Includes a capstone and practice files.","None; Codex account or applicable access","10 modules + capstone; first 3 modules ≈60–90 minutes","Free public course materials; tool access may vary",[U("Module sequence, glossary and practice-project download","https://ailearninghub.law.stanford.edu/codex-without-the-code/")]],
["Stanford","SLS AI Learning Hub","Gemini Notebook: Working with Sources You Choose",["NotebookLM","Google Gemini"],1,"2026","Free self-paced tutorial",null,"https://ailearninghub.law.stanford.edu/gemini-notebook/","Learn to build a source collection, ask grounded questions and trace answers back to citations.","None","9 modules and a capstone · about 95 minutes","Free public lessons; exercises specify a Stanford Google account",[U("Tutorials, exercises and source verification","https://ailearninghub.law.stanford.edu/gemini-notebook/"),U("Google Notebook help","https://support.google.com/gemininotebook/")]],
["Stanford","SLS AI Learning Hub","Claude for Legal Artifacts",["Claude"],2,"2026","Free self-paced guide",null,"https://ailearninghub.law.stanford.edu/claude-legal-artifacts/","Educational guidance on using Claude Artifacts to organize legal-document review, with human checks and account limitations.","Claude basics","Self-paced guide · duration not published","Free public guide; specific features may need eligible account",[U("Guide and hands-on activity","https://ailearninghub.law.stanford.edu/claude-legal-artifacts/")]],
["Vanderbilt","Generative AI","Prompt Patterns for ChatGPT, Claude and Gemini",["ChatGPT","Claude","Google Gemini"],1,"Public learning resource","Free self-paced guide",null,"https://www.vanderbilt.edu/generative-ai/prompt-patterns/?list_view=true","Practical prompt structures and examples for better everyday AI interactions. University page includes a video and written materials.","None","Self-paced guide and video · runtime varies","Free public university resource",[U("Prompt patterns and examples","https://www.vanderbilt.edu/generative-ai/prompt-patterns/?list_view=true"),U("Training resources","https://www.vanderbilt.edu/generative-ai/trainings/"),U("Tips for using generative AI","https://www.vanderbilt.edu/generative-ai/tips/")]],
["Vanderbilt","Jules White","Prompt Engineering for ChatGPT",["ChatGPT"],1,"Online course","Free self-paced course listing",null,"https://www.vanderbilt.edu/generative-ai/prompt-patterns/?list_view=true","A structured prompt-engineering course by Vanderbilt professor Jules White. The university describes it as free and self-paced; start with the freely accessible university guide. Coursera access and optional certificate terms can change.","None","6 modules · 2 weeks at ~10 hours/week","University-described free course; free access may require a platform account; optional certificate is not included",[U("University's free public course resource","https://www.vanderbilt.edu/generative-ai/prompt-patterns/?list_view=true"),U("Course overview and syllabus","https://www.coursera.org/learn/prompt-engineering")]],
["Tulane","CAIDS Workshop","AI Beyond ChatGPT",["ChatGPT","Claude","Google Gemini","NotebookLM","Perplexity"],1,"March 2025","Public workshop recording",Y("Rx7hAK4Z7Jg"),"https://events.tulane.edu/content/ai-beyond-chatgpt-0","Professor Knud Berthelsen compares practical use cases for Claude, Gemini, NotebookLM and Perplexity.","None","2-hour workshop (scheduled)","Free public YouTube recording",[U("Official university workshop description","https://events.tulane.edu/content/ai-beyond-chatgpt-0")]],
["University of Illinois","CITL Workshop","Hands-on Introduction to Generative AI",["ChatGPT","Google Gemini","Microsoft Copilot","NotebookLM"],1,"Public recording","Public workshop recording",null,"https://mediaspace.illinois.edu/media/t/1_ti3zb8vc","Hands-on exercises using popular AI platforms, exploring limitations and responsible use.","Free accounts where applicable","1 workshop · duration not published","Free public recording; exercises may require account",[U("Recording and workshop information","https://mediaspace.illinois.edu/media/t/1_ti3zb8vc")]],
["Cornell","IT@Cornell","How to Talk to an AI Tool",["ChatGPT","Claude","Google Gemini"],1,"Public learning resource","Free self-paced guide",null,"https://it.cornell.edu/ai-strategy/promptingai","Practical guidance for writing useful prompts, providing clear context and evaluating an AI response.","None","Self-paced guide · duration not published","Free public university guide",[U("Cornell prompting guide","https://it.cornell.edu/ai-strategy/promptingai"),U("Teaching innovation resources","https://teaching.cornell.edu/learning-technologies/creative-technology-lab/experimenting-generative-ai")]],
["OpenAI Academy","ChatGPT 101","ChatGPT 101: A Guide to Your AI Superassistant",["ChatGPT"],1,"On demand","Free provider recording",null,"https://academy.openai.com/en/public/clubs/work-users-ynjqu/videos/chatgpt-101-a-guide-to-your-ai-superassistant-recording","Introduction to useful conversations, everyday tasks, and responsible AI usage.","None","1 webinar · runtime not verified","Free provider learning resource",[U("ChatGPT foundations resource guide","https://academy.openai.com/public/resources/chatgpt-foundations-webinar-resource-guide"),U("Prompting guide","https://academy.openai.com/public/clubs/work-users-ynjqu/resources/prompting")]],
["OpenAI Academy","Prompt Engineering","Advanced Prompt Engineering",["ChatGPT"],2,"2025","Free provider recording",null,"https://academy.openai.com/public/videos/advanced-prompt-engineering-2025-02-13","Practical strategies for improving prompts and iterating on effective results.","ChatGPT basics","1 video · runtime not verified","Free public provider learning",[U("Prompting guide","https://academy.openai.com/public/clubs/work-users-ynjqu/resources/prompting")]],
["OpenAI Academy","Data Analysis","ChatGPT for Data Analysis",["ChatGPT"],2,"2025","Free provider recording",null,"https://academy.openai.com/en/public/videos/chatgpt-for-data-analysis-2025-02-13","Learn how ChatGPT can help with analysis and interpretation while checking source data and outputs.","ChatGPT basics","1 video · runtime not verified","Free public provider learning",[U("Academy learning catalog","https://academy.openai.com/pages/courses")]],
["OpenAI Academy","Codex Bootcamp 101","Codex Bootcamp 101",["OpenAI Codex"],2,"December 2026","Free provider recording",null,"https://academy.openai.com/public/videos/december-03-codex-bootcamp-101-2026-12-03","Recorded introductory bootcamp on using the Codex coding agent in software development.","Basic programming helpful","1 recorded session · runtime not verified","Free public provider recording",[U("Codex learning resources","https://developers.openai.com/learn/codex"),U("Academy course pathways","https://academy.openai.com/pages/courses")]],
["OpenAI Academy","Education","ChatGPT for Education",["ChatGPT"],1,"On demand","Free provider learning resources",null,"https://openai.com/academy/chatgpt-for-education/","Examples and training for learning, teaching, and responsible educational use of ChatGPT.","None","Self-paced resources · duration varies","Free public provider resource",[U("OpenAI Academy","https://academy.openai.com/")]],
["Anthropic","Claude 101","Claude 101",["Claude"],1,"On demand","Free provider course",null,"https://academy.claude.com/courses/claude-101","Everyday prompting, projects, artifacts and choosing appropriate Claude tools. Includes a quiz and completion badge.","None","13 lessons · 1 quiz · 2.5 hours","Free course; provider completion badge",[U("Course lessons and quiz","https://academy.claude.com/courses/claude-101"),U("Claude tutorials","https://academy.claude.com/products/claude")]],
["Anthropic","Claude Artifacts","Build and Share Tools with Custom Artifacts",["Claude"],1,"On demand","Free provider tutorial",null,"https://academy.claude.com/tutorials/build-custom-artifacts-with-claude","Introduction to creating custom artifacts and reviewing the resulting interactive tools.","Claude basics","9 minutes","Free public tutorial",[U("Claude training library","https://academy.claude.com/products/claude")]],
["Anthropic","Claude Code 101","Claude Code 101",["Claude Code"],2,"On demand","Free provider course",null,"https://academy.claude.com/courses/claude-code-101","Learn everyday AI-assisted software development and code review workflows, including practical exercises.","Programming basics","12 lessons · 1 quiz · 1.5 hours","Free course; product usage limits may apply",[U("Course lesson sequence","https://academy.claude.com/courses/claude-code-101"),U("Claude Code training library","https://academy.claude.com/products/code")]],
["Anthropic","AI Fluency","AI Fluency: Framework and Foundations",["Claude"],1,"On demand","Free provider course",null,"https://academy.claude.com/courses/ai-fluency-framework-foundations","Learn to collaborate with AI responsibly and evaluate its output using a practical AI fluency framework.","None","14 lessons · 1 quiz · 4 hours","Free public course",[U("Course and assessment","https://academy.claude.com/courses/ai-fluency-framework-foundations")]],
["Anthropic","AI Capabilities","AI Capabilities and Limitations",["Claude"],1,"On demand","Free provider course",null,"https://academy.claude.com/courses/ai-capabilities-and-limitations","Develop an accurate understanding of language-model capabilities, limitations and context.","None","13 lessons · 1 quiz · 3.5 hours","Free public course",[U("Course lessons","https://academy.claude.com/courses/ai-capabilities-and-limitations")]],
["xAI","Grok Bot 101","Grok Bot 101",["Grok"],1,"Public webinar","Free provider recording",Y("8xXhE25vJZY"),"https://grok.com/resources/workshops","Introductory official provider recording about Grok Bot and practical assistant use.","None","1 webinar · runtime not verified","Free public video; Grok product access may vary",[U("Official workshop directory","https://grok.com/resources/workshops"),U("Official Grok documentation","https://docs.grok.com/grok/overview")]],
["xAI","Grok Workshops","Official Grok Workshops",["Grok"],1,"Ongoing","Free provider video directory",null,"https://grok.com/resources/workshops","Browse official instructional recordings and demonstrations of Grok features and applications.","None","Workshop library · duration varies","Free public recordings; usage plans may differ",[U("Workshop catalog","https://grok.com/resources/workshops"),U("Grok user guide","https://docs.grok.com/grok/overview")]],
["Google","AI Educator Series","Google AI Educator Series: Gemini and Notebook",["Google Gemini","NotebookLM"],1,"On demand","Free provider course series",null,"https://edu.google.com/learning-center/google-ai-educator-series/","Practical Google AI training for educators with separate higher education and K–12 tracks. Includes short modules and badges.","None","10–45 minutes per module; higher-ed modules 30–45 minutes","No-cost training (official); provider badges",[U("Higher-ed learning path and badges","https://edu.google.com/learning-center/google-ai-educator-series/"),U("Additional training catalog","https://edu.google.com/intl/ALL_us/learning-center/course-catalog/?filter=ai")]],
["Google","Gemini for Higher Ed","Gemini Built for Education",["Google Gemini"],1,"On demand","Free provider guide",null,"https://edu.google.com/gemini-built-for-education-higher-ed/","Learn how Gemini supports educational workflows and how to use institutional AI responsibly.","None","Self-paced guide · duration not published","Free public guide; institutional product terms differ",[U("Google educator learning center","https://edu.google.com/learning-center/")]],
["Google","NotebookLM Help","Create and Use a Gemini Notebook",["NotebookLM","Google Gemini"],1,"On demand","Free provider written tutorial",null,"https://support.google.com/gemininotebook/answer/16206563?co=GENIE.Platform%3DDesktop&hl=en","Create a notebook and organize sources; learn how to navigate the official documentation.","None","Self-paced tutorial · duration not published","Free public documentation",[U("Notebook help center","https://support.google.com/gemininotebook/"),U("Public notebooks and featured notebooks","https://support.google.com/gemininotebook/answer/16322204?hl=en")]],
["Microsoft Learn","AI Fluency","Get Started with Microsoft Copilot",["Microsoft Copilot"],1,"On demand","Free provider course",null,"https://learn.microsoft.com/en-us/training/modules/get-started-with-copilot/","Foundational Copilot skills and examples for work and everyday tasks.","None","Self-paced learning module · published unit lengths on source","Free Microsoft Learn training",[U("Learning module","https://learn.microsoft.com/en-us/training/modules/get-started-with-copilot/"),U("Free training policy","https://learn.microsoft.com/en-us/training/support/faq")]],
["Microsoft Learn","Copilot Chat","Work Smarter with Microsoft Copilot Chat",["Microsoft Copilot"],1,"On demand","Free provider course",null,"https://learn.microsoft.com/en-us/training/modules/work-smarter-with-microsoft-365-copilot-chat","Use Copilot Chat for productivity and everyday work through examples and exercises.","Microsoft Copilot basics","Self-paced training module · unit lengths on source","Free Microsoft Learn training; app features may require plan",[U("Module exercises and assessments","https://learn.microsoft.com/en-us/training/modules/work-smarter-with-microsoft-365-copilot-chat"),U("Free training policy","https://learn.microsoft.com/en-us/training/support/faq")]],
["Perplexity","Getting Started","Getting Started with Perplexity: Research, Browse, and Build",["Perplexity"],1,"On demand","Free provider guide",null,"https://www.perplexity.ai/en-GB/hub/getting-started","Learn to use Perplexity for source-based research and evaluate citations rather than relying only on generated answers.","None","Self-paced resources · duration varies","Free public guide; premium product features not required for reading",[U("Official getting started guide","https://www.perplexity.ai/en-GB/hub/blog/getting-started-with-perplexity"),U("Official resource library","https://www.perplexity.ai/en-GB/hub/resources")]],
["Cursor","Cursor Guides","Official Cursor Guides",["Cursor"],2,"On demand","Free provider written resources",null,"https://cursor.com/guides","Learn software development and code review using Cursor's official guides and practical examples.","Basic development experience","Self-paced reference · duration varies","Free public reading; product usage limits may apply",[U("Official help center","https://cursor.com/help")]],
["OpenAI","Codex Resources","Learn Codex: Official Developer Resources",["OpenAI Codex"],2,"On demand","Free provider written resources",null,"https://developers.openai.com/learn/codex","Official tutorials and guidance for AI-assisted development, with emphasis on reviewing and validating changes.","Basic development experience","Self-paced resource library · duration varies","Free public guide; product access may differ",[U("Codex learning guide","https://developers.openai.com/learn/codex"),U("OpenAI developer training","https://developers.openai.com/training")]]
];
const newUnis=["Vanderbilt","Tulane","University of Illinois"];
const providerNames=new Set(["OpenAI Academy","OpenAI","Anthropic","xAI","Google","Microsoft Learn","Perplexity","Cursor"]);
for(const r of pRows){
 const provider=providerNames.has(r[0]);
 courses.push({id:"platform-"+(courses.length-115),school:provider?providers:r[0],publisher:r[0],provider,code:r[1],title:r[2],platforms:r[3],level:r[4],year:r[5],format:r[6],video:r[7],source:r[8],description:r[9],prereq:r[10],duration:r[11],access:r[12],resources:r[13],subject:platformSubject,type:r[6].startsWith("Standalone")?"lecture":r[7]||r[6].includes("recording")||r[6].includes("video")?"video":"materials"});
}
// Keep existing entries categorized and searchable with relevant platforms only where their
// descriptions already substantiate that association.
for(const c of courses){if(c.id==="c26"||c.id==="c25"){c.platforms=["Claude Code"];}if(c.id==="c38")c.platforms=["ChatGPT"];}

// Free career-learning resources verified directly with their publishers, Dec. 24, 2026.
// Credential URLs are included only when the publisher confirms no-cost eligibility.
const careerSubject="Professional Certificates & Career Skills";
groups.push(careerSubject);
courses.push(...[
  {
    "school": "Official provider training",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "id": "career-ibm-ai-fundamentals",
    "publisher": "IBM SkillsBuild",
    "code": "Artificial Intelligence Fundamentals",
    "title": "Artificial Intelligence Fundamentals",
    "platforms": [],
    "format": "Free self-paced course",
    "source": "https://skills.yourlearning.ibm.com/activity/PLAN-7913EE1DB030",
    "description": "Study machine learning, neural networks, natural language processing, vision, chatbots, responsible AI and practical AI applications.",
    "prereq": "All learners; free IBM SkillsBuild account",
    "duration": "10+ hours (IBM)",
    "access": "Free course and IBM digital credential after meeting learning requirements.",
    "certificate": "https://www.skillsbuild.org/digital-credentials",
    "certificateLabel": "Free IBM digital credential · requirements apply",
    "resources": [
      {
        "label": "Official credential catalog and entry requirements",
        "url": "https://www.skillsbuild.org/digital-credentials"
      },
      {
        "label": "Free adult learning program",
        "url": "https://skillsbuild.org/adult-learners"
      }
    ]
  },
  {
    "school": "Official provider training",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "id": "career-hubspot-digital-marketing",
    "publisher": "HubSpot Academy",
    "code": "Digital Marketing Certification",
    "title": "Digital Marketing Certification",
    "platforms": [],
    "format": "Free certification course",
    "source": "https://academy.hubspot.com/courses/digital-marketing",
    "description": "Build a digital marketing strategy encompassing inbound marketing, SEO, content, email, social media, advertising and performance measurement.",
    "prereq": "Beginner; free HubSpot Academy account",
    "duration": "3 hr 24 min · 10 lessons, 30 videos, 8 quizzes",
    "access": "Free training and HubSpot certification upon completion of the applicable requirements.",
    "certificate": "https://academy.hubspot.com/courses/digital-marketing",
    "certificateLabel": "Free HubSpot certification · requirements apply",
    "resources": [
      {
        "label": "Official curriculum and quizzes",
        "url": "https://academy.hubspot.com/courses/digital-marketing"
      },
      {
        "label": "Academy certification overview",
        "url": "https://academy.hubspot.com/certification-overview"
      }
    ]
  },
  {
    "school": "Official provider training",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "id": "career-linkedin-ms-azure-ai",
    "publisher": "Microsoft & LinkedIn Learning",
    "code": "Azure AI Essentials Professional Certificate",
    "title": "Microsoft Azure AI Essentials Professional Certificate",
    "platforms": [],
    "format": "Free professional certificate learning path",
    "source": "https://www.linkedin.com/learning/paths/microsoft-azure-ai-essentials-professional-certificate-by-microsoft-and-linkedin",
    "description": "Explore Azure AI workloads, machine learning, language and vision services, generative AI and responsible AI. This specific path and its assessment are free; the wider LinkedIn Learning catalog is not uniformly free.",
    "prereq": "LinkedIn account; no paid subscription required for this path",
    "duration": "3 hr 23 min of course content + final assessment",
    "access": "Free course and on-demand assessment. Not the same as a separate Microsoft role-based certification exam.",
    "certificate": "https://learn.microsoft.com/en-us/credentials/support/microsoft-essentials-professional-certificate-frequently-asked-questions",
    "certificateLabel": "Free Microsoft professional certificate · pass assessment",
    "resources": [
      {
        "label": "Microsoft certificate process",
        "url": "https://learn.microsoft.com/en-us/credentials/support/microsoft-essentials-professional-certificate-process-overview"
      },
      {
        "label": "Official free access and assessment FAQ",
        "url": "https://learn.microsoft.com/en-us/credentials/support/microsoft-essentials-professional-certificate-frequently-asked-questions"
      }
    ]
  },
  {
    "school": "Official provider training",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "id": "career-semrush-seo-essentials",
    "publisher": "Semrush Academy",
    "code": "SEO Essentials",
    "title": "SEO Essentials with Semrush",
    "platforms": [],
    "format": "Free video course",
    "source": "https://academy.semrush.com/seo-fundamentals-course",
    "description": "Learn keyword research, on-page, technical and off-page SEO, competition analysis and tracking visibility in AI search. Includes a worksheet and case study.",
    "prereq": "No prior SEO experience; free academy account",
    "duration": "18 video lessons · total runtime not published on current page",
    "access": "Free online course; exact standalone certificate not verified after the Academy migration. Optional Semrush product access may cost extra.",
    "resources": [
      {
        "label": "Course curriculum, worksheet and case study",
        "url": "https://academy.semrush.com/seo-fundamentals-course"
      },
      {
        "label": "Separate free AI Search OS certificate pathway",
        "url": "https://academy.semrush.com/page/ai-search-courses"
      }
    ]
  },
  {
    "school": "Official provider training",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 2,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "id": "career-semrush-ai-search-os",
    "publisher": "Semrush Academy",
    "code": "AI Search OS",
    "title": "AI Search Operating System",
    "platforms": [],
    "format": "Free certification learning path",
    "source": "https://academy.semrush.com/page/ai-search-courses",
    "description": "Learn to assess how AI search systems find and represent a brand, improve discoverability and credibility, and develop a 90-day search strategy.",
    "prereq": "SEO or digital marketing fundamentals recommended; free academy account",
    "duration": "6 courses + certification exam · total runtime not published",
    "access": "Free learning path and certification exam. Optional paid Semrush tools are not included.",
    "certificate": "https://academy.semrush.com/exam-ai-search",
    "certificateLabel": "Free Semrush certification exam · requirements apply",
    "resources": [
      {
        "label": "Six-course learning path",
        "url": "https://academy.semrush.com/page/ai-search-courses"
      },
      {
        "label": "Final certification exam",
        "url": "https://academy.semrush.com/exam-ai-search"
      }
    ]
  },
  {
    "school": "Official provider training",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": "https://www.youtube.com/playlist?list=PLTZYG7bZ1u6pjtxBt4IQxPTYVH7J2dwOo",
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "id": "career-google-make-ai-work",
    "publisher": "Grow with Google",
    "code": "Make AI Work for You",
    "title": "Make AI Work for You",
    "platforms": [
      "Google Gemini",
      "NotebookLM"
    ],
    "format": "Free public video series",
    "source": "https://grow.google/ai-for-small-businesses/",
    "description": "Practical tutorials for small-business finance, marketing, operations, proposals and staffing using Google AI. A no-cost alternative to the paid Google AI Essentials certificate.",
    "prereq": "None; optional Google AI tools for practice",
    "duration": "Self-paced video series · total runtime not verified",
    "access": "Free videos; no certificate promised. The separate Google AI Essentials certificate is not generally free.",
    "resources": [
      {
        "label": "Official free training and video series",
        "url": "https://grow.google/ai-for-small-businesses/"
      },
      {
        "label": "Full free playlist",
        "url": "https://www.youtube.com/playlist?list=PLTZYG7bZ1u6pjtxBt4IQxPTYVH7J2dwOo"
      }
    ]
  }
]);

// Second reel: avoid duplicate IBM/Harvard entries; current LinkedIn lessons are public.
courses.push({
  "id": "career-linkedin-generative-ai",
  "school": "Official provider training",
  "publisher": "Microsoft & LinkedIn Learning",
  "provider": true,
  "code": "Career Essentials in Generative AI",
  "title": "Career Essentials in Generative AI by Microsoft and LinkedIn",
  "platforms": [
    "Microsoft Copilot"
  ],
  "level": 1,
  "year": "Verified Dec 24, 2026",
  "format": "Free public learning path",
  "video": null,
  "source": "https://www.linkedin.com/learning/paths/career-essentials-in-generative-ai-by-microsoft-and-linkedin",
  "description": "A nontechnical introduction to generative AI for work, including AI literacy, prompt writing, Copilot productivity, responsible use and evaluating AI outputs.",
  "prereq": "None; LinkedIn sign-in for completion tracking and badge",
  "duration": "6 courses · 4 hours (provider, updated Nov 16, 2026)",
  "access": "Public lesson access verified without a paid trial. LinkedIn shows a badge of completion and asks learners to sign in. No-cost badge issuance after the original 2025 offer is not independently confirmed; do not start a paid trial.",
  "resources": [
    {
      "label": "Current six-course learning path",
      "url": "https://www.linkedin.com/learning/paths/career-essentials-in-generative-ai-by-microsoft-and-linkedin"
    },
    {
      "label": "Generative AI: From Prompts to Partnership",
      "url": "https://www.linkedin.com/learning/generative-ai-from-prompts-to-partnership"
    },
    {
      "label": "The GenAI Prompt Playbook",
      "url": "https://www.linkedin.com/learning/the-genai-prompt-playbook-ready-made-prompts-to-boost-productivity"
    },
    {
      "label": "Learning Microsoft 365 Copilot for Work",
      "url": "https://www.linkedin.com/learning/learning-microsoft-365-copilot-for-work-49131005"
    }
  ],
  "subject": "Professional Certificates & Career Skills",
  "type": "video"
});
const cs50AiCredential=courses.find(c=>c.school==="Harvard"&&c.code==="CS50 AI");
if(cs50AiCredential){cs50AiCredential.access="Free public course. Earn a free CS50 certificate with at least 70% on every project. A separate verified edX certificate may cost extra; no degree or academic credit implied.";cs50AiCredential.certificateLabel="Free CS50 certificate · at least 70% on every project";}

// Verified provider learning resources from the December 24 career-training roundup.
// Free course access and free credentials are independently distinguished.
courses.push(...[
  {
    "id": "career-google-skills-genai",
    "school": "Official provider training",
    "publisher": "Google Skills",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Intro to GenAI",
    "title": "Introduction to Generative AI",
    "platforms": [],
    "format": "Microlearning course",
    "source": "https://www.skills.google/course_templates/536?locale=en",
    "description": "Explore generative AI, its relationship to machine learning, and Google tools for creating AI applications.",
    "prereq": "None",
    "duration": "45 min",
    "access": "Free course and completion badge; no paid lab or certification exam required.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.skills.google/course_templates/536?locale=en"
      },
      {
        "label": "Google no-cost training announcement",
        "url": "https://cloud.google.com/blog/topics/training-certifications/generative-ai-for-developers"
      }
    ],
    "certificate": "https://www.skills.google/course_templates/536?locale=en",
    "certificateLabel": "Free Google completion badge"
  },
  {
    "id": "career-jpmorgan-investment-banking",
    "school": "Official provider training",
    "publisher": "JPMorganChase × Forage",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Investment Banking",
    "title": "Investment Banking Job Simulation",
    "platforms": [],
    "format": "Virtual job simulation",
    "source": "https://www.theforage.com/simulations/jpmorgan/investment-banking-hkyd",
    "description": "Evaluate acquisition targets, conduct company research, and model a valuation.",
    "prereq": "No prior investment banking experience required",
    "duration": "3–4 hours",
    "access": "Free simulation and certificate after completing tasks; extracurricular activity, not employment or internship.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.theforage.com/simulations/jpmorgan/investment-banking-hkyd"
      }
    ],
    "certificate": "https://www.theforage.com/simulations/jpmorgan/investment-banking-hkyd",
    "certificateLabel": "Free simulation completion certificate"
  },
  {
    "id": "career-dlai-crewai-agents",
    "school": "Official provider training",
    "publisher": "DeepLearning.AI × crewAI",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Multi-agent AI",
    "title": "Multi AI Agent Systems with crewAI",
    "platforms": [],
    "format": "Free course lessons & code examples",
    "source": "https://www.deeplearning.ai/courses/multi-ai-agent-systems-with-crewai",
    "description": "Learn to assign agent roles, memory, tools, tasks, and guardrails for multi-step business workflows.",
    "prereq": "Basic coding and prompt engineering helpful",
    "duration": "3 hr 6 min",
    "access": "Free enrollment for learning videos and code examples. Graded assignment and accomplishment require PRO; no paid material listed.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.deeplearning.ai/courses/multi-ai-agent-systems-with-crewai"
      }
    ]
  },
  {
    "id": "career-deloitte-data-analytics",
    "school": "Official provider training",
    "publisher": "Deloitte Australia × Forage",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Data Analytics",
    "title": "Data Analytics Job Simulation",
    "platforms": [],
    "format": "Virtual job simulation",
    "source": "https://www.theforage.com/simulations/deloitte-au/data-analytics-s5zy",
    "description": "Practice analyzing data and producing a dashboard in a realistic work scenario.",
    "prereq": "None",
    "duration": "1–2 hours",
    "access": "Free simulation and certificate on completion; extracurricular activity, not employment or internship.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.theforage.com/simulations/deloitte-au/data-analytics-s5zy"
      }
    ],
    "certificate": "https://www.theforage.com/simulations/deloitte-au/data-analytics-s5zy",
    "certificateLabel": "Free simulation completion certificate"
  },
  {
    "id": "career-nvidia-agentic-ai",
    "school": "Official provider training",
    "publisher": "NVIDIA Deep Learning Institute",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Agentic AI",
    "title": "Agentic AI Explained",
    "platforms": [],
    "format": "Self-paced video course",
    "source": "https://learn.nvidia.com/courses/course-detail?course_id=course-v1%3ADLI+S-FX-39+V1",
    "description": "Learn agent architectures, reasoning, action, feedback, and agentic workflow design.",
    "prereq": "Basic programming and AI concepts helpful",
    "duration": "1 hour",
    "access": "Free video-only course; no assessment or certificate.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://learn.nvidia.com/courses/course-detail?course_id=course-v1%3ADLI+S-FX-39+V1"
      }
    ]
  },
  {
    "id": "career-aws-genai-project",
    "school": "Official provider training",
    "publisher": "AWS Skill Builder",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "GenAI Projects",
    "title": "Planning a Generative AI Project",
    "platforms": [],
    "format": "Self-paced digital course",
    "source": "https://skillbuilder.aws/learn/HU1FQRGDDZ/planning-a-generative-ai-project/SYR3SCPSHC",
    "description": "Evaluate generative AI benefits, technical foundations, risks and project planning.",
    "prereq": "Introduction to Generative AI – Art of the Possible recommended",
    "duration": "1 hour",
    "access": "Free digital course; a free credential is not confirmed. Additional AWS services or certification exams are separate.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://skillbuilder.aws/learn/HU1FQRGDDZ/planning-a-generative-ai-project/SYR3SCPSHC"
      }
    ]
  },
  {
    "id": "career-meta-marketing",
    "school": "Official provider training",
    "publisher": "Meta Blueprint",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Digital Marketing",
    "title": "Start Marketing with Meta Technologies",
    "platforms": [],
    "format": "Self-paced course",
    "source": "https://certifications.facebookblueprint.com/student/collection/238354/path/206348",
    "description": "Explore how Facebook, Instagram, Messenger and WhatsApp can support customer engagement and marketing goals.",
    "prereq": "None",
    "duration": "10 min",
    "access": "Free learning; independently verified free credential not established. Meta Certified exams are separate.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://certifications.facebookblueprint.com/student/collection/238354/path/206348"
      },
      {
        "label": "Meta Blueprint free catalog",
        "url": "https://www.facebookblueprint.com/student/catalog?locale=en"
      }
    ]
  },
  {
    "id": "career-simplilearn-genai",
    "school": "Official provider training",
    "publisher": "Simplilearn SkillUp",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "GenAI Fundamentals",
    "title": "Introduction to Generative AI Fundamentals",
    "platforms": [],
    "format": "Self-paced video course",
    "source": "https://www.simplilearn.com/introduction-to-generative-ai-fundamentals-skillup",
    "description": "Study model fundamentals, transformers, prompting, and applications of generative AI.",
    "prereq": "None",
    "duration": "Approx. 5.5–6 hours",
    "access": "Free self-paced lessons for 90 days and free completion certificate. Paid professional programs are separate.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.simplilearn.com/introduction-to-generative-ai-fundamentals-skillup"
      }
    ],
    "certificate": "https://www.simplilearn.com/introduction-to-generative-ai-fundamentals-skillup",
    "certificateLabel": "Free course completion certificate"
  },
  {
    "id": "career-bcg-strategy-consulting",
    "school": "Official provider training",
    "publisher": "BCG × Forage",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Strategy Consulting",
    "title": "Strategy Consulting Job Simulation",
    "platforms": [],
    "format": "Virtual job simulation",
    "source": "https://www.theforage.com/simulations/bcg/strategy-consulting-jk76",
    "description": "Practice client research, business analysis, and recommendations on a simulated consulting engagement.",
    "prereq": "None",
    "duration": "4–5 hours",
    "access": "Free simulation and certificate after completion; extracurricular activity, not employment or internship.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.theforage.com/simulations/bcg/strategy-consulting-jk76"
      }
    ],
    "certificate": "https://www.theforage.com/simulations/bcg/strategy-consulting-jk76",
    "certificateLabel": "Free simulation completion certificate"
  },
  {
    "id": "career-canva-graphic-design",
    "school": "Official provider training",
    "publisher": "Canva Design School",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Graphic Design",
    "title": "Graphic Design Essentials",
    "platforms": [],
    "format": "Self-paced course",
    "source": "https://www.canva.com/design-school/courses/graphic-design-essentials/",
    "description": "Learn design principles, typography, visual composition, color, and mood boards.",
    "prereq": "None",
    "duration": "53 min · 10 lessons",
    "access": "Free course and certification test with a free Canva account; certificate requires passing the 25-question assessment.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.canva.com/design-school/courses/graphic-design-essentials/"
      }
    ],
    "certificate": "https://www.canva.com/design-school/courses/graphic-design-essentials/",
    "certificateLabel": "Free Canva certificate · pass assessment"
  },
  {
    "id": "career-fortinet-nse1",
    "school": "Official provider training",
    "publisher": "Fortinet Training Institute",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "NSE 1",
    "title": "Cybersecurity and Cloud Fundamentals",
    "platforms": [],
    "format": "Self-paced course and online assessment",
    "source": "https://training.fortinet.com/local/staticpage/view.php?page=library_cybersecurity-and-cloud-fundamentals",
    "description": "Learn cybersecurity concepts, networking, threats and cloud fundamentals.",
    "prereq": "None",
    "duration": "11 hours estimated",
    "access": "Free online self-paced NSE 1 course and included exam; independent paid labs or other NSE exams are outside this entry.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://training.fortinet.com/local/staticpage/view.php?page=library_cybersecurity-and-cloud-fundamentals"
      },
      {
        "label": "Free NSE courses policy",
        "url": "https://helpdesk.training.fortinet.com/support/solutions/articles/73000524101-are-all-courses-available-online-"
      }
    ],
    "certificate": "https://training.fortinet.com/local/staticpage/view.php?page=nse_1",
    "certificateLabel": "NSE 1 certification · pass included exam (2 years)"
  },
  {
    "id": "career-bofa-investment-banking",
    "school": "Official provider training",
    "publisher": "Bank of America × Forage",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Investment Banking",
    "title": "Investment Banking Job Simulation",
    "platforms": [],
    "format": "Virtual job simulation",
    "source": "https://www.theforage.com/simulations/bank-of-america/investment-banking-bwp7",
    "description": "Practice company financial analysis and SWOT, deal evaluation, and banking tasks.",
    "prereq": "Financial concepts helpful",
    "duration": "4–5 hours",
    "access": "Free simulation and certificate after completion; extracurricular activity, not employment or internship.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.theforage.com/simulations/bank-of-america/investment-banking-bwp7"
      }
    ],
    "certificate": "https://www.theforage.com/simulations/bank-of-america/investment-banking-bwp7",
    "certificateLabel": "Free simulation completion certificate"
  },
  {
    "id": "career-databricks-genai",
    "school": "Official provider training",
    "publisher": "Databricks Academy",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "GenAI Fundamentals",
    "title": "Generative AI Fundamentals",
    "platforms": [],
    "format": "Self-paced course and accreditation",
    "source": "https://www.databricks.com/training/catalog/generative-ai-fundamentals-1765",
    "description": "Evaluate business uses, model choices, and secure AI implementations on Databricks.",
    "prereq": "Databricks Fundamentals course recommended by provider",
    "duration": "2 hours + 20 min accreditation assessment",
    "access": "Free on-demand training and free accreditation badge at 80% assessment score. Proctored Databricks certification exams are separate.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.databricks.com/training/catalog/generative-ai-fundamentals-1765"
      },
      {
        "label": "Free training catalog and prerequisites",
        "url": "https://www.databricks.com/learn/training/home"
      }
    ],
    "certificate": "https://customer-academy.databricks.com/learn/course/external/view/elearning/1811/generative-ai-fundamentals-accreditation",
    "certificateLabel": "Free Databricks accreditation badge · 80% pass"
  },
  {
    "id": "career-hogan-cadwalader-law",
    "school": "Official provider training",
    "publisher": "Hogan Lovells Cadwalader × Forage",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Commercial Law",
    "title": "Introduction to Law Job Simulation",
    "platforms": [],
    "format": "Virtual job simulation",
    "source": "https://www.theforage.com/simulations/hogan-lovells-cadwalader/introduction-to-law-q5oo",
    "description": "Practice legal research, document analysis and client communication across commercial law practice areas.",
    "prereq": "None",
    "duration": "2–3 hours",
    "access": "Free simulation and certificate after completion; extracurricular activity, not employment, legal qualification or internship.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.theforage.com/simulations/hogan-lovells-cadwalader/introduction-to-law-q5oo"
      }
    ],
    "certificate": "https://www.theforage.com/simulations/hogan-lovells-cadwalader/introduction-to-law-q5oo",
    "certificateLabel": "Free simulation completion certificate"
  },
  {
    "id": "career-freecodecamp-web-design",
    "school": "Official provider training",
    "publisher": "freeCodeCamp",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Web Development",
    "title": "Web Design with HTML, CSS, and JavaScript",
    "platforms": [],
    "format": "Interactive course and certification exam",
    "source": "https://www.freecodecamp.org/learn/html-css-javascript/",
    "description": "Practice HTML, CSS, and JavaScript with hands-on labs, quizzes, and web development projects.",
    "prereq": "Python fundamentals and algorithms recommended in current curriculum order",
    "duration": "Self-paced · total duration not published",
    "access": "Free curriculum and optional exam prep projects; free certification exam, limited to one attempt per 30 days across exams. Current replacement for archived Responsive Web Design.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.freecodecamp.org/learn/html-css-javascript/"
      },
      {
        "label": "Dec 2026 curriculum and exam changes",
        "url": "https://forum.freecodecamp.org/t/were-making-major-updates-to-freecodecamps-programming-curriculum-and-im-telling-the-forum-first/824347"
      }
    ],
    "certificate": "https://www.freecodecamp.org/learn/html-css-javascript/",
    "certificateLabel": "Free certification · pass exam"
  },
  {
    "id": "career-pmi-kickoff",
    "school": "Official provider training",
    "publisher": "Project Management Institute",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "KICKOFF",
    "title": "KICKOFF: Project Management Fundamentals",
    "platforms": [],
    "format": "Interactive self-paced course",
    "source": "https://www.pmi.org/kickoff",
    "description": "Plan and manage a project using agile or predictive methods, templates and practical guidance.",
    "prereq": "None",
    "duration": "Under 1 hour",
    "access": "Free interactive course and a shareable completion badge; paid PMP/CAPM certifications are separate.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://www.pmi.org/kickoff"
      },
      {
        "label": "Start course and templates",
        "url": "https://kickoff.pmi.org/"
      }
    ],
    "certificate": "https://www.pmi.org/kickoff",
    "certificateLabel": "Free PMI completion badge"
  },
  {
    "id": "career-atlassian-rovo-agents",
    "school": "Official provider training",
    "publisher": "Atlassian Learning",
    "provider": true,
    "year": "Verified Dec 24, 2026",
    "level": 1,
    "video": null,
    "type": "video",
    "subject": "Professional Certificates & Career Skills",
    "code": "Rovo Agents",
    "title": "Build Custom Solutions with Rovo Agents and Automations",
    "platforms": [],
    "format": "Self-paced learning path",
    "source": "https://community.atlassian.com/learning/path/build-custom-solutions-with-rovo-agents-and-automations",
    "description": "Use Rovo Studio to design custom AI agents and automation flows for repeatable teamwork.",
    "prereq": "Familiarity with Rovo recommended",
    "duration": "1 hr 10 min",
    "access": "Free learning path; hands-on product features depend on app subscription. No verified free credential included.",
    "resources": [
      {
        "label": "Official course or enrollment",
        "url": "https://community.atlassian.com/learning/path/build-custom-solutions-with-rovo-agents-and-automations"
      },
      {
        "label": "Work with Rovo agents and build your own",
        "url": "https://community.atlassian.com/learning/course/work-with-rovo-agents-and-build-your-own"
      },
      {
        "label": "Build automations in Rovo Studio",
        "url": "https://community.atlassian.com/learning/course/build-automations-in-rovo-studio"
      }
    ]
  }
]);

// Dated provider event — distinguish registration from issued coursework and credentials.
courses.push({
  "id": "provider-google-kaggle-ai-evaluation-2027-01",
  "school": "Official provider training",
  "publisher": "Google × Kaggle",
  "provider": true,
  "year": "Announced Dec 7, 2026 · Jan 25–29, 2027",
  "level": 4,
  "video": null,
  "type": "video",
  "subject": "AI Platforms & Practical Applications",
  "code": "AI Agent Evaluation",
  "title": "5-Day AI Evaluation Intensive",
  "platforms": [],
  "format": "Free scheduled online intensive",
  "source": "https://www.kaggle.com/competitions/5-day-ai-evaluation-intensive-course-with-google/overview/abstract",
  "directSource": "https://www.kaggle.com/competitions/5-day-ai-evaluation-intensive-course-with-google/overview/abstract",
  "directLabel": "View official course and registration details",
  "description": "Practice testing AI agents by defining expected behavior, building representative cases, selecting metrics, correcting failures and creating a repeatable benchmark. The labs use a supplied example agent and are model-neutral.",
  "prereq": "Familiarity with AI agents, coding tools and basic statistics recommended; no formal prerequisites.",
  "duration": "Jan 25–29, 2027 · about 10–15 hours of assignments plus 45–60 minutes of livestream per day",
  "access": "Free dated event. Registration was offered as of Dec 28, 2026; no separate cutoff or free credential confirmed. Kaggle account and phone verification needed for course features. Recordings and a Learn Guide were announced, not yet published.",
  "resources": [
    {
      "label": "Official course overview and FAQ",
      "url": "https://www.kaggle.com/competitions/5-day-ai-evaluation-intensive-course-with-google/overview/abstract"
    },
    {
      "label": "Google’s official announcement",
      "url": "https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-ai-evaluation-intensive-course-january-2027/"
    }
  ]
});
