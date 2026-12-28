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
