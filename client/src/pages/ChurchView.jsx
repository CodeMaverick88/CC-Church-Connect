import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bell, BookOpen, CalendarDays, Check, ChevronRight, Church, Clock3, Heart, HandHeart, Home, Menu, MessageCircle, Play, Radio, Send, ShieldCheck, Sparkles, Users, Video, X } from "lucide-react";
import "./ChurchView.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const nav = [
  ["home","Overview",Home],["events","Events",CalendarDays],["sermons","Sermons",BookOpen],
  ["live","Live stream",Radio],["giving","Giving",HandHeart],["community","Community",Users],
  ["assistant","AI assistant",Sparkles],["creator","Content studio",MessageCircle]
];
const events = [
  ["Sunday Celebration Service","Sunday, 28 December","9:00 AM","Worship"],
  ["Midweek Prayer Gathering","Wednesday, 31 December","6:00 PM","Prayer"],
  ["New Year Thanksgiving","Thursday, 1 January","10:00 AM","Special service"]
];
const sermons = [["Faith That Moves Forward","Senior Pastor","38 min"],["A Heart That Serves","Guest Minister","42 min"],["Hope in Every Season","Senior Pastor","31 min"]];
const initials = (name="Church") => name.split(/\\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase();

export default function ChurchView() {
  const { churchId, section="home" } = useParams();
  const navigate = useNavigate();
  const [church,setChurch] = useState(null), [loading,setLoading] = useState(true), [error,setError] = useState("");
  const [mobile,setMobile] = useState(false), [notice,setNotice] = useState("");
  const [amount,setAmount] = useState("500"), [phone,setPhone] = useState("");
  const [prayer,setPrayer] = useState(""), [prompt,setPrompt] = useState(""), [draft,setDraft] = useState("");
  const [chat,setChat] = useState(""), [chatReply,setChatReply] = useState("");
  const [rsvps,setRsvps] = useState([]);

  useEffect(()=>{ let alive=true; (async()=>{
    try {
      const res=await fetch(API+"/churches/"+encodeURIComponent(churchId),{credentials:"include"});
      if(!res.ok) throw new Error(res.status===404?"Church not found.":"Could not load church details.");
      const data=await res.json(); if(alive) setChurch(data.church||data);
    } catch(e) { if(alive) setError(e.message); }
    finally { if(alive) setLoading(false); }
  })(); return ()=>{alive=false}; },[churchId]);
  useEffect(()=>{setMobile(false);setNotice("")},[section]);
  const name=church?.name||"Your Church", place=[church?.town,church?.county].filter(Boolean).join(", ")||church?.address||"Your community";
  const cover=church?.coverImage||church?.logo||"/church interior 4.jpg";
  const go=(id)=>navigate(id==="home"?"/church/"+churchId:"/church/"+churchId+"/"+id);
  const flash=(msg)=>{setNotice(msg);window.setTimeout(()=>setNotice(""),4500)};
  const token=localStorage.getItem("cc-auth-token");
  const auth=token?{Authorization:"Bearer "+token}:{};

  async function submitPrayer(e) {
    e.preventDefault();
    try { const r=await fetch(API+"/churches/"+churchId+"/prayer-requests",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json",...auth},body:JSON.stringify({message:prayer})}); if(!r.ok) throw new Error(); flash("Prayer request sent.");setPrayer(""); }
    catch { flash("Prayer requests need the church API endpoint to be configured."); }
  }
  async function generate(e) {
    e.preventDefault();setDraft("Preparing your draft…");
    try { const r=await fetch(API+"/churches/"+churchId+"/ai/generate",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json",...auth},body:JSON.stringify({prompt,type:"church-content"})});const d=await r.json();if(!r.ok)throw new Error(d.error||"AI service unavailable");setDraft(d.content||d.text||"Draft created."); }
    catch { setDraft("The AI generation endpoint is not connected yet. Your prompt is ready to send once the church AI service is configured."); }
  }

  if(loading) return <main className="cv-state"><span className="cv-spinner"/><p>Opening your church community…</p></main>;
  if(error&&!church) return <main className="cv-state"><Church size={40}/><h1>We couldn't open this church</h1><p>{error}</p><Link to="/find-a-church">Return to church directory <ArrowRight size={16}/></Link></main>;

  return <div className="cv-shell">
    <aside className={"cv-sidebar "+(mobile?"open":"")}>
      <div className="cv-brand"><span className="cv-brand-icon"><Church/></span><div>CC <b>Church Connect</b><small>CONNECT · GROW · SERVE</small></div><button className="cv-mobile-close" onClick={()=>setMobile(false)}><X/></button></div>
      <div className="cv-church-card"><span className="cv-avatar">{initials(name)}</span><div><b>{name}</b><small>{place}</small></div><ChevronRight size={16}/></div>
      <p className="cv-nav-label">CHURCH SPACE</p>
      <nav>{nav.map(([id,label,Icon])=><NavLink key={id} end={id==="home"} to={id==="home"?"/church/"+churchId:"/church/"+churchId+"/"+id} className={({isActive})=>"cv-nav-link "+(isActive?"active":"")}><Icon size={18}/>{label}{id==="live"&&<i className="cv-dot"/>}</NavLink>)}</nav>
      <div className="cv-side-bottom"><div className="cv-help"><Sparkles/><b>Need a hand?</b><p>Your church community is just a message away.</p><button onClick={()=>go("assistant")}>Ask the assistant <ArrowRight size={14}/></button></div><Link to="/" className="cv-back"><ArrowLeft size={15}/> Back to CC Church Connect</Link></div>
    </aside>
    <main className="cv-main">
      <header className="cv-topbar"><button className="cv-menu" onClick={()=>setMobile(true)}><Menu/></button><div className="cv-crumb">Churches <ChevronRight size={14}/> <b>{name}</b></div><div className="cv-top-right"><span className="cv-online"><i/> Community online</span><button className="cv-bell" onClick={()=>flash("You're all caught up on notifications.")}><Bell/></button><span className="cv-user">{initials("Member")}</span></div></header>
      {notice&&<div className="cv-toast"><Check size={16}/>{notice}<button onClick={()=>setNotice("")}><X size={14}/></button></div>}
      {section==="home"&&<div className="cv-content cv-enter">
        <section className="cv-hero" style={{backgroundImage:"linear-gradient(90deg,rgba(5,19,37,.94),rgba(5,19,37,.35)),url('"+cover+"')"}}><div><span className="cv-tag"><Sparkles size={13}/> YOUR CHURCH COMMUNITY</span><h1>Welcome to<br/><em>{name}</em></h1><p>A place to belong, grow in faith, and walk together.</p><div className="cv-hero-actions"><button className="cv-primary" onClick={()=>go("events")}>Explore what's happening <ArrowRight size={16}/></button><button className="cv-glass" onClick={()=>go("live")}><Play size={15}/> Watch live</button></div></div><aside className="cv-verse"><small>THIS WEEK'S SCRIPTURE</small><p>“For where two or three gather in my name, there am I with them.”</p><b>MATTHEW 18:20</b></aside></section>
        <div className="cv-welcome"><div><span className="cv-eyebrow">A HOME FOR YOUR FAITH</span><h2>Growing together in Christ.</h2><p>{place} · {church?.serviceTime||"Join us for worship this week"}</p></div><Heart/></div>
        <div className="cv-stats"><article><Users/><small>COMMUNITY</small><b>One family</b><span>Connected in faith</span></article><article><CalendarDays/><small>NEXT GATHERING</small><b>Sunday service</b><span>{church?.serviceTime||"9:00 AM"}</span></article><article><Radio/><small>WORSHIP ONLINE</small><b>Live & on demand</b><span>Stay connected anywhere</span></article><article><HandHeart/><small>MAKE A DIFFERENCE</small><b>Give with purpose</b><span>Support the mission</span></article></div>
        <div className="cv-section-title"><div><span className="cv-eyebrow">DON'T MISS OUT</span><h2>Coming up in our church</h2></div><button className="cv-link" onClick={()=>go("events")}>View all events <ArrowRight size={15}/></button></div>
        <div className="cv-event-grid">{events.slice(0,2).map((ev,i)=><article className="cv-event-card" key={ev[0]}><div className="cv-date"><b>{i?"31":"28"}</b><small>DEC</small></div><div><span>{ev[3]}</span><h3>{ev[0]}</h3><p><Clock3 size={14}/>{ev[2]} · {ev[1]}</p></div><button onClick={()=>go("events")}><ArrowRight/></button></article>)}</div>
        <section className="cv-cta"><div><span className="cv-eyebrow">GENEROSITY CHANGES LIVES</span><h2>Be part of what God is doing.</h2><p>Your giving helps the church serve people and reach the community.</p></div><button className="cv-primary" onClick={()=>go("giving")}>Give today <Heart size={16}/></button></section>
      </div>}
      {section==="events"&&<div className="cv-content cv-enter"><Heading eyebrow="GATHER · CONNECT · GROW" title="Church events" desc="Find your next opportunity to worship, learn, serve and connect."/><div className="cv-list">{events.map((ev,i)=><article key={ev[0]}><div className="cv-date"><b>{i===2?"01":i===1?"31":"28"}</b><small>{i===2?"JAN":"DEC"}</small></div><div className="cv-list-info"><span>{ev[3]}</span><h3>{ev[0]}</h3><p><CalendarDays size={14}/>{ev[1]} <Clock3 size={14}/>{ev[2]}</p></div><button className={rsvps.includes(ev[0])?"cv-outline":"cv-primary"} onClick={()=>setRsvps(old=>old.includes(ev[0])?old.filter(x=>x!==ev[0]):[...old,ev[0]])}>{rsvps.includes(ev[0])?"Registered":"I'm attending"} <Check size={15}/></button></article>)}</div><p className="cv-note">Sample event listings — connect the events API to load published church events.</p></div>}
      {section==="sermons"&&<div className="cv-content cv-enter"><Heading eyebrow="WORD · WORSHIP · WISDOM" title="Sermons & teachings" desc="Revisit a message, take notes, and keep growing through God's word."/><div className="cv-feature-sermon"><div className="cv-sermon-art"><Play size={34}/><span>FEATURED MESSAGE</span></div><div><span className="cv-eyebrow">LATEST MESSAGE</span><h2>Faith That Moves Forward</h2><p>Be encouraged to trust God's direction in every season.</p><small>Senior Pastor · 38 min</small><button className="cv-primary" onClick={()=>flash("Connect your sermon/video hosting provider to play this message.")}><Play size={15}/> Play message</button></div></div><div className="cv-section-title"><h2>Recent teachings</h2></div><div className="cv-sermons">{sermons.map(s=><article key={s[0]}><div><Play/></div><h3>{s[0]}</h3><p>{s[1]} · {s[2]}</p></article>)}</div><p className="cv-note">Connect a sermon library or media provider to load published recordings.</p></div>}
      {section==="live"&&<div className="cv-content cv-enter"><Heading eyebrow="WORSHIP WITH US" title="Live stream" desc="Join the service wherever you are. When your church goes live, the broadcast will appear here."/><div className="cv-live-layout"><div className="cv-player"><div className="cv-player-screen"><span className="cv-offline">● OFFLINE</span><div className="cv-play"><Play size={30}/></div><p>Your church is not broadcasting right now.</p></div><h2>Church live service</h2><p>Live worship and teaching from your church</p></div><aside className="cv-upnext"><span className="cv-eyebrow">UP NEXT</span><h3>Upcoming broadcasts</h3><p><CalendarDays/> Sunday Celebration <small>Sunday · 9:00 AM</small></p><p><Radio/> Midweek Prayer <small>Wednesday · 6:00 PM</small></p><small>Configure a streaming provider such as YouTube Live to broadcast here.</small></aside></div></div>}
      {section==="giving"&&<div className="cv-content cv-enter"><Heading eyebrow="GENEROSITY · WORSHIP · IMPACT" title="Giving & offerings" desc="Give securely and support the work of the church."/><div className="cv-giving-layout"><section className="cv-giving-form"><span className="cv-giving-heart"><Heart/></span><h2>Give with a joyful heart.</h2><p>Every gift helps us serve our church family and wider community.</p><label>Choose an amount (KES)</label><div className="cv-amounts">{["100","250","500","1000","2000","5000"].map(v=><button className={amount===v?"selected":""} onClick={()=>setAmount(v)} key={v}>KES {Number(v).toLocaleString("en-KE")}</button>)}</div><label>Your amount</label><input className="cv-input" value={amount} onChange={e=>setAmount(e.target.value.replace(/[^0-9]/g,""))}/><label>M-Pesa phone number</label><input className="cv-input" placeholder="07XX XXX XXX" value={phone} onChange={e=>setPhone(e.target.value)}/><button className="cv-primary cv-wide" onClick={()=>flash("M-Pesa STK Push is not active yet. Configure Safaricom Daraja credentials and the payment endpoint first.")}>Continue with M-Pesa <ArrowRight size={16}/></button><small>No payment is initiated until the church payment gateway is configured.</small></section><aside className="cv-giving-info"><ShieldCheck size={30}/><h3>Give safely and securely</h3><p>Payments should be processed through the church's verified provider. Confirm paybill or till details with church leadership.</p><b>M-PESA <small>Safaricom</small></b></aside></div></div>}
      {section==="community"&&<div className="cv-content cv-enter"><Heading eyebrow="LIFE TOGETHER" title="Our community" desc="Faith grows stronger when we encourage, pray for and serve one another."/><div className="cv-community"><article><Users/><h3>Find your people</h3><p>Connect with a ministry, small group or serving team.</p><button className="cv-link" onClick={()=>flash("Group directory will be enabled when the community API is connected.")}>Explore groups <ArrowRight/></button></article><article><Heart/><h3>Prayer & care</h3><p>Share a prayer request with your church's pastoral care team.</p><form onSubmit={submitPrayer}><textarea value={prayer} onChange={e=>setPrayer(e.target.value)} placeholder="How can we pray with you?" required/><button className="cv-primary">Send prayer request <Send size={15}/></button></form></article><article><MessageCircle/><h3>Stay connected</h3><p>Keep up with announcements, testimonies and community updates.</p><button className="cv-link" onClick={()=>flash("Community updates will appear when the church posts API is connected.")}>View updates <ArrowRight/></button></article></div></div>}
      {section==="assistant"&&<div className="cv-content cv-enter"><Heading eyebrow="HERE TO HELP YOU GROW" title="Church assistant" desc="Ask questions about church life, faith resources and getting connected."/><div className="cv-assistant"><div className="cv-assistant-head"><Sparkles/><div><b>CC Church Assistant</b><small>AI support · Setup required</small></div></div><div className="cv-chat"><p>Hello! I'm your church assistant. I can help you find information and get connected. What would you like to know?</p>{chatReply&&<><p className="cv-user-msg">{chat}</p><p>{chatReply}</p></>}</div><form onSubmit={e=>{e.preventDefault();setChatReply("The AI assistant endpoint is not configured yet. Please contact your church administrator for current information.");flash("Connect an AI provider to enable live answers.")}}><input value={chat} onChange={e=>setChat(e.target.value)} placeholder="Ask your church assistant…" required/><button className="cv-primary"><Send/></button></form></div></div>}
      {section==="creator"&&<div className="cv-content cv-enter"><Heading eyebrow="CREATE · INSPIRE · SHARE" title="AI content studio" desc="Prepare church announcements, devotionals, event copy and social media content."/><div className="cv-creator"><form onSubmit={generate}><Sparkles/><h2>What would you like to create?</h2><p>Describe the message or content you need.</p><div className="cv-chips">{["Sunday announcement","Event invitation","Weekly devotional","Social media caption"].map(x=><button type="button" onClick={()=>setPrompt(x)} key={x}>{x}</button>)}</div><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Write a warm invitation for our New Year thanksgiving service…" required/><button className="cv-primary cv-wide">Generate content <Sparkles size={15}/></button></form><aside><span className="cv-eyebrow">YOUR DRAFT</span><h3>Content preview</h3><p>{draft||"Your generated content will appear here."}</p></aside></div><p className="cv-note">AI generation requires a configured provider and server endpoint.</p></div>}
      {!nav.some(x=>x[0]===section)&&<div className="cv-content"><Heading title="Page not found" desc="This church section does not exist."/><button className="cv-primary" onClick={()=>go("home")}>Return to overview</button></div>}
    </main>
  </div>;
}
function Heading({eyebrow,title,desc}){return <div className="cv-heading"><span className="cv-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div>}
