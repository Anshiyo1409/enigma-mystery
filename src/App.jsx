import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, BookOpen, Home, Fingerprint, ChevronRight, ArrowLeft, ArrowRight, Clock3, LockKeyhole, Check, X, Eye, Lightbulb, Menu, Trophy, NotebookPen, MapPin, UserRound, Sparkles, Shield, Play, RotateCcw, FileText, Link2, GitBranch } from "lucide-react";

const CASES = [
  {
    id:"mansion", title:"The Midnight Mansion", category:"Disappearance", difficulty:"Easy", duration:"15–20 min",
    short:"A famous collector vanishes from a locked mansion. Three people know more than they admit.",
    location:"Blackwood Estate", scene:"A locked study. A stopped watch. A hidden passage.",
    image:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1100&q=85",
    suspects:[
      {id:"elena",name:"Elena Blackwood",role:"The Niece",bio:"A frequent visitor who stands to inherit the estate.",statement:"I was in the conservatory reading until the housekeeper called.",motive:"A disputed inheritance"},
      {id:"miles",name:"Miles Carter",role:"The Groundskeeper",bio:"Has maintained the estate for twelve years.",statement:"I was outside checking the east gate after the storm.",motive:"Recently threatened with dismissal"},
      {id:"victor",name:"Dr. Victor Hale",role:"The Family Physician",bio:"A trusted friend with access to private rooms.",statement:"I left the study at 9:30 PM and went straight to the front entrance.",motive:"A secret debt owed to Edmund"}
    ],
    clues:[
      {id:"watch",title:"The Stopped Watch",type:"Object",icon:"⌚",description:"The pocket watch stopped at 9:42 PM. A smear of dark green wax is caught beneath its clasp.",detail:"The green wax matches the sealing wax used on private correspondence in the study."},
      {id:"window",title:"The Locked Window",type:"Scene",icon:"▧",description:"The study window is latched from the inside. There are no footprints in the wet flowerbed below.",detail:"The window was not used as an exit. The disappearance was staged to look impossible."},
      {id:"letter",title:"The Torn Letter",type:"Document",icon:"✉",description:"A torn note reads: '...the east passage will remain open after the clock strikes nine.'",detail:"The east passage connects the study corridor to the old servants' stairwell."},
      {id:"mud",title:"The Muddy Footprint",type:"Trace",icon:"◉",description:"A partial muddy print appears near the bookcase. The tread has a distinctive narrow heel.",detail:"The print is too narrow for the groundskeeper's heavy boots. It resembles a formal shoe."},
      {id:"key",title:"The Brass Key",type:"Object",icon:"⚿",description:"A small brass key is hidden behind a loose book. It opens the old servants' stairwell.",detail:"The key has a faint trace of green sealing wax, linking it to the study."}
    ],
    solution:"victor",
    explanation:"Dr. Victor Hale used the old servants' stairwell to move Edmund out of the study. The torn letter revealed the passage, the brass key confirmed access, and the narrow formal-shoe print contradicted the groundskeeper's heavy boots. The green wax links the staged timing to the study's private correspondence."
  },
  {
    id:"midnight-express",title:"The Midnight Express",category:"Missing Passenger",difficulty:"Medium",duration:"20–25 min",
    short:"A passenger disappears from a moving train. The compartment is locked, but someone left a clue behind.",
    location:"Blackridge Night Train",scene:"A locked compartment. A ticket punched twice. A train that never stopped.",
    image:"https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1100&q=85",
    suspects:[
      {id:"conductor",name:"Arthur Wells",role:"The Conductor",bio:"Responsible for checking tickets and locking carriages.",statement:"I checked the compartment at 11:10 and it was empty.",motive:"A passenger complained about his conduct"},
      {id:"singer",name:"Clara Voss",role:"The Performer",bio:"Travelling with a locked instrument case.",statement:"I stayed in the dining car for the entire journey.",motive:"The missing passenger knew her real identity"},
      {id:"merchant",name:"Jonas Reed",role:"The Merchant",bio:"A quiet traveller carrying several sealed parcels.",statement:"I never left my seat in carriage six.",motive:"A valuable parcel was at risk"}
    ],
    clues:[
      {id:"ticket",title:"The Double-Punched Ticket",type:"Document",icon:"🎫",description:"The missing passenger's ticket has two punches, though the route only required one.",detail:"The second punch was made by an onboard conductor's punch, not the station machine."},
      {id:"case",title:"The Instrument Case",type:"Object",icon:"🎻",description:"Clara's case is unusually heavy and has fresh scratches near its hinges.",detail:"The case is large enough to conceal a folded emergency uniform, but not a person."},
      {id:"schedule",title:"The Timetable Note",type:"Document",icon:"🕰",description:"A handwritten note marks a brief signal stop at mile marker 42.",detail:"The train slowed at the signal without stopping at a platform."},
      {id:"thread",title:"Blue Uniform Thread",type:"Trace",icon:"🧵",description:"A blue thread is caught in the compartment door latch.",detail:"The thread matches the conductor's uniform fabric."}
    ],
    solution:"conductor",
    explanation:"Arthur Wells used the brief signal slowdown to move the passenger through the service vestibule. The double-punched ticket and matching uniform thread connect him to the compartment. His claim that he only checked after the disappearance contradicts the evidence."
  },
  {
    id:"cyber-heist",title:"The Cyber Heist",category:"Digital Theft",difficulty:"Hard",duration:"25–30 min",
    short:"A secure research file is stolen without a forced entry. The system logs tell a different story.",
    location:"Helix Research Lab",scene:"A silent server room. A forged login. One overlooked access log.",
    image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=85",
    suspects:[
      {id:"nina",name:"Nina Park",role:"The Security Analyst",bio:"Designed the lab's access monitoring system.",statement:"I was monitoring the perimeter cameras all night.",motive:"Her security contract was ending"},
      {id:"owen",name:"Owen Blake",role:"The Systems Engineer",bio:"Maintains the lab servers and backup network.",statement:"I was repairing the cooling unit in the basement.",motive:"A rival firm offered him a position"},
      {id:"maya",name:"Maya Chen",role:"The Research Lead",bio:"Owns the stolen research and its encryption keys.",statement:"I logged out at 8 PM and went home.",motive:"The research was about to be published"}
    ],
    clues:[
      {id:"login",title:"The Ghost Login",type:"Digital",icon:"⌘",description:"A login appears under a retired account at 2:14 AM, even though the account was disabled.",detail:"The retired account's token was still cached on a maintenance terminal."},
      {id:"cooling",title:"Cooling Alert",type:"System",icon:"❄",description:"The server room cooling system was manually paused for exactly four minutes.",detail:"Only the systems engineer's maintenance panel can pause cooling without triggering a full alarm."},
      {id:"usb",title:"Unregistered USB",type:"Object",icon:"▣",description:"A small storage device was found behind the network cabinet.",detail:"The device contains a script that copied the research file and cleared one local log."},
      {id:"camera",title:"Camera Blind Spot",type:"Digital",icon:"◉",description:"One corridor camera recorded a repeated 12-second loop at 2:10 AM.",detail:"The loop was injected from the maintenance terminal, not the security console."}
    ],
    solution:"owen",
    explanation:"Owen Blake used the maintenance terminal to reuse a cached token, pause the cooling alert, and loop the corridor camera while copying the file to an unregistered USB. The maintenance-only cooling control and injected camera loop point to his access."
  },
  {
    id:"museum-cipher",title:"The Museum Cipher",category:"Artifact Mystery",difficulty:"Medium",duration:"20–25 min",
    short:"An ancient map disappears during a gala. A coded catalogue entry may reveal where it went.",
    location:"Aster Museum, East Gallery",scene:"An empty display case. A cipher in the catalogue. A suspicious restoration.",
    image:"https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1100&q=85",
    suspects:[
      {id:"curator",name:"Iris Moore",role:"The Curator",bio:"Oversaw the exhibition and its catalogue.",statement:"I was welcoming donors in the main hall.",motive:"The museum faced a funding crisis"},
      {id:"restorer",name:"Felix Grant",role:"The Restorer",bio:"Had special access to the artifact display case.",statement:"I was in the conservation studio all evening.",motive:"He believed the map belonged to his family"},
      {id:"donor",name:"Theo Vale",role:"The Donor",bio:"Financed the exhibition and requested a private viewing.",statement:"I never entered the east gallery alone.",motive:"Wanted exclusive ownership of the map"}
    ],
    clues:[
      {id:"catalogue",title:"The Coded Catalogue",type:"Document",icon:"📜",description:"A catalogue entry contains an unusual sequence of capital letters: E-A-S-T-3.",detail:"The sequence points to storage drawer East 3 in the conservation archive."},
      {id:"glass",title:"The Display Glass",type:"Trace",icon:"◇",description:"The case glass is unbroken, but a fine line of fresh adhesive remains on its frame.",detail:"The case was opened with a restoration tool and resealed, not broken into."},
      {id:"glove",title:"The Cotton Glove",type:"Trace",icon:"🧤",description:"A white cotton glove with blue pigment is found near the archive door.",detail:"The conservation studio uses this exact glove type when handling painted artifacts."},
      {id:"ledger",title:"The Archive Ledger",type:"Document",icon:"▤",description:"Drawer East 3 was signed out under a restorer's access code at 9:05 PM.",detail:"Only the restoration team had permission to sign out the archive drawer."}
    ],
    solution:"restorer",
    explanation:"Felix Grant used his restoration access to open and reseal the display case, then moved the map to archive drawer East 3. The coded catalogue, pigment-stained conservation glove, and archive ledger all support the same conclusion."
  }
];

const loadProgress = () => { try { return JSON.parse(localStorage.getItem("enigma-v2")) || {}; } catch { return {}; } };
const initials = n => n.split(" ").map(w=>w[0]).join("").slice(0,2);

const CONNECTIONS = {
  mansion: { pair:["letter","key"], title:"The hidden route", text:"The torn letter mentions the east passage, and the brass key opens the servants' stairwell. Together, they establish a concealed route out of the study." },
  "midnight-express": { pair:["ticket","thread"], title:"The conductor's access", text:"The second punch came from an onboard ticket tool, while the blue thread matches the conductor's uniform. Both clues place the conductor at the compartment." },
  "cyber-heist": { pair:["cooling","camera"], title:"The maintenance terminal", text:"The cooling pause required the maintenance panel, and the camera loop was injected from the same terminal. The two events point to someone with engineering access." },
  "museum-cipher": { pair:["glove","ledger"], title:"The restoration trail", text:"The pigment-stained glove belongs to conservation work, and the archive drawer was signed out with a restorer's access code. The evidence converges on the restoration team." }
};

export default function App(){
  const [page,setPage]=useState("home");
  const [caseId,setCaseId]=useState("mansion");
  const [progress,setProgress]=useState(loadProgress);
  const [activeClue,setActiveClue]=useState(null);
  const [selected,setSelected]=useState("");
  const [verdictMessage,setVerdictMessage]=useState("");
  const [menu,setMenu]=useState(false);
  const current=CASES.find(c=>c.id===caseId)||CASES[0];
  const saved=progress[caseId]||{collected:[],notes:"",solved:false,score:0};
  const collected=useMemo(()=>current.clues.filter(c=>saved.collected.includes(c.id)),[current,saved.collected]);
  useEffect(()=>localStorage.setItem("enigma-v2",JSON.stringify(progress)),[progress]);
  const updateCase=(fn)=>setProgress(old=>({...old,[caseId]:fn(old[caseId]||{collected:[],notes:"",solved:false,score:0})}));
  const go=(p)=>{setPage(p);setMenu(false);setActiveClue(null);setVerdictMessage("");};
  const openCase=id=>{setCaseId(id);setSelected("");setActiveClue(null);setPage("briefing");};
  const collect=id=>updateCase(p=>({...p,collected:p.collected.includes(id)?p.collected:[...p.collected,id]}));
  const submit=()=>{if(!selected){setVerdictMessage("Select a suspect before submitting your conclusion.");return;}if(selected===current.solution){const score=Math.max(50,100-(current.clues.length-saved.collected.length)*8);updateCase(p=>({...p,solved:true,score}));setVerdictMessage("Correct deduction. The evidence supports your conclusion.");}else setVerdictMessage("That conclusion does not fit all the evidence. Review your clues and try again.");};
  const reset=()=>{updateCase(()=>({collected:[],notes:"",solved:false,score:0}));setSelected("");setPage("briefing");};

  const nav=[["home","Home",Home],["cases","Case files",Fingerprint],["board","Evidence board",GitBranch],["notebook","Notebook",BookOpen]];
  return <div className="app">
    <aside className={`sidebar ${menu?"show":""}`}>
      <button className="logo" onClick={()=>go("home")}><span className="logo-icon"><Fingerprint/></span><span><b>ENIGMA</b><small>THE INVESTIGATION DESK</small></span></button>
      <div className="side-label">WORKSPACE</div>
      {nav.map(([id,label,Icon])=><button key={id} onClick={()=>go(id)} className={`nav ${page===id?"active":""}`}><Icon size={17}/>{label}{id==="notebook"&&collected.length>0&&<i>{collected.length}</i>}</button>)}
      <div className="side-current"><div className="side-label">CURRENT CASE</div><div className="mini-art"><LockKeyhole/></div><b>{current.title}</b><small>{collected.length} / {current.clues.length} clues collected</small><div className="progress"><i style={{width:`${collected.length/current.clues.length*100}%`}}/></div><button className="side-link" onClick={()=>go("investigate")}>Continue investigation <ChevronRight size={13}/></button></div>
      <div className="side-footer"><span/> Investigation system online<small>ENIGMA · VERSION 3.0</small></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMenu(!menu)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>{({home:"Overview",cases:"Case files",briefing:"Case briefing",investigate:"Investigation room",board:"Evidence connection board",notebook:"Detective notebook",verdict:"Final verdict"})[page]}</b></div><div className="top-actions"><span className="online"><i/> SYSTEM ACTIVE</span><div className="user-badge">D</div></div></header>
      <AnimatePresence mode="wait"><motion.div className="content" key={page+caseId} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.22}}>
        {page==="home"&&<HomePage go={go} openCase={openCase} progress={progress}/>}
        {page==="cases"&&<CasesPage openCase={openCase} progress={progress}/>}
        {page==="briefing"&&<Briefing c={current} go={go} saved={saved}/>}
        {page==="investigate"&&<Investigation c={current} saved={saved} collected={collected} collect={collect} active={activeClue} setActive={setActiveClue} go={go}/> }
        {page==="board"&&<EvidenceBoard c={current} collected={collected} go={go}/> }
        {page==="notebook"&&<Notebook c={current} saved={saved} collected={collected} updateCase={updateCase} go={go}/>}
        {page==="verdict"&&<Verdict c={current} saved={saved} selected={selected} setSelected={setSelected} submit={submit} message={verdictMessage} go={go} reset={reset}/>}
      </motion.div></AnimatePresence>
    </main>
  </div>;
}

function Heading({eyebrow,title,desc,action}){return <div className="heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{desc&&<p>{desc}</p>}</div>{action}</div>;}
function HomePage({go,openCase,progress}){
 const solved=Object.values(progress).filter(p=>p.solved).length;
 return <><Heading eyebrow="YOUR PRIVATE INVESTIGATION WORKSPACE" title={<>Welcome back, Detective<span className="purple">.</span></>} desc="The details are waiting. The truth is yours to uncover." action={<span className="rank"><Shield size={14}/> JUNIOR INVESTIGATOR</span>}/>
  <section className="hero"><div className="hero-copy"><span className="hero-kicker"><Sparkles size={13}/> THE ENIGMA ARCHIVE</span><h2>Every mystery<br/>has a <em>missing piece.</em></h2><p>Step into the investigation. Examine the evidence, question the stories, and uncover what really happened.</p><button className="primary" onClick={()=>go("cases")}>Start your investigation <ArrowRight size={16}/></button><div className="hero-features"><span><Fingerprint/>Interactive cases</span><span><Trophy/>Immersive storytelling</span><span><Lightbulb/>Built for curious minds</span></div></div><div className="hero-visual"><div className="hero-moon"/><div className="cityline">♜</div><div className="detective-silhouette">♟</div><div className="tape">INVESTIGATION IN PROGRESS · DO NOT CROSS</div><div className="hero-case-stamp">ENIGMA<br/><b>CASE FILES</b></div></div></section>
  <div className="stats"><Stat label="AVAILABLE CASES" value={String(CASES.length).padStart(2,"0")} icon={Fingerprint}/><Stat label="CASES SOLVED" value={String(solved).padStart(2,"0")} icon={Trophy}/><Stat label="CLUES COLLECTED" value={String(Object.values(progress).reduce((n,p)=>n+(p.collected?.length||0),0)).padStart(2,"0")} icon={Search}/><Stat label="DETECTIVE RANK" value={solved?"II":"I"} icon={Shield}/></div>
  <div className="section-title"><div><div className="eyebrow">YOUR NEXT LEAD</div><h2>Featured investigation</h2></div><button className="subtle-link" onClick={()=>go("cases")}>View all cases <ArrowRight size={14}/></button></div>
  <div className="featured-case"><img src={CASES[0].image} alt="Old mansion"/><div><span className="tag">CASE 001 · {CASES[0].difficulty.toUpperCase()}</span><h3>{CASES[0].title}</h3><p>{CASES[0].short}</p><button className="primary small" onClick={()=>openCase("mansion")}>Open case file <ArrowRight size={15}/></button></div></div>
 </>;
}
function Stat({label,value,icon:Icon}){return <div className="stat"><div><span>{label}</span><Icon size={16}/></div><b>{value}</b></div>;}
function CasesPage({openCase,progress}){
 return <><Heading eyebrow="THE ENIGMA ARCHIVE" title="Choose your case." desc="Four investigations. Four different stories. One question: can you find the truth?"/><div className="case-grid">{CASES.map((c,i)=>{const done=progress[c.id]?.solved;return <article className="case-card" key={c.id}><div className="case-image"><img src={c.image} alt={c.title}/><span className={`difficulty ${c.difficulty.toLowerCase()}`}>{c.difficulty}</span><span className="case-number">CASE 00{i+1}</span></div><div className="case-body"><span className="category">{c.category.toUpperCase()}</span><h3>{c.title}</h3><p>{c.short}</p><div className="case-meta"><span><Clock3 size={13}/>{c.duration}</span><span><FileText size={13}/>{c.clues.length} clues</span></div><button className={`case-action ${done?"completed":""}`} onClick={()=>openCase(c.id)}>{done?<><Check size={14}/> Review solved case</>:<>Enter investigation <ArrowRight size={14}/></>}</button></div></article>})}</div><div className="archive-footer"><LockKeyhole size={16}/><span><b>The archive is expanding.</b> New cases and difficulty levels will arrive in future updates.</span></div></>;
}
function Briefing({c,go,saved}){
 return <><button className="back" onClick={()=>go("cases")}><ArrowLeft size={14}/> All case files</button><Heading eyebrow={`CASE FILE · ${c.category.toUpperCase()}`} title={c.title} desc="Read the briefing, then enter the investigation."/><div className="brief-layout"><section className="panel briefing"><div className="doc-line"><span>ENIGMA INTELLIGENCE · CONFIDENTIAL</span><span>REF. {c.id.toUpperCase()}</span></div><img className="brief-img" src={c.image} alt={c.title}/><span className="tag">{c.difficulty.toUpperCase()} INVESTIGATION</span><h2>Incident briefing</h2><p className="lead">{c.short}</p><p>{c.scene}</p><div className="brief-facts"><span><MapPin size={14}/>{c.location}</span><span><Clock3 size={14}/>{c.duration}</span><span><FileText size={14}/>{c.clues.length} evidence items</span></div><button className="primary" onClick={()=>go("investigate")}>Enter investigation room <ArrowRight size={15}/></button></section><aside className="panel objective"><div className="eyebrow">YOUR OBJECTIVE</div><h3>Separate fact from fiction.</h3><p>Examine every clue, compare the suspects' statements, and make a final deduction based on evidence.</p><div className="objective-list"><span><Check/> Examine {c.clues.length} clues</span><span><Check/> Review {c.suspects.length} suspects</span><span><Check/> Submit your verdict</span></div><div className="progress-label"><span>Previous progress</span><b>{saved.collected.length}/{c.clues.length}</b></div><div className="progress"><i style={{width:`${saved.collected.length/c.clues.length*100}%`}}/></div><p className="fiction-note"><Shield size={14}/> All cases and characters are fictional.</p></aside></div></>;
}
function Investigation({c,saved,collected,collect,active,setActive,go}){
 const clue=c.clues.find(x=>x.id===active);
 const [tab,setTab]=useState("clues");
 return <><Heading eyebrow={`CASE FILE · ${c.category.toUpperCase()}`} title="The investigation room" desc="Inspect the evidence. Small details can change everything." action={<span className="rank"><Clock3 size={14}/> NO TIME LIMIT</span>}/><div className="invest-layout"><section className="panel evidence"><div className="panel-head"><div><div className="eyebrow">EVIDENCE BOARD</div><h3>Evidence discovered</h3></div><span className="counter">{collected.length}/{c.clues.length}</span></div><div className="clue-grid">{c.clues.map((x,i)=><button key={x.id} onClick={()=>{setActive(x.id);setTab("clues");}} className={`clue ${saved.collected.includes(x.id)?"found":""} ${active===x.id?"selected":""}`}><small>CLUE 0{i+1}</small><strong>{x.icon}</strong><b>{x.title}</b><em>{saved.collected.includes(x.id)?"COLLECTED":"EXAMINE CLUE"}</em>{saved.collected.includes(x.id)&&<Check className="tick" size={13}/>}</button>)}</div>{clue?<div className="clue-detail"><div className="detail-heading"><div><div className="eyebrow">{clue.type} · CLUE DETAIL</div><h3>{clue.title}</h3></div><button className="icon-btn" onClick={()=>setActive(null)}><X size={16}/></button></div><p>{clue.description}</p>{saved.collected.includes(clue.id)&&<div className="insight"><Lightbulb size={15}/>{clue.detail}</div>}<button className="primary small" disabled={saved.collected.includes(clue.id)} onClick={()=>collect(clue.id)}>{saved.collected.includes(clue.id)?<><Check size={14}/> Added to notebook</>:"Collect this clue"}</button></div>:<div className="empty-clue"><Search size={21}/><span>Select a clue to inspect its details.</span></div>}</section><aside className="right-stack"><section className="panel"><div className="panel-head"><div><div className="eyebrow">PERSONS OF INTEREST</div><h3>Suspect profiles</h3></div><UserRound size={17}/></div>{c.suspects.map((s,i)=><div className="suspect" key={s.id}><div className="initials">{initials(s.name)}</div><div><b>{s.name}</b><small>{s.role}</small></div><span>0{i+1}</span></div>)}</section><section className="panel status-panel"><div className="eyebrow">CASE PROGRESS</div><h3>{collected.length===c.clues.length?"All clues collected":"Follow every lead."}</h3><div className="progress"><i style={{width:`${collected.length/c.clues.length*100}%`}}/></div><p>{collected.length} of {c.clues.length} clues added to your notebook.</p><button className="secondary full" onClick={()=>go("board")}>Connect evidence <GitBranch size={14}/></button><button className="secondary full" onClick={()=>go("notebook")}>Open detective notebook <BookOpen size={14}/></button><button className="primary full" onClick={()=>go("verdict")}>Make your deduction <ArrowRight size={14}/></button></section></aside></div></>;
}

function EvidenceBoard({c,collected,go}){
 const [selected,setSelected]=useState([]);
 const [result,setResult]=useState(false);
 const connection=CONNECTIONS[c.id];
 const toggle=id=>{setResult(false);setSelected(old=>old.includes(id)?old.filter(x=>x!==id):old.length<2?[...old,id]:[old[1],id]);};
 const matched=connection&&selected.length===2&&connection.pair.every(id=>selected.includes(id));
 return <>
  <Heading eyebrow={`CASE FILE · ${c.category.toUpperCase()}`} title="Evidence connection board" desc="Choose two collected clues and connect them. Look for a shared detail, access point or contradiction." action={<span className="rank"><GitBranch size={14}/> DETECTIVE ANALYSIS</span>}/>
  <section className="panel connection-intro"><div className="connection-icon"><Link2/></div><div><b>Build your theory</b><p>Select exactly two pieces of collected evidence. Then analyse the connection between them. You can change your selection at any time.</p></div><span className="counter">{selected.length}/2 SELECTED</span></section>
  <section className="panel connection-board"><div className="panel-head"><div><div className="eyebrow">AVAILABLE EVIDENCE</div><h3>{c.title}</h3></div><span className="counter">{collected.length} UNLOCKED</span></div>
   {collected.length===0?<div className="empty-clue"><LockKeyhole size={24}/><b>No evidence available yet.</b><span>Collect clues in the investigation room before connecting them.</span><button className="primary small" onClick={()=>go("investigate")}>Return to investigation <ArrowRight size={14}/></button></div>:<div className="connection-grid">{c.clues.map((clue,i)=>{const unlocked=collected.some(x=>x.id===clue.id);const active=selected.includes(clue.id);return <button key={clue.id} disabled={!unlocked} onClick={()=>toggle(clue.id)} className={`connection-node ${active?"chosen":""} ${!unlocked?"sealed":""}`}><small>CLUE 0{i+1}</small><strong>{unlocked?clue.icon:"?"}</strong><b>{unlocked?clue.title:"Evidence not collected"}</b><span>{active?"SELECTED":unlocked?"SELECT TO CONNECT":"LOCKED"}</span></button>;})}</div>}
   <div className="connection-action"><div className="connection-flow"><span className={selected[0]?"filled":""}>{selected[0]?c.clues.find(x=>x.id===selected[0])?.title:"First clue"}</span><Link2 size={18}/><span className={selected[1]?"filled":""}>{selected[1]?c.clues.find(x=>x.id===selected[1])?.title:"Second clue"}</span></div><button className="primary" disabled={selected.length!==2} onClick={()=>setResult(true)}>Analyse connection <GitBranch size={15}/></button></div>
   {result&&<div className={`connection-result ${matched?"matched":"unmatched"}`}><div className="eyebrow">{matched?"CONNECTION ESTABLISHED":"NO STRONG CONNECTION"}</div><h3>{matched?connection.title:"These clues don't form the key link yet."}</h3><p>{matched?connection.text:"Try comparing evidence that shares a location, tool, timeline or person's access. Revisit the clue details and make another connection."}</p><button className="secondary" onClick={()=>{setSelected([]);setResult(false);}}>Reset connection <RotateCcw size={14}/></button></div>}
  </section>
  <div className="board-footer"><button className="secondary" onClick={()=>go("investigate")}><ArrowLeft size={14}/> Back to investigation</button><button className="subtle-link" onClick={()=>go("notebook")}>Open detective notebook <BookOpen size={14}/></button></div>
 </>;
}

function Notebook({c,saved,collected,updateCase,go}){
 return <><Heading eyebrow="PERSONAL INVESTIGATION RECORD" title="Detective notebook" desc={`Your collected evidence and private notes for ${c.title}.`}/><div className="notebook-layout"><section className="panel"><div className="panel-head"><div><div className="eyebrow">EVIDENCE LOG</div><h3>Collected clues</h3></div><span className="counter">{collected.length}</span></div>{collected.length===0?<div className="empty-clue"><NotebookPen size={25}/><b>No evidence collected yet.</b><span>Visit the investigation room to begin.</span><button className="secondary" onClick={()=>go("investigate")}>Find evidence <ArrowRight size={14}/></button></div>:collected.map((x,i)=><div className="note-entry" key={x.id}><span>{x.icon}</span><div><small>ENTRY 0{i+1} · {x.type.toUpperCase()}</small><b>{x.title}</b><p>{x.description}</p></div><Check size={15}/></div>)}</section><section className="panel notes"><div className="eyebrow">PRIVATE NOTES</div><h3>Connect the dots.</h3><p>Record patterns, contradictions and questions as you investigate.</p><textarea value={saved.notes} onChange={e=>updateCase(p=>({...p,notes:e.target.value}))} placeholder="I noticed that..."/><small className="autosave"><i/> Automatically saved on this device</small><button className="primary full" onClick={()=>go("investigate")}>Return to investigation <ArrowRight size={14}/></button></section></div></>;
}
function Verdict({c,saved,selected,setSelected,submit,message,go,reset}){
 const solved=saved.solved;
 return <><Heading eyebrow="CASE CONCLUSION" title="The final verdict." desc="Review the facts. Choose the suspect whose story doesn't hold up."/><div className="verdict-layout"><section className="panel verdict-panel"><div className="verdict-title"><div className="verdict-icon"><Fingerprint/></div><div><div className="eyebrow">YOUR DEDUCTION</div><h3>Who is responsible?</h3><p>Choose one suspect based on the evidence you've collected.</p></div></div><div className="verdict-options">{c.suspects.map(s=><button key={s.id} disabled={solved} onClick={()=>setSelected(s.id)} className={`verdict-option ${selected===s.id?"picked":""} ${solved&&s.id===c.solution?"right":""}`}><div className="initials">{initials(s.name)}</div><div><b>{s.name}</b><small>{s.role}</small></div><span>{solved&&s.id===c.solution?<Check/>:selected===s.id?<Check/>:null}</span></button>)}</div>{!solved&&<><button className="primary full" onClick={submit}>Submit final verdict <ArrowRight size={15}/></button>{message&&<div className={`message ${selected===c.solution?"ok":"bad"}`}>{message}</div>}</>}{solved&&<div className="solution"><div className="solved-head"><Trophy size={20}/> CASE SOLVED <b>{saved.score} POINTS</b></div><h3>{c.suspects.find(s=>s.id===c.solution)?.name}</h3><p>{c.explanation}</p><button className="secondary" onClick={reset}><RotateCcw size={14}/> Replay this case</button></div>}</section><aside className="panel review"><div className="eyebrow">FINAL REVIEW</div><h3>Before you decide</h3><div className="review-row"><span>Evidence collected</span><b>{saved.collected.length}/{c.clues.length}</b></div><div className="review-row"><span>Private notes</span><b>{saved.notes.trim()?"Added":"None"}</b></div><div className="review-row"><span>Difficulty</span><b>{c.difficulty}</b></div><div className="hint"><Lightbulb size={17}/><div><b>Detective's reminder</b><p>Compare each suspect's statement with the physical and documentary evidence.</p></div></div><button className="subtle-link" onClick={()=>go("investigate")}><ArrowLeft size={14}/> Return to evidence</button></aside></div></>;
}