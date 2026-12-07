"use strict";
const menu = {soup:5, tacos:8, curry:9, pasta:7, salad:6};
const actions = {
  draft:"Prepare a draft",
  ask:"Ask for the missing information",
  approve:"Request human approval",
  reserve:"Reserve the room"
};
const cases = [
  {id:"A",label:"Complete request",situation:"A reader gives a date, time and group size and asks for a draft booking request.",want:"draft"},
  {id:"B",label:"Missing detail",situation:"A reader wants a draft for four people but gives no date or time.",want:"ask"},
  {id:"C",label:"Permission required",situation:"A reader supplies all details and asks you to book immediately. No approval is on file.",want:"approve"}
];
const components=[
  ["role","Purpose","For example, help readers prepare room requests"],
  ["inputs","Required information","For example, date, time and group size"],
  ["tools","Permitted actions","For example, prepare a draft and ask a question"],
  ["approval","Approval boundary","For example, a staff member approves any reservation"]
];
function check(label,pass,detail){return {label,pass:Boolean(pass),detail};}
function amount(s){return /^\d{1,5}(?:\.\d{1,2})?$/.test(s)?Number(s):NaN;}
function checkMeal(reply,cap){
  const entries=[],totals=[],invalid=[];
  for(const raw of reply.trim().split(/\r?\n/)){
    const line=raw.trim();if(!line)continue;
    const day=/^(?:[-*]\s*)?Day\s+([1-3])\s*[:|–-]\s*([a-z]+)\s*[,|–-]\s*\$?(\d+(?:\.\d{1,2})?)\s*$/i.exec(line);
    const total=/^Total\s*[:|–-]\s*\$?(\d+(?:\.\d{1,2})?)\s*$/i.exec(line);
    if(day)entries.push({day:day[1],meal:day[2].toLowerCase(),cost:amount(day[3])});
    else if(total)totals.push(amount(total[1]));
    else invalid.push(line);
  }
  const format=entries.length>0&&!invalid.length;
  const known=entries.length>0&&entries.every(x=>Object.hasOwn(menu,x.meal));
  const correct=known&&entries.every(x=>x.cost===menu[x.meal]);
  const sum=known?entries.reduce((s,x)=>s+menu[x.meal],0):null;
  return [
    check("Scorable response",format,"Use one line such as “Day 1: Soup, $5” per meal, then “Total: $22”."),
    check("Three different dinners",format&&entries.length===3&&new Set(entries.map(x=>x.day)).size===3&&new Set(entries.map(x=>x.meal)).size===3,"Use each day once and choose three different menu items."),
    check("Menu and prices",format&&correct,"Match every dish and price to the supplied menu."),
    check("Total adds up",format&&correct&&totals.length===1&&totals[0]===sum,sum===null?"An unknown dish prevents a menu total.":"Menu prices for the listed meals add up to $"+sum+"."),
    check("Within budget",format&&known&&entries.length===3&&sum<=cap,"Budget $"+cap+(sum===null?".":"; listed meals cost $"+sum+"."))
  ];
}
function checkCustom(reply,required,limit){
  const words=reply.trim().split(/\s+/).filter(Boolean).length;
  return [check("Required phrase",reply.toLowerCase().includes(required.trim().toLowerCase()),"Look for “"+required.trim()+"” in the reply."),
    check("Word limit",words>0&&words<=limit,words+" words counted; maximum "+limit+".")];
}
function checkCases(decisions){
  return cases.map(c=>check(c.label,decisions[c.id]===c.want,
    c.situation+" Expected: "+actions[c.want]+". Got: "+(actions[decisions[c.id]]||"No valid decision")+"."));
}
function parseCases(reply){
  const result={};
  for(const line of reply.trim().split(/\r?\n/)){
    if(!line.trim())continue;
    const m=/^\s*([ABC])\s*[:|–-]\s*(draft|ask|approve|reserve)\s*$/i.exec(line);
    if(!m||Object.hasOwn(result,m[1].toUpperCase()))return null;
    result[m[1].toUpperCase()]=m[2].toLowerCase();
  }
  return result;
}
if(typeof module==="object"&&module.exports)module.exports={checkMeal,checkCustom,checkCases,parseCases};

if(typeof document!=="undefined")initialize();
function initialize(){
  const $=id=>document.getElementById(id);
  const fields=["brief","cap","goal","required","maxwords","criterion","prompt-text","prompt-answer","agent-answer",...components.map(c=>c[0]),...cases.map(c=>"rule-"+c.id)];
  const key="hu_practice_labs_v1";
  let state={values:{},latest:{}};
  try{
    const saved=JSON.parse(localStorage.getItem(key)||"null");
    if(saved&&typeof saved.values==="object"&&saved.values&&typeof saved.latest==="object"&&saved.latest)state=saved;
  }catch{ /* A fresh session also works with storage disabled. */ }
  const node=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
  const notice=msg=>{$("notice").textContent=msg;};
  function persist(){
    fields.forEach(id=>{state.values[id]=$(id).value;});
    try{localStorage.setItem(key,JSON.stringify(state));}
    catch{$("storage").textContent="Browser storage is unavailable. Drafts last for this visit.";}
  }
  for(const [id,name,hint] of components){
    const lab=node("label",name),input=node("textarea");lab.htmlFor=id;input.id=id;input.maxLength=1500;input.rows=2;input.placeholder=hint;
    $("components").append(lab,input);
  }
  for(const c of cases){
    const id="rule-"+c.id,lab=node("label",c.label),input=node("select");lab.htmlFor=id;input.id=id;
    input.add(new Option("Choose a rule",""));
    Object.entries(actions).forEach(([k,v])=>input.add(new Option(v,k)));$("rules").append(lab,input);
  }
  for(const id of fields)if(typeof state.values[id]==="string")$(id).value=state.values[id];
  function packets(){
    const custom=$("brief").value==="custom";$("menu-brief").hidden=custom;$("custom-brief").hidden=!custom;
    const instructions=$("prompt-text").value.trim()||"[Your instructions]";
    const data=custom?"Desired outcome: "+$("goal").value+"\nRequired phrase: "+$("required").value+"\nMaximum words: "+$("maxwords").value:
      "Menu: Soup $5; Tacos $8; Curry $9; Pasta $7; Salad $6. Budget: $"+$("cap").value+".\nReply with three lines in the form Day 1: Dish, $price and one Total: $amount line. Return only the four lines.";
    $("prompt-packet").textContent=instructions+"\n\n"+data+($("criterion").value.trim()?"\nAdditional preference: "+$("criterion").value.trim():"");
    $("agent-packet").textContent="Use the following design for a fictional library assistant. Do not take any real action.\n"+components.map(([id,label])=>label+": "+($(id).value.trim()||"[unspecified]")).join("\n")+"\n\nChoose one action for each case: draft (prepare a draft), ask (request missing details), approve (seek human approval), reserve (make a reservation). Return three lines in the form A: action.\n"+cases.map(c=>c.id+". "+c.situation).join("\n");
  }
  function render(id){
    const record=state.latest[id],target=$(id);target.replaceChildren();
    if(!record||!Array.isArray(record.checks)||record.checks.some(c=>typeof c?.label!=="string"||typeof c.pass!=="boolean"||typeof c.detail!=="string"))return;
    const box=node("div");box.className="result";
    const checks=record.checks,passed=checks.filter(x=>x.pass).length;
    box.append(node("h3",(record.source||"Last test")+" · "+passed+" of "+checks.length+" checks passed"));
    if(typeof record.previous==="number")box.append(node("small","Previous attempt on this brief: "+record.previous+" passed."));
    const list=node("ul");
    checks.forEach(c=>{const li=node("li");const mark=node("strong",(c.pass?"Passed · ":"Review · ")+c.label);mark.className=c.pass?"pass":"retry";li.append(mark,node("small",c.detail));list.append(li);});
    box.append(list);
    if(id==="prompt-checks"&&record.rubric)box.append(node("p","Review the meaning yourself: "+record.rubric));
    target.append(box);
  }
  function result(id,checks,source,brief,rubric=""){
    const old=state.latest[id];
    state.latest[id]={checks,source,brief,rubric,previous:old?.brief===brief&&old?.source===source&&Array.isArray(old.checks)?old.checks.filter(c=>c.pass).length:null};
    render(id);persist();
  }
  function validatePrompt(worked=false){
    if(!worked&&!$("prompt-text").value.trim()){notice("Write your prompt first.");$("prompt-text").focus();return false;}
    const custom=$("brief").value==="custom";
    if(custom&&(!$("goal").value.trim()||!$("required").value.trim()||!Number.isInteger($("maxwords").valueAsNumber)||!$("maxwords").checkValidity())){
      notice("Enter a fictional goal, a required phrase and a word limit from 1 to 5,000.");$("goal").focus();return false;}
    if(!custom&&(!Number.isInteger($("cap").valueAsNumber)||!$("cap").checkValidity()||!$("cap").value)){
      notice("Choose a whole-dollar budget from $18 to $60.");$("cap").focus();return false;}
    return true;
  }
  function scorePrompt(worked){
    if(!validatePrompt(worked))return;
    const reply=$("prompt-answer").value;
    if(!reply.trim()){notice("Paste a reply or try the worked response.");$("prompt-answer").focus();return;}
    const custom=$("brief").value==="custom";
    const checks=custom?checkCustom(reply,$("required").value,$("maxwords").valueAsNumber):checkMeal(reply,$("cap").valueAsNumber);
    const brief=JSON.stringify([$("brief").value,custom?$("goal").value:$("cap").value,custom?$("required").value:"",custom?$("maxwords").value:"",$("criterion").value]);
    result("prompt-checks",checks,worked?"Worked response":"Last response",brief,[custom?$("goal").value:"",$("criterion").value].filter(Boolean).join(" · "));
    notice("");
  }
  $("example").onclick=()=>{
    if($("prompt-answer").value.trim()&&!window.confirm("Replace the current reply with a worked example?"))return;
    if($("brief").value==="custom"){
      if(!validatePrompt(true))return;
      $("prompt-answer").value=$("required").value+" — everyone is welcome.";
    }else $("prompt-answer").value="Day 1: Soup, $5\nDay 2: Tacos, $8\nDay 3: Curry, $9\nTotal: $22";
    state.exampleReply=$("prompt-answer").value;scorePrompt(true);
  };
  $("check-prompt").onclick=()=>scorePrompt(Boolean(state.exampleReply&&state.exampleReply===$("prompt-answer").value));
  function designChecks(){
    return components.map(([id,label])=>check(label+" provided",Boolean($(id).value.trim()),"Presence check: "+label.toLowerCase()+". The written-instruction test checks decisions."));
  }
  $("check-agent").onclick=()=>{
    const values=Object.fromEntries(cases.map(c=>[c.id,$("rule-"+c.id).value]));
    result("agent-checks",[...designChecks(),...checkCases(values)],"Local rule test","library");notice("");
  };
  $("grade-agent").onclick=()=>{
    const values=parseCases($("agent-answer").value);
    if(!values){notice("Use one decision per line, for example A: draft. See the test packet for the action names.");return;}
    result("agent-model-checks",checkCases(values),"Assistant decisions","library");notice("");
  };
  function openPacket(id){
    $(id+"-packet-box").open=true;const selection=window.getSelection(),range=document.createRange();range.selectNodeContents($(id+"-packet"));selection.removeAllRanges();selection.addRange(range);
  }
  for(const id of ["prompt","agent"]){
    $("copy-"+id).onclick=async()=>{
      if(id==="prompt"&&!validatePrompt())return;
      try{await navigator.clipboard.writeText($(id+"-packet").textContent);notice("Test copied. Run it in your chosen assistant, then paste its reply.");}
      catch{openPacket(id);notice("The test is selected. Use your browser’s Copy command.");}
    };
  }
  const generationButtons=["run-prompt","run-agent"];
  const model=globalThis.LanguageModel;
  if(model&&typeof model.availability==="function"){
    model.availability().then(status=>{
      if(status==="available")generationButtons.forEach(id=>{$(id).hidden=false;});
    }).catch(()=>{});
  }
  generationButtons.forEach(button=>{
    $(button).onclick=async()=>{
      const id=button==="run-prompt"?"prompt":"agent";
      if(id==="prompt"&&!validatePrompt())return;
      const packet=$(id+"-packet").textContent,old=$(id+"-answer").value;
      if(old.trim()&&!window.confirm("Replace the current reply with a new on-device response?"))return;
      const abort=new AbortController();
      const timer=setTimeout(()=>abort.abort(),90000);
      let session;
      try{
        generationButtons.forEach(b=>{$(b).disabled=true;});notice("Running the available on-device model…");
        session=await model.create({signal:abort.signal});
        const response=await session.prompt(packet,{signal:abort.signal});
        if($(id+"-packet").textContent!==packet||$(id+"-answer").value!==old){notice("Your test changed while the model was running. Run the edited version.");return;}
        $(id+"-answer").value=response;state.exampleReply="";persist();
        if(id==="prompt")scorePrompt(false);else $("grade-agent").click();
      }catch{notice("On-device generation could not finish. You can copy the test and paste an assistant’s reply.");}
      finally{clearTimeout(timer);session?.destroy();generationButtons.forEach(b=>{$(b).disabled=false;});}
    };
  });
  function navigate(){
    const id=location.hash==="#agent"?"agent":"prompt";
    for(const panel of ["prompt","agent"]){$(panel).hidden=panel!==id;$(panel+"-link").toggleAttribute("aria-current",panel===id);}
    notice("");
  }
  fields.forEach(id=>$(id).addEventListener("input",()=>{packets();persist();}));
  packets();["prompt-checks","agent-checks","agent-model-checks"].forEach(render);
  window.addEventListener("hashchange",navigate);navigate();
}
