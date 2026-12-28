/* Run from repository root: node --test tests/official-sources.test.cjs */
const assert = require("node:assert/strict");
const {test} = require("node:test");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const read = f=>readFileSync(join(__dirname,"..",f),"utf8");
const base=["courses.js","expansion.js","platforms.js","industry.js"].map(read).join("\n");
const get = source=>new Function(source+"\nreturn {courses,groups}")();
const before=get(base), after=get(base+"\n"+read("official-sources.js"));
const rows=after.courses, find=id=>rows.find(c=>c.id===id);
const key=c=>[c.publisher||c.school,c.code,c.title].map(s=>s.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")).join("_");
test("preserves previous course and learner keys and recordings",()=>{
 for(const old of before.courses){let c=find(old.id);assert(c);assert.equal(key(c),key(old));assert.equal(c.video,old.video);}
 assert.equal(new Set(rows.map(c=>c.id)).size,rows.length);
 assert.equal(new Set(rows.map(key)).size,rows.length);
});
test("all public links are HTTPS",()=>{for(const c of rows)for(const u of [c.source,c.video,c.certificate,c.directSource,...c.resources.map(x=>x.url)].filter(Boolean))assert(u.startsWith("https://"));});
test("all direct links include verified publisher metadata",()=>{for(const c of rows.filter(x=>x.directSource)){assert.equal(c.source,c.directSource);assert(c.directLabel);assert(c.resources.length>0);assert(c.resources.every(x=>typeof x.label==="string"&&x.url.startsWith("https://")));}});
test("actual certificate and restricted-access distinctions",()=>{
 assert.equal(find("official-2026-cs50-business").certificate,"https://cs50.harvard.edu/business/certificate/");
 assert(find("c1").access.includes("70%"));assert(find("c42").access.includes("affiliation"));
 for(const c of rows.filter(x=>x.directSource?.startsWith("https://ocw.mit.edu/"))) {assert(!c.certificate);assert(c.access.includes("no "));}
 assert(find("official-mit-programming-ml").access.includes("Remaining Universal AI program courses are paid"));
 for(const c of rows.filter(x=>x.id==="c0"||x.id.startsWith("cs50fund-"))){assert(!c.directSource);assert(c.video);assert(c.access.includes("has ended"));}
});
test("actual cards use publisher as primary action and preserve fallback / provider behavior",()=>{
 const d=read("dashboard.js"),f=d.slice(d.indexOf("function card"),d.indexOf("function refreshProgress"));
 const esc=x=>String(x??"").replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
 const link=(u,l,cl)=>'<a href="'+esc(u)+'" class="'+(cl||"")+'">'+esc(l)+'</a>';
 const card=new Function("courses","colors","levels","expanded","completed","saved","esc","link","courseKey",f+";return card")(rows,{},["","Beginner","Foundation","Intermediate","Advanced"],new Set(),new Set(),new Set(),esc,link,key);
 const primary=html=>html.match(/class="actions"><a href="([^"]*)"/)?.[1];
 for(const c of rows){let html=card(c);assert(html.includes("lesson-"+c.id));assert.equal(primary(html),esc(c.directSource||c.video||c.source));if(c.directSource&&c.video)assert(html.includes(esc(c.video)));}
 assert(!card(find("c40")).includes(find("c40").source));
});

test("executive path prioritizes full free Business and preserves historical shared/saved choices",()=>{
 const d=read("dashboard.js");
 const prefix=d.slice(0,d.indexOf("let mode="));
 const courseKeySource=d.slice(d.indexOf("function courseKey"),d.indexOf("function persist"));
 const library=base+"\n"+read("official-sources.js");
 const {tracks,courseKey,courses}=new Function(library+"\n"+prefix+courseKeySource+"\nreturn {tracks,courseKey,courses};")();
 const exec=tracks.find(t=>t.id==="executive"), business=courses.find(x=>x.id==="official-2026-cs50-business"), old=courses.find(x=>x.id==="c40"), lecture=courses.find(x=>x.id==="c38");
 assert.equal(exec.ids.length,9);
 assert.equal(exec.ids[2],business.id);assert(!exec.ids.includes(old.id));assert(!exec.ids.includes(lecture.id));
 assert.equal(lecture.parent,business.id);assert.equal(lecture.certificate,null);
 assert.equal(business.directSource,"https://cs50.harvard.edu/business/");
 assert(business.access.includes("June 30, 2027, 23:59 UTC"));
 assert(business.resources.some(r=>r.url==="https://cs50.harvard.edu/business/assignments/"));
 assert(business.resources.some(r=>r.url==="https://cs50.harvard.edu/business/faqs/"));
 for(const t of tracks)for(const id of t.ids)assert(courses.some(c=>c.id===id));
 // Run the real backup validation and restoration functions with fictional local state.
 const p=read("pathways.js"), validateApply=p.slice(p.indexOf("  function validate(raw)"),p.indexOf("  function storeProfile()"));
 const oldKeys=[courseKey(old),courseKey(lecture)],profile={format:"highland-university-learning",version:1,active:"executive",custom:oldKeys,saved:[oldKeys[0]],completed:[oldKeys[1]]};
 const result=new Function("courses","courseKey","tracks","raw",
 'const courseByKey=new Map(courses.map(c=>[courseKey(c),c])),preset=tracks.slice();let active="",custom=[],draft=[],saved,completed;'+validateApply+"apply(validate(raw));return {active,custom,saved:[...saved],completed:[...completed]};"
 )(courses,courseKey,tracks,profile);
 assert.deepEqual(result,{active:"executive",custom:["c40","c38"],saved:["c40"],completed:["c38"]});
 // The real shared-path parser must preserve old course keys, ordering and no write.
 const restoreRoute=p.slice(p.indexOf("  function restoreRoute("),p.indexOf("  function renderStatus"));
 const resolved=new Function("courses","courseKey","tracks","fragment",
 'const courseByKey=new Map(courses.map(c=>[courseKey(c),c]));const sharedTrack={id:"shared",name:"Shared pathway",ids:[]},location={hash:fragment};let seen=null;const view=id=>{seen=id;},opt=()=>{};'+restoreRoute+"restoreRoute(true);return {ids:sharedTrack.ids,seen};"
 )(courses,courseKey,tracks.slice(),"#syllabus="+oldKeys.join(","));
 assert.deepEqual(resolved,{ids:["c40","c38"],seen:"shared"});
});


test("dated Google Kaggle intensive is free provider training, not a credential",()=>{
 const c=find("provider-google-kaggle-ai-evaluation-2027-01");
 assert(c.provider);assert.equal(c.school,"Official provider training");
 assert.equal(c.level,4);assert(!c.video);assert(!c.certificate);
 assert(c.year.includes("Jan 25–29, 2027"));assert(c.access.includes("no separate cutoff or free credential confirmed"));
 assert(c.access.includes("not yet published"));assert.equal(c.source,c.directSource);
 assert(c.resources.some(r=>r.url.startsWith("https://blog.google/")));
 assert(read("index.html").includes('platforms.js?v=20261228-eval'));
});
