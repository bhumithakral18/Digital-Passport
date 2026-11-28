import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, BadgeCheck, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "../components/ThemeToggle";

export default function Login() {
  const [form, setForm] = useState({ email: "demo@digitalpassport.in", password: "demo123", role: "user" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault(); setError("");
    try { await login(form); navigate("/dashboard"); }
    catch (err) { setError(err.response?.data?.message || "Login failed. Check your details."); }
  }
  return <div className="login-page refined-login">
    <div className="login-story"><Link to="/" className="brand brand-white"><span className="brand-mark">DP</span><span>Digital<span className="brand-light">Passport</span></span></Link><div className="login-story-copy"><span className="story-chip"><Sparkles size={14}/> YOUR TECHNICAL NETWORK</span><h1>Find the people behind the <em>possibilities.</em></h1><p>One connected workspace for users seeking technical support, startups sharing their expertise and institutions exploring innovation.</p><div className="login-benefits"><span><ShieldCheck/> Trust-led startup discovery</span><span><BadgeCheck/> Clear service profiles</span><span><ArrowRight/> Requests you can follow</span></div></div><div className="login-story-bottom"><span>Digital · Mechanical · Electrical</span><small>Cursed Coders · KCC ITM</small></div></div>
    <div className="login-form-wrap"><div className="login-top-actions"><Link to="/" className="back-home"><ArrowLeft size={15}/> Back to overview</Link><ThemeToggle/></div><form className="login-form" onSubmit={submit}><span className="eyebrow">WELCOME TO DIGITAL PASSPORT</span><h2>Sign in to continue</h2><p className="muted">Choose a workspace to explore the platform experience.</p>
      <label>Email address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></label>
      <label>Password<input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required /></label>
      <label>Continue as<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option value="user">User</option><option value="startup">Startup</option><option value="government">Government / Organization</option><option value="admin">Admin</option></select></label>
      {error && <p className="error">{error}</p>}<button className="btn btn-primary btn-full">Open my workspace <ArrowRight size={17}/></button>
      <div className="login-demo-box"><ShieldCheck size={17}/><p><b>Demo access</b><br/>Until the backend authentication API is connected, any email and password can be used to preview the selected role.</p></div>
    </form></div>
  </div>;
}
