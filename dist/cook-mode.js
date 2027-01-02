import { escapeText as esc } from "./meal-ideas.js";
import { dateKey } from "./local-date.js";
import { triedRecipesKey } from "./kitchen-data.js";

export function suggestedSeconds(step) {
  const match=step.match(/(?:^|[^\d/.])(\d+(?:\.\d+)?)(?:\s*(?:–|-|to)\s*\d+(?:\.\d+)?)?[\s-]*(hours?|hrs?|minutes?|mins?|seconds?|secs?)\b/i);
  if (!match) return 0;
  return Math.min(86400,Math.round(Number(match[1])*({h:3600,m:60,s:1})[match[2][0].toLowerCase()]));
}

function clock(seconds) {
  const pad=n=>String(n).padStart(2,"0");
  const hours=Math.floor(seconds/3600);
  return (hours ? hours+":" : "")+pad(Math.floor(seconds/60)%60)+":"+pad(seconds%60);
}

const options = (choices,current) => Object.entries(choices).map(([id,label])=>
  `<option value="${id}" ${String(current)===id?"selected":""}>${label}</option>`).join("");

export function ratingSection(r,read) {
  const prior=read("reviews",{})[r.id]??{};
  return `<details class="my-rating"><summary>My rating <span>${prior.taste?prior.taste+" / 5":""}${prior.mastered?" ✓ Mastered":""}</span></summary>
    <form data-rate-dish>
      <div class="rating-fields">
        <label>Taste<select name="taste">${options({"":"Select",1:"1 / 5",2:"2 / 5",3:"3 / 5",4:"4 / 5",5:"5 / 5"},prior.taste||"")}</select></label>
        <label>Difficulty<select name="difficulty">${options({"":"Select",easy:"Easy",medium:"Medium",hard:"Hard"},prior.difficulty)}</select></label>
        <label>Actual time (min)<input type="number" name="minutes" min="1" max="10080" step="1" inputmode="numeric" placeholder="Minutes" value="${esc(prior.minutes??"")}"></label>
        <label>Make again?<select name="again">${options({"":"Select",yes:"Yes",maybe:"Maybe",no:"No"},prior.again)}</select></label>
      </div>
      <label class="master-check"><input type="checkbox" name="mastered" ${prior.mastered?"checked":""}> I’ve mastered this dish</label>
      <div class="rating-bottom"><button class="button dark" type="submit">Save rating</button><span role="status"></span></div>
    </form>
  </details>`;
}

export function mountCooking(recipeDialog,cook,{read,write,triedIds,refreshTried,current,icon,stopReading}) {
  const getReview=()=>recipeDialog.querySelector(".my-rating");
  function openRating(minutes) {
    const panel=getReview();
    panel.open=true;
    if (minutes) panel.querySelector("[name=minutes]").value=minutes;
    panel.scrollIntoView({block:"center"});
    panel.querySelector("[name=taste]").focus({preventScroll:true});
  }
  recipeDialog.addEventListener("submit",e=>{
    if (!e.target.matches("[data-rate-dish]")) return;
    e.preventDefault();
    const {id}=current();
    const fields=e.target.elements;
    const review={taste:Number(fields.taste.value)||null,minutes:Number(fields.minutes.value)||null,
      difficulty:fields.difficulty.value,again:fields.again.value,mastered:fields.mastered.checked,date:dateKey(new Date())};
    const result=e.target.querySelector("[role=status]");
    if (!write("reviews",{...read("reviews",{}),[id]:review})) {
      result.textContent="Couldn’t save on this device.";
      return;
    }
    const tried=triedIds();
    tried.add(id);
    if (write(triedRecipesKey,[...tried])) refreshTried();
    getReview().querySelector("summary span").textContent=(review.taste?review.taste+" / 5":"")+(review.mastered?" ✓ Mastered":"");
    result.innerHTML='Saved · <a class="text-link" href="#restaurants/levels">Cooking levels →</a>';
  });

  let stopSession;
  recipeDialog.addEventListener("click",e=>{
    if (e.target.closest("[data-rate]")) openRating();
    if (!e.target.closest("[data-cook]")) return;
    stopReading();
    const steps=[...recipeDialog.querySelectorAll("#recipe-cooking .steps li")].map(li=>{
      const heading=li.parentElement.previousElementSibling;
      return {text:li.textContent.trim(),title:heading?.matches("h4")?heading.textContent:""};
    });
    if (!steps.length) {
      recipeDialog.querySelector("[data-cook-status]").textContent="Waiting for the method. Try again when it loads.";
      return;
    }
    recipeDialog.querySelector("[data-cook-status]").textContent="";
    const list=[...recipeDialog.querySelectorAll("[data-recipe-ingredients] li")].map(li=>
      [...li.querySelectorAll(":scope > span:not(.pronunciations),:scope > strong")].map(el=>el.textContent.trim()).join(" · "));
    const yieldText=recipeDialog.querySelector(".recipe-ingredients output")?.textContent;
    stopSession?.();
    stopSession=startSession(cook,current(),steps,list,yieldText,icon,openRating);
  });
  cook.addEventListener("close",()=>{ if (!cook.open) stopSession?.(); });
  recipeDialog.addEventListener("close",()=>{ if (cook.open) cook.close(); });
}

function startSession(dialog,recipe,steps,list,portions,icon,openRating) {
  let step=0,lock=null,active=true,wantLock=true,acquiring=false,sound;
  const started=Date.now();
  const timers=new Map();
  dialog.innerHTML=`<div class="cook-head"><b>${esc(recipe.name)}</b><button class="icon-button" data-exit aria-label="Exit cook mode">${icon("x",19)}</button></div>
    <div class="cook-metrics"><button data-awake type="button"></button><span data-elapsed></span></div>
    <progress max="${steps.length}" value="1"></progress>
    <section class="cook-step" aria-live="polite" aria-atomic="true"><h2 id="cook-title"></h2><p></p></section>
    <div class="step-buttons"><button class="button light" data-back>${icon("chevron-left",16)} Back</button>
      <button class="button dark" data-next>Next step</button></div>
    <div class="cook-timers"><form class="timer-form"><span>${icon("clock",20)} Timer</span>
      <label><input type="number" min="0" max="1440" name="min" inputmode="numeric" aria-label="Timer minutes"> min</label>
      <label><input type="number" min="0" max="59" name="sec" inputmode="numeric" aria-label="Timer seconds"> sec</label>
      <button class="button light">Start</button></form>
      <div data-timers></div><small role="status" data-timer-status></small>
    </div>
    <details class="cook-items"><summary>Ingredients${portions?" · "+esc(portions)+" serving"+(portions==="1"?"":"s"):""}</summary>
      <ul>${list.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>
    </details>
    <p class="daily-meta">Keep cook mode open for timers. Leaving stops them. Follow your ingredient list for adjusted quantities.</p>
    <div class="exit-cook" hidden><p>Stop your timers and leave cook mode?</p><button class="button light" data-stay>Keep cooking</button> <button class="button dark" data-stop>Stop timers</button></div>`;
  const q=s=>dialog.querySelector(s);
  const awake=q("[data-awake]");
  const timerForm=q(".timer-form");
  const timerStatus=q("[data-timer-status]");
  const release=()=>{
    const previous=lock;
    lock=null;
    previous?.release().catch(()=>{});
  };
  async function manageLock() {
    if (!active) return;
    if (!navigator.wakeLock?.request) {
      awake.textContent="Screen lock control unavailable";
      awake.disabled=true;
      return;
    }
    if (!wantLock || document.hidden) {
      release();
      awake.textContent="Keep screen awake";
      return;
    }
    if (acquiring || lock) return;
    acquiring=true;
    awake.textContent="Keeping screen awake…";
    try {
      const current=await navigator.wakeLock.request("screen");
      if (!active || !wantLock || document.hidden) { await current.release(); return; }
      lock=current;
      awake.textContent="Screen stays awake ✓";
      lock.addEventListener("release",()=>{
        if (lock===current) {
          lock=null;
          awake.textContent="Keep screen awake";
        }
      });
    } catch {
      awake.textContent="Retry screen wake lock";
    } finally { acquiring=false; }
  }
  awake.onclick=()=>{wantLock=!lock; manageLock();};
  function showStep() {
    const {text,title}=steps[step];
    q("progress").value=step+1;
    q("#cook-title").textContent=`Step ${step+1} of ${steps.length}${title?" · "+title:""}`;
    q(".cook-step p").textContent=text;
    q("[data-back]").disabled=step===0;
    q("[data-next]").textContent=step===steps.length-1?"Finish & rate":"Next step →";
    const preset=suggestedSeconds(text);
    timerForm.elements.min.value=preset?Math.floor(preset/60):5;
    timerForm.elements.sec.value=preset%60;
    dialog.scrollTop=0;
  }
  function enableAudio() {
    try {
      sound??=new AudioContext();
      if (sound.state==="suspended") sound.resume().catch(()=>{});
    } catch { /* Timer completion is also displayed in the dialog. */ }
  }
  function alertDone(n) {
    timerStatus.textContent=`Step ${n+1} timer finished.`;
    navigator.vibrate?.([180,90,180]);
    if (!sound || sound.state!=="running") return;
    for (const delay of [0,.3,.6]) {
      const osc=sound.createOscillator(),gain=sound.createGain();
      const t=sound.currentTime+delay;
      osc.frequency.value=880;
      gain.gain.setValueAtTime(.12,t);
      gain.gain.exponentialRampToValueAtTime(.001,t+.22);
      osc.connect(gain).connect(sound.destination);
      osc.start(t); osc.stop(t+.23);
    }
  }
  function tick() {
    const now=Date.now();
    q("[data-elapsed]").textContent=clock(Math.floor((now-started)/1000))+" elapsed";
    for (const t of timers.values()) {
      if (!t.end) continue;
      t.left=Math.max(0,Math.ceil((t.end-now)/1000));
      t.row.querySelector("output").textContent=clock(t.left);
      if (!t.left) {
        t.end=null;
        t.row.classList.add("finished");
        t.row.querySelector("[data-pause]").hidden=true;
        alertDone(t.step);
      }
    }
  }
  timerForm.onsubmit=e=>{
    e.preventDefault();
    const seconds=60*Number(timerForm.elements.min.value)+Number(timerForm.elements.sec.value);
    if (seconds<=0 || seconds>86400) { timerStatus.textContent="Choose a duration up to 24 hours.";return; }
    timerStatus.textContent="";
    enableAudio();
    const row=document.createElement("div");
    row.className="timer-row";
    row.innerHTML=`<span>Step ${step+1}</span><output></output><button data-pause>Pause</button><button aria-label="Remove timer" class="icon-button" data-remove>${icon("x",14)}</button>`;
    const t={step,row,left:seconds,end:Date.now()+seconds*1000};
    timers.set(row,t);
    row.querySelector("[data-pause]").onclick=e=>{
      tick();
      if (!t.left) return;
      t.end=t.end?null:Date.now()+t.left*1000;
      e.currentTarget.textContent=t.end?"Pause":"Resume";
    };
    row.querySelector("[data-remove]").onclick=()=>{
      row.remove(); timers.delete(row);
      if (!timers.size) { timerStatus.textContent=""; q(".exit-cook").hidden=true; }
    };
    q("[data-timers]").append(row);
    tick();
  };
  q("[data-back]").onclick=()=>{if (step>0) { step--; showStep(); }};
  function exit(finish=false) {
    if ([...timers.values()].some(t=>t.left>0)) {
      const warning=q(".exit-cook");
      warning.hidden=false;
      q("[data-stop]").onclick=()=>{timers.clear();exit(finish);};
      warning.scrollIntoView({block:"nearest"});
      q("[data-stay]").focus();
      return;
    }
    dialog.close();
    if (finish) openRating(Math.max(1,Math.round((Date.now()-started)/60000)));
  }
  q("[data-stay]").onclick=()=>{q(".exit-cook").hidden=true;};
  q("[data-exit]").onclick=()=>exit();
  q("[data-next]").onclick=()=>{
    if (step===steps.length-1) exit(true);
    else {step++;showStep();}
  };
  dialog.oncancel=e=>{e.preventDefault();exit();};
  dialog.showModal();
  showStep();
  document.addEventListener("visibilitychange",manageLock);
  manageLock();
  tick();
  const interval=setInterval(tick,250);
  return ()=>{
    if (!active) return;
    active=false;
    clearInterval(interval);
    document.removeEventListener("visibilitychange",manageLock);
    sound?.close().catch(()=>{});
    release();
  };
}
