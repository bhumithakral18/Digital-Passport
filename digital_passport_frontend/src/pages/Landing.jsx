import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Building2, CheckCircle2, ChevronRight,
  Cpu, Factory, FileText, Gauge, Lightbulb, MessageCircle, Search, ShieldCheck,
  Sparkles, Users, Wrench, Zap, ClipboardList, Star, Workflow, CircleHelp
} from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";
import GoogleFormEmbed from "../components/GoogleFormEmbed";

const domains = [
  { name: "Digital", icon: Cpu, tone: "sand", text: "Find support for software, computers, connected devices and digital systems. Explain the issue and discover teams with relevant technical skills.", examples: "Software & websites · IT support · Smart devices · Data systems", outcome: "Best for software issues, device connectivity, digital workflows and technology upgrades." },
  { name: "Mechanical", icon: Wrench, tone: "peach", text: "Connect with technical teams for machinery, components, fabrication and maintenance requirements across practical applications.", examples: "Machinery · Product design · Fabrication · Maintenance", outcome: "Best for equipment concerns, mechanical components, prototypes and maintenance support." },
  { name: "Electrical", icon: Zap, tone: "olive", text: "Discover providers for electrical equipment, testing, energy systems and technical assistance from capable service teams.", examples: "Electrical equipment · Testing · Energy · Maintenance", outcome: "Best for electrical systems, equipment checks and energy-related technical requirements." }
];
const steps = [
  ["01", "Describe the challenge", "Share what is not working, choose a technical domain and add the context a provider needs. Clear details help reduce unnecessary back-and-forth."],
  ["02", "Discover relevant startups", "Explore service providers by domain, expertise, profile information, verification status and community feedback before making a choice."],
  ["03", "Raise and track a request", "Send your requirement to a suitable startup, follow the request status and keep important updates connected to the same service journey."],
  ["04", "Close the loop with feedback", "Once the work is completed, share an honest review. Feedback helps future users compare experiences and helps the network improve." ]
];
const audiences = [
  { icon: Users, title: "Users & organisations", label: "FIND THE RIGHT SUPPORT", text: "Explain a technical need, browse relevant startup profiles, send a request and follow progress without losing the context of the issue.", points: ["Describe a requirement in simple language", "Compare services, ratings and verification", "Keep request updates in one place"] },
  { icon: Lightbulb, title: "Startups & service providers", label: "SHOW WHAT YOU CAN DO", text: "Create a clear capability profile so people can understand your services, technical focus, experience and areas of operation.", points: ["Present services and domain expertise", "Receive and manage service requests", "Build credibility through completed work"] },
  { icon: Building2, title: "Government & institutions", label: "DISCOVER EMERGING CAPABILITY", text: "Explore the startup ecosystem, review available profiles and identify teams that may be relevant to programmes or collaboration.", points: ["Explore startups across three domains", "Review profile and verification details", "Identify potential teams for engagement"] }
];
const faqs = [
  ["What is Digital Passport?", "Digital Passport is a connected technical-support and startup-discovery platform. It brings users, technical startups and institutions into one organised journey for discovery, service requests and feedback."],
  ["Does the platform provide the technical service itself?", "No. The platform helps users discover and connect with relevant service providers. The selected startup or provider is responsible for discussing scope, feasibility, timelines and delivery."],
  ["How should I choose a startup?", "Review the startup's domain, service description, profile details, verification status and available feedback. Share enough context in your request and confirm the scope directly with the provider."],
  ["Are the dashboard numbers live?", "The current project frontend includes demonstration data for presentation. Live records, authentication, AI analysis and request updates depend on the connected backend APIs."],
  ["How can a startup join?", "A startup can use the partner registration form in the onboarding section. The form link must be configured by the project team before submissions are collected."]
];

function SectionHeading({eyebrow,title,description}) {
  return <div className="section-intro"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>;
}

export default function Landing() {
  return <div className="landing-page">
    <header className="landing-nav">
      <Link to="/" className="brand landing-brand"><span className="brand-mark">DP</span><span>Digital<span className="brand-light">Passport</span></span></Link>
      <nav><a href="#how-it-works">How it works</a><a href="#domains">Technical domains</a><a href="#audiences">Who it serves</a><a href="#network">Join the network</a></nav>
      <div className="landing-actions"><ThemeToggle/><Link className="btn btn-dark" to="/login">Sign in <ArrowUpRight size={16}/></Link></div>
    </header>

    <main>
      <section className="landing-hero">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><Sparkles size={14}/> A CONNECTED TECHNICAL ECOSYSTEM</span>
          <h1>Good solutions begin with the <em>right connection.</em></h1>
          <p>Digital Passport brings users, emerging technical startups and institutions onto one organised platform. Discover relevant expertise, explain a technical need, coordinate service requests and learn from every completed interaction.</p>
          <div className="hero-actions"><div className="hero-action-item"><Link to="/login" className="btn btn-primary btn-large">Explore the platform <ArrowRight size={17}/></Link><small>Open the workspace and explore the role-based experience.</small></div><div className="hero-action-item"><a href="#how-it-works" className="btn btn-quiet">See how it works <ChevronRight size={16}/></a><small>Understand the journey before getting started.</small></div></div>
          <div className="hero-proof"><span><BadgeCheck size={16}/> Startup discovery</span><span><ShieldCheck size={16}/> Trust-led ecosystem</span><span><Gauge size={16}/> Request tracking</span></div>
        </div>
        <div className="hero-visual"><img src="/images/innovation-lab.png" alt="Young professionals collaborating in a modern innovation lab"/><div className="hero-image-caption"><span className="caption-icon"><Lightbulb size={18}/></span><div><b>Ideas meet expertise</b><small>Connecting people with practical technical capability</small></div></div><div className="floating-note"><span className="floating-dot"/> One network. Multiple possibilities.</div></div>
        <div className="hero-bottom-line"><span>BUILT AROUND REAL-WORLD TECHNICAL NEEDS</span><span>Digital <i/> Mechanical <i/> Electrical</span></div>
      </section>

      <section className="trust-strip" aria-label="Digital Passport at a glance">
        <article className="trust-feature trust-feature-one"><span className="trust-index">01</span><div><span className="trust-kicker">ONE SHARED ECOSYSTEM</span><h3>One connected space</h3><p>Users, startups and institutions can discover one another, exchange requirements and coordinate technical support through a common platform.</p></div><span className="trust-symbol"><Users size={23}/></span></article>
        <article className="trust-feature trust-feature-two"><span className="trust-index">02</span><div><span className="trust-kicker">CLEAR TECHNICAL CATEGORIES</span><h3>Three core domains</h3><p>Digital, Mechanical and Electrical expertise is organised into focused categories, making it easier to understand where a requirement belongs.</p></div><span className="trust-symbol"><Workflow size={23}/></span></article>
        <article className="trust-feature trust-feature-three"><span className="trust-index">03</span><div><span className="trust-kicker">VISIBLE SERVICE JOURNEY</span><h3>End-to-end visibility</h3><p>Keep the requirement, provider response, request progress and final feedback connected instead of scattered across separate conversations.</p></div><span className="trust-symbol"><Gauge size={23}/></span></article>
      </section>

      <section className="section-block domains-section" id="domains">
        <SectionHeading eyebrow="EXPLORE THE ECOSYSTEM" title={<>Technical help, organised around <em>what you need.</em></>} description="Every challenge is different. Digital Passport starts with three clear domains so users can find relevant capabilities without getting lost in a scattered directory. Each category explains the type of requirement it is designed to organise."/>
        <div className="domain-grid">{domains.map(({name,icon:Icon,tone,text,examples,outcome})=><article className={`domain-card ${tone}`} key={name}><div className="domain-icon"><Icon size={23}/></div><span className="domain-kicker">TECHNICAL DOMAIN</span><h3>{name}</h3><p>{text}</p><div className="domain-examples"><b>Typical areas</b><small>{examples}</small></div><div className="domain-outcome"><CheckCircle2 size={15}/><span>{outcome}</span></div><Link to="/login" className="domain-link">Explore this domain <ArrowUpRight size={15}/></Link></article>)}</div>
      </section>

      <section className="section-block workflow-section" id="how-it-works">
        <div className="workflow-heading"><SectionHeading eyebrow="A SIMPLE, TRANSPARENT FLOW" title={<>From a problem to a <em>clear next step.</em></>} description="The platform keeps discovery and coordination connected in one guided journey. Each stage has a clear purpose, so users know what to do next and providers know what information they are responding to."/><div className="workflow-side-note"><ShieldCheck size={20}/><span><b>Clarity at every stage</b><br/>Profiles, visible progress and feedback help people make more informed decisions.</span></div></div>
        <div className="steps-grid">{steps.map(([n,title,text])=><article className="step-card" key={n}><span className="step-number">{n}</span><div className="step-line"/><h3>{title}</h3><p>{text}</p><span className="step-footnote">{n==="01"?"START WITH CONTEXT":n==="02"?"COMPARE BEFORE CHOOSING":n==="03"?"KEEP UPDATES VISIBLE":"HELP THE NETWORK LEARN"}</span></article>)}</div>
      </section>

      <section className="section-block audiences-section" id="audiences">
        <SectionHeading eyebrow="BUILT FOR A SHARED NETWORK" title={<>Different roles. One <em>connected purpose.</em></>} description="Digital Passport is designed around the people who make technical problem-solving possible. Each role has a distinct workspace and a clear contribution to the ecosystem."/>
        <div className="audience-grid">{audiences.map(({icon:Icon,title,label,text,points})=><article className="audience-card" key={title}><div className="audience-card-top"><span className="audience-icon"><Icon size={21}/></span><span className="domain-kicker">{label}</span></div><h3>{title}</h3><p>{text}</p><ul>{points.map(point=><li key={point}><CheckCircle2 size={15}/>{point}</li>)}</ul><Link to="/login" className="audience-link">Explore this workspace <ArrowUpRight size={15}/></Link></article>)}</div>
      </section>

      <section className="feature-band"><div className="feature-photo"/><div className="feature-content"><span className="eyebrow">MORE THAN A DIRECTORY</span><h2>A shared space for <em>better collaboration.</em></h2><p>Digital Passport is designed to make technical discovery more structured. Users can describe a need, startups can present their capabilities, and institutions can explore emerging teams and invite them into relevant opportunities. The aim is to make the first connection clearer and the follow-up easier to manage.</p><ul><li><CheckCircle2 size={17}/> Profiles that explain services and expertise</li><li><CheckCircle2 size={17}/> Request status from Pending to Completed</li><li><CheckCircle2 size={17}/> Feedback linked to completed interactions</li><li><CheckCircle2 size={17}/> Role-based workspaces for different participants</li><li><CheckCircle2 size={17}/> Structured review and administration workflows</li></ul><div className="feature-action"><Link to="/login" className="btn btn-dark">Enter the workspace <ArrowRight size={16}/></Link><small>Use the demo sign-in to preview User, Startup, Government and Admin views.</small></div></div></section>

      <section className="section-block value-section"><div className="value-heading"><SectionHeading eyebrow="DESIGNED AROUND TRUST" title={<>Useful information makes <em>better decisions.</em></>} description="A directory is most helpful when profiles explain more than a name. Digital Passport brings key context together so users can understand what a provider offers before they make contact."/><div className="value-callout"><ShieldCheck size={22}/><div><b>Trust is built through transparency</b><p>Verification labels, service details and community feedback are intended to give users context — not to replace their own checks or direct discussions with a provider.</p></div></div></div><div className="value-grid"><article><Search/><h3>Discover with context</h3><p>Search by domain and service category. Read descriptions to understand a startup's focus before sending a request.</p></article><article><ClipboardList/><h3>Keep work organised</h3><p>Connect the initial issue, provider response and status updates to a single request journey.</p></article><article><MessageCircle/><h3>Communicate clearly</h3><p>Keep follow-up questions and service updates associated with the work being discussed.</p></article><article><Star/><h3>Learn from feedback</h3><p>Completed interactions can collect user feedback that helps others evaluate their options.</p></article></div></section>

      <section className="section-block network-section" id="network"><div className="network-copy"><span className="eyebrow">FOR STARTUPS & INSTITUTIONS</span><h2>Make your capability <em>easier to discover.</em></h2><p>Are you building solutions in Digital, Mechanical or Electrical domains? Join a network where users can understand what you offer and institutions can explore potential collaborators. A useful profile should clearly explain your services, strengths and the type of problems your team can take on.</p><div className="network-points"><span><Building2 size={17}/> Present your services</span><span><BadgeCheck size={17}/> Build a credible profile</span><span><FileText size={17}/> Share onboarding details</span></div><div className="network-action"><a href="#partner-form" className="btn btn-primary">Open partner registration <ArrowUpRight size={16}/></a><small>Registration opens the configured Google Form. The form owner manages submitted responses.</small></div></div><div id="partner-form"><GoogleFormEmbed/></div></section>

      <section className="section-block faq-section"><SectionHeading eyebrow="QUICK PROJECT GUIDE" title={<>A few things worth <em>knowing.</em></>} description="Short answers to common questions about the platform's purpose, workflow and current demonstration build."/><div className="faq-grid">{faqs.map(([q,a],i)=><article className="faq-card" key={q}><span>0{i+1}</span><div><h3>{q}</h3><p>{a}</p></div><CircleHelp size={18}/></article>)}</div></section>

      <section className="closing-cta"><div><span className="eyebrow">YOUR NEXT CONNECTION STARTS HERE</span><h2>Bring the right people and ideas together.</h2><p>Explore the Digital Passport workspace and see how a connected technical ecosystem can work — from discovery to service coordination and feedback.</p></div><div className="closing-action"><Link to="/login" className="btn btn-dark btn-large">Get started <ArrowRight size={17}/></Link><small>Preview the platform with a role-based demo workspace.</small></div></section>
    </main>
    <footer className="landing-footer"><Link to="/" className="brand"><span className="brand-mark">DP</span><span>Digital<span className="brand-light">Passport</span></span></Link><span>Connecting technical needs with emerging capabilities.</span><small>Cursed Coders · Voyager Coding Club · KCC ITM</small></footer>
  </div>;
}
