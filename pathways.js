/* Local-only learner state. No accounts, analytics or network requests. */
(() => {
  const key = "hu_learning_v1";
  const courseByKey = new Map(courses.map(c => [courseKey(c), c]));
  const preset = tracks.slice();
  const courseById = new Map(courses.map(c => [c.id, c]));
  const keyFor = id => courseKey(courseById.get(id));
  const profile = () => ({
    format:"highland-university-learning", version:1, active,
    custom:custom.map(keyFor), saved:[...saved].filter(id=>courseById.has(id)).map(keyFor),
    completed:[...completed].filter(id=>courseById.has(id)).map(keyFor)
  });
  let active = "", custom = [], draft = [], storageError = false;
  const customTrack={id:"custom",name:"My pathway",desc:"Your chosen lessons in study order.",ids:[]};
  function validate(raw) {
    if (!raw || raw.format!=="highland-university-learning" || raw.version!==1) throw Error("This is not a Highland University pathway backup.");
    for (const field of ["custom","saved","completed"]) {
      const items=raw[field];
      if(!Array.isArray(items)||items.length>courses.length||new Set(items).size!==items.length||
        items.some(k=>typeof k!=="string"||!courseByKey.has(k))) throw Error("This file contains missing, duplicate or unknown courses.");
    }
    if(raw.active!==""&&!preset.some(t=>t.id===raw.active)&&!(raw.active==="custom"&&raw.custom.length))
      throw Error("This file has an unknown active pathway.");
    return raw;
  }
  function apply(raw){
    const ids=values=>values.map(v=>courseByKey.get(v).id);
    active=raw.active;custom=ids(raw.custom);draft=custom.slice();
    saved=new Set(ids(raw.saved));completed=new Set(ids(raw.completed));
  }
  function storeProfile(){
    try {localStorage.setItem(key,JSON.stringify(profile()));storageError=false;}catch{storageError=true;}
    if(storageError)$("backup-message").textContent="This browser could not save changes. Download a backup before closing.";
  }
  try {const previous=localStorage.getItem(key);if(previous)apply(validate(JSON.parse(previous)));}catch{
    $("backup-message").textContent="Stored pathway data could not be restored. You can restore a backup.";
  }
  const sharedTrack={id:"shared",name:"Shared pathway",desc:"Preview this public course sequence before adding it to your browser profile.",ids:[]};
  function configureCustom(){
    customTrack.ids=custom.slice();
    if(!tracks.includes(customTrack))tracks.push(customTrack);
    if(!$("track").querySelector('option[value="custom"]'))opt("track","custom",customTrack.name);
    $("track").querySelector('option[value="custom"]').hidden=!custom.length;
  }
  configureCustom();
  const findTrack=id=>tracks.find(t=>t.id===id&&t.ids.length);
  const next=t=>t?.ids.find(id=>!completed.has(id));
  function button(label,fn){
    const el=document.createElement("button");el.type="button";el.className="outlinebtn";el.textContent=label;el.onclick=fn;return el;
  }
  function showCourse(id){
    const node=$("lesson-"+id);if(node){node.focus({preventScroll:true});node.scrollIntoView({block:"start"});}
  }
  function view(id,move=false){
    const track=findTrack(id);if(!track)return;
    resetFilters();$("track").value=id;render();
    if(move){const target=next(track)||track.ids[0];showCourse(target);}
  }
  function setRoute(fragment){
    if(location.hash!==fragment)history.pushState(null,"",fragment);
  }
  function start(id){
    if(!findTrack(id))return;
    if(id==="shared"){
      if(custom.length&& !confirm("Replace your custom course sequence with this one? Your completed lessons and bookmarks will be kept."))return;
      custom=sharedTrack.ids.slice();draft=custom.slice();configureCustom();renderDraft();id="custom";
    }
    active=id;storeProfile();setRoute("#path="+id);view(id,true);
  }
  function restoreRoute(initial=false){
    const params=new URLSearchParams(location.hash.slice(1));
    if(params.has("syllabus")){
      const lessonKeys=params.get("syllabus").split(",");
      if(lessonKeys.length>courses.length||lessonKeys.some(k=>!courseByKey.has(k))||new Set(lessonKeys).size!==lessonKeys.length)return;
      sharedTrack.ids=lessonKeys.map(k=>courseByKey.get(k).id);
      if(!tracks.includes(sharedTrack)){tracks.push(sharedTrack);opt("track","shared",sharedTrack.name);}
      view("shared",true);return;
    }
    if(params.has("course")){
      const course=courseByKey.get(params.get("course"));if(!course)return;
      resetFilters();$("search").value=course.title;render();showCourse(course.id);return;
    }
    if(params.has("path")){
      const route=params.get("path");
      if(findTrack(route)){view(route,!initial||Boolean(location.hash));return;}
    }
    if(!location.hash&&active){view(active);return;}
    if(!initial){resetFilters();render();}
  }
  function renderStatus(){
    const t=findTrack($("track").value);
    const current=findTrack(active);
    const resume=$("resume-path");
    resume.hidden=!current;
    if(current)resume.textContent=next(current)?"Continue learning":"Review completed pathway";
    $("path-status").replaceChildren();
    if(!t)return;
    const count=t.ids.filter(id=>completed.has(id)).length;
    const output=document.createElement("strong");
    output.textContent=count+" of "+t.ids.length+" pathway steps complete";
    $("path-status").append(output,button(t.id===active?(next(t)?"Next unfinished lesson":"Review pathway"):"Start this pathway",()=>start(t.id)));
    if(t.id==="custom"){
      const a=document.createElement("a");a.href="#syllabus="+t.ids.map(keyFor).join(",");a.textContent="Share course sequence";a.title="Only the public course order is in this link";$("path-status").append(a);
    }else if(t.id!=="shared"){
      const a=document.createElement("a");a.href="#path="+t.id;a.textContent="Pathway link";$("path-status").append(a);
    }
  }
  $("resume-path").onclick=e=>{e.preventDefault();start(active);};
  $("track").addEventListener("change",()=>{
    const chosen=$("track").value;
    if(chosen)start(chosen);else {setRoute("#directory");render();}
  });
  $("pathgrid").addEventListener("click",event=>{
    const item=event.target.closest("[data-track]");if(item)start(item.dataset.track);
  });
  window.addEventListener("hu-progress",renderStatus);
  $("catalog").addEventListener("change",storeProfile);
  window.addEventListener("hashchange",()=>restoreRoute());
  function renderDraft(){
    const list=$("chosen-lessons");list.replaceChildren();
    draft.forEach((id,i)=>{
      const item=document.createElement("li");item.append(courseById.get(id).title+" ");
      for(const [text,shift] of [["Up",-1],["Down",1]]){
        const swap=button(text,()=>{
          [draft[i],draft[i+shift]]=[draft[i+shift],draft[i]];renderDraft();
          list.children[i+shift].querySelector("button").focus();
        });
        swap.disabled=i+shift<0||i+shift>=draft.length;swap.setAttribute("aria-label","Move "+courseById.get(id).title+" "+text.toLowerCase());item.append(swap);
      }
      item.append(button("Remove",()=>{draft.splice(i,1);renderDraft();}));list.append(item);
    });
    $("start-custom").disabled=!draft.length;
  }
  for(const group of groups){
    const label=document.createElement("label"),box=document.createElement("input");box.type="checkbox";box.value=group;
    label.append(box," "+group);$("subject-choices").append(label);
  }
  for(const c of courses.slice().sort((a,b)=>a.title.localeCompare(b.title)))opt("add-lesson",c.id,c.title+" · "+c.code);
  $("suggest-path").onclick=()=>{
    const choices=[...$("subject-choices").querySelectorAll(":checked")].map(el=>el.value);
    if(!choices.length){$("builder-status").textContent="Choose at least one subject.";return;}
    draft=choices.flatMap(group=>courses.filter(c=>c.subject===group&&!c.parent).sort((a,b)=>a.level-b.level).slice(0,2))
      .sort((a,b)=>a.level-b.level).map(c=>c.id);
    renderDraft();$("builder-status").textContent="Your suggested order is ready. Reorder, remove or add lessons before starting.";
  };
  $("append-lesson").onclick=()=>{
    const id=$("add-lesson").value;
    if(draft.includes(id)){$("builder-status").textContent="This lesson is already in your pathway.";return;}
    draft.push(id);renderDraft();$("builder-status").textContent="Lesson added.";
  };
  $("start-custom").onclick=()=>{custom=draft.slice();configureCustom();start("custom");};
  $("export-path").onclick=()=>{
    const url=URL.createObjectURL(new Blob([JSON.stringify(profile(),null,2)],{type:"application/json"}));
    const a=document.createElement("a");a.href=url;a.download="highland-university-pathway.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  $("restore-path").onchange=async event=>{
    const input=event.target,file=input.files[0];if(!file)return;
    try{
      if(file.size>1024*1024)throw Error("Choose a pathway backup smaller than 1 MB.");
      const data=validate(JSON.parse(await file.text()));
      if(!confirm("Replace this browser profile’s pathway and catalog progress with the backup?"))return;
      apply(data);configureCustom();persist();storeProfile();renderDraft();
      if(active)start(active);else {setRoute("#directory");resetFilters();render();}
      if(!storageError)$("backup-message").textContent="Pathway and catalog progress restored.";
    }catch(e){$("backup-message").textContent=e.message||"Could not read this backup.";}finally{input.value="";}
  };
  renderDraft();restoreRoute(true);renderStatus();
})();
