import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LayoutDashboard, Building2, ClipboardList, ShieldCheck, LogOut, MessageSquare, Users, ChevronRight, Home } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Link } from "react-router-dom";

const links = {
  user: [["Overview", "/dashboard", LayoutDashboard],["Find startups", "/startups", Building2],["My requests", "/requests", ClipboardList],["Messages", "/messages", MessageSquare]],
  startup: [["Overview", "/dashboard", LayoutDashboard],["Request inbox", "/requests", ClipboardList],["Messages", "/messages", MessageSquare],["My profile", "/profile", Building2]],
  government: [["Overview", "/dashboard", LayoutDashboard],["Explore startups", "/startups", Building2],["Invitations", "/invitations", MessageSquare]],
  admin: [["Overview", "/dashboard", LayoutDashboard],["Verification", "/verification", ShieldCheck],["Manage domains", "/domains", Users],["Reviews", "/reviews", MessageSquare]]
};

export default function Layout() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const roleLinks = links[user?.role] || [];
  const roleLabel = { user: "User", startup: "Startup", government: "Government / Organisation", admin: "Administrator" }[user?.role];
  return <div className="app-shell"><aside className="sidebar"><Link to="/" className="brand"><span className="brand-mark">DP</span><span>Digital<span className="brand-light">Passport</span></span></Link><div className="sidebar-intro"><span className="sidebar-orbit"/><b>Connected expertise.</b><small>One ecosystem for technical discovery.</small></div><div className="side-caption">YOUR WORKSPACE</div><nav className="side-nav">{roleLinks.map(([label,path,Icon])=><NavLink key={path} to={path} className={({isActive})=>isActive?"nav-item active":"nav-item"}><Icon size={17}/>{label}<ChevronRight className="nav-chevron" size={14}/></NavLink>)}</nav><div className="sidebar-help"><span className="help-icon"><ShieldCheck size={17}/></span><b>Built around trust</b><small>Profiles, requests and feedback stay connected.</small></div><div className="sidebar-bottom"><div className="profile-mini"><div className="avatar">{user?.name?.[0]?.toUpperCase()||"D"}</div><div><b>{user?.name}</b><small>{roleLabel}</small></div></div><button className="logout-btn" onClick={()=>{logout();navigate("/");}}><LogOut size={16}/> Sign out</button></div></aside><main className="main-area"><header className="topbar"><div><span className="eyebrow">DIGITAL PASSPORT <span className="crumb-divider">/</span> WORKSPACE</span><h2>{roleLabel} workspace</h2></div><div className="top-actions"><ThemeToggle/><div className="top-user"><span className="status-dot"/> Demo workspace <div className="avatar">{user?.name?.[0]?.toUpperCase()||"D"}</div></div></div></header><section className="page-content"><Outlet/></section><footer className="workspace-footer"><span>Digital Passport · A connected technical ecosystem</span><Link to="/">Platform overview <Home size={13}/></Link></footer></main></div>;
}
