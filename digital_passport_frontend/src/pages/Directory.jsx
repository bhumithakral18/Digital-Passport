import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, ArrowUpRight, Building2, ShieldCheck, Sparkles } from "lucide-react";
import StartupCard from "../components/StartupCard";
import { demoStartups } from "../data/demoData";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Directory() {
  const [domain,setDomain]=useState("All"); const [search,setSearch]=useState(""); const [notice,setNotice]=useState(""); const [startups,setStartups]=useState(demoStartups);
  const {user}=useAuth();
  useEffect(()=>{let active=true;api.get("/startups").then(({data})=>{const list=Array.isArray(data)?data:(data.startups||data.data||[]);if(active&&list.length)setStartups(list);}).catch(()=>{});return()=>{active=false};},[]);
  const filtered=useMemo(()=>startups.filter(s=>(domain==="All"||s.domain===domain)&&(s.name.toLowerCase().includes(search.toLowerCase())||s.category.toLowerCase().includes(search.toLowerCase())||(s.description||"").toLowerCase().includes(search.toLowerCase()))),[domain,search,startups]);
  async function sendRequest(startup){if(!window.confirm(`Send a service request to ${startup.name}?`))return;try{await api.post("/requests",{startupId:startup._id,message:"Please contact me about my issue."});setNotice("Your request has been submitted.");}catch{setNotice("Demo mode: request form is ready. Connect POST /requests in your backend to save it.");}}
  return <div className="directory-page"><section className="page-hero-card directory-hero"><div><span className="eyebrow">DISCOVER THE NETWORK</span><h1>Find expertise that moves things forward.</h1><p>Explore technical startups by domain, service category and capabilities. Compare profiles before you raise a request.</p></div><div className="directory-hero-badge"><Building2 size={25}/><b>{startups.length.toString().padStart(2,"0")}</b><small>Sample profiles</small></div></section>
    <div className="directory-toolbar"><div className="search-field"><Search size={17}/><input placeholder="Search startups, services or expertise..." value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="filter-field"><SlidersHorizontal size={16}/><select value={domain} onChange={e=>setDomain(e.target.value)}><option>All</option><option>Digital</option><option>Mechanical</option><option>Electrical</option></select></div></div>
    <div className="directory-meta"><span><b>{filtered.length}</b> matching profiles <i/> Sample data for demonstration</span><span><ShieldCheck size={14}/> Verification status shown on each profile</span></div>
    {notice&&<div className="inline-notice">{notice}</div>}
    {filtered.length?<div className="cards-grid directory-grid">{filtered.map(s=><StartupCard key={s._id} startup={s} showRequest={user?.role==="user"} onRequest={sendRequest}/>)}</div>:<div className="empty-state"><h3>No matching startups yet</h3><p>Try a broader keyword or choose another technical domain.</p></div>}
    <section className="directory-join"><div><span className="eyebrow">ARE YOU A SERVICE PROVIDER?</span><h2>Put your expertise on the map.</h2><p>Introduce your startup and help users understand the technical services your team can provide.</p></div><Link to="/" className="btn btn-dark">Explore partner onboarding <ArrowUpRight size={15}/></Link></section>
  </div>;
}
