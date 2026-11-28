import { ExternalLink, FileText, ShieldCheck } from "lucide-react";

const formUrl = import.meta.env.VITE_GOOGLE_FORM_EMBED_URL || "";
const publicFormUrl = import.meta.env.VITE_GOOGLE_FORM_URL || formUrl;

export default function GoogleFormEmbed({ compact = false }) {
  if (!formUrl) {
    return <div className={`google-form-card ${compact ? "compact" : ""}`}>
      <div className="form-card-icon"><FileText size={22}/></div>
      <div className="form-card-copy">
        <span className="eyebrow">PARTNER WITH DIGITAL PASSPORT</span>
        <h3>Bring your startup onto the network</h3>
        <p>Use the partner registration form to share your organisation details, technical domain and service capabilities. The form link can be connected by adding your Google Forms embed URL to the project environment settings.</p>
        <div className="form-setup-hint"><ShieldCheck size={15}/> Form integration is ready to configure — no private Google credentials are stored in this frontend.</div>
      </div>
      {publicFormUrl ? <a className="btn btn-primary" href={publicFormUrl} target="_blank" rel="noreferrer">Open registration form <ExternalLink size={15}/></a> : <span className="setup-badge">Awaiting form URL</span>}
    </div>;
  }
  return <div className={`google-form-card embedded ${compact ? "compact" : ""}`}>
    <div className="form-card-copy"><span className="eyebrow">PARTNER REGISTRATION</span><h3>Tell us about your startup</h3><p>Share your details through the secure Google Form. Our team can review your submission for onboarding.</p></div>
    <iframe title="Digital Passport partner registration form" src={formUrl} loading="lazy" frameBorder="0" marginHeight="0" marginWidth="0">Loading…</iframe>
    {publicFormUrl && <a className="form-external-link" href={publicFormUrl} target="_blank" rel="noreferrer">Open form in a new tab <ExternalLink size={14}/></a>}
  </div>;
}
