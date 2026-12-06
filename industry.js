// Verified independent training. These resources are not university coursework
// or official product-vendor certification. No external content is embedded.
const industrySubject="Industry & Professional AI Training";
groups.push(industrySubject);
const industryPublisher="The Code";
const industryCatalog="Independent industry training";
const industryDirectory="https://codenewsletter.ai/guides";
const industryRows=[
  ["industry-code-agentic","Agentic Engineering","The Ultimate Guide to Agentic Engineering",["Claude Code"],3,"https://agentic-coding-guide.netlify.app/","Practical introduction to coding agents, supervised workflows, context, team coordination, permissions, verification and data protection.","Software development experience; optional AI tool access","29 lessons across 5 modules · self-paced; study hours not published","https://agentic-coding-guide.netlify.app/module-1/"],
  ["industry-code-cto","CTO Field Guide","The Ultimate CTO Field Guide for 2026",[],3,"https://cto-guide.netlify.app/","A professional leadership guide to AI adoption, productivity measurement, specification-driven work, governance and AI cost management.","Engineering leadership or technology management experience","26 lessons across 5 modules · self-paced; study hours not published","https://cto-guide.netlify.app/module-1/"],
  ["industry-code-staff","Staff Engineer Guide","How Top Staff Engineers Actually Operate",[],3,"https://thecode-staff-engineer.netlify.app/","Career and technical leadership guidance for staff engineers, covering scope, cross-team influence, promotion, first-year expectations and AI-assisted software development.","Software engineering experience","20 lessons across 5 modules · self-paced; study hours not published","https://thecode-staff-engineer.netlify.app/module-1/"]
];
for(const [id,code,title,platforms,level,source,description,prereq,duration,moduleUrl] of industryRows){
  courses.push({id,school:industryCatalog,publisher:industryPublisher,provider:true,industry:true,code,title,platforms,level,year:"Verified Dec 6, 2026",format:"Free self-paced written guide",video:null,source,description,prereq,duration,access:"Free public reading · no university credit · optional tools may have separate costs",resources:[U("First module and written lessons",moduleUrl),U("Publisher resource directory",industryDirectory)],subject:industrySubject,type:"materials"});
}
