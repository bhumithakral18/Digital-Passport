import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Directory from "./pages/Directory";
import Requests from "./pages/Requests";
import GenericPage from "./pages/GenericPage";
import { useAuth } from "./context/AuthContext";

function HomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? "/dashboard" : "/"} replace />;
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Landing/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route element={<ProtectedRoute><Layout/></ProtectedRoute>}>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/startups" element={<Directory/>}/>
      <Route path="/requests" element={<Requests/>}/>
      <Route path="/messages" element={<GenericPage title="Messages" eyebrow="CONNECTED CONVERSATIONS" subtitle="Keep every conversation connected to the service request it belongs to." description="A clear communication trail helps users and service providers share updates, ask follow-up questions and close requests with confidence." bullets={["Discuss the issue with the assigned startup", "Keep important updates linked to a request", "Review the conversation history before marking work complete"]} note="Live chat requires a backend messaging endpoint or a real-time service such as Socket.IO. This screen is a polished frontend placeholder until that integration is configured."/>}/>
      <Route path="/profile" element={<GenericPage title="Build your startup profile" eyebrow="YOUR PUBLIC PRESENCE" subtitle="Show what your team does best and help the right people discover your services." description="A complete profile gives users and institutions a better understanding of your capabilities, service areas and experience." bullets={["Add your startup story, team and service locations", "Choose Digital, Mechanical or Electrical specialisations", "Share portfolio links and supporting documents", "Keep contact information and response expectations up to date"]} note="Profile data should be saved through your backend and verified by an administrator before a verified badge is displayed."/>}/>
      <Route path="/invitations" element={<GenericPage title="Institution invitations" eyebrow="COLLABORATION HUB" subtitle="Bring promising technical teams into meaningful programmes and opportunities." description="Institutions can use this space to invite startups to participate in pilots, workshops, procurement discovery or innovation programmes." bullets={["Review the inviting organisation and its message", "Accept or decline invitations", "Keep a record of upcoming collaboration opportunities"]} note="Connect GET /invitations and PATCH /invitations/:id to load and update live invitation records."/>}/>
      <Route path="/verification" element={<GenericPage title="Verification centre" eyebrow="TRUST & QUALITY" subtitle="A consistent review process helps keep the startup directory credible." description="Administrators can review submitted startup information and supporting documents before granting verified status." bullets={["Check organisation and founder details", "Review domain expertise and service information", "Approve, reject or request additional information", "Keep an auditable record of verification decisions"]} note="Verification must be enforced by the backend. Never treat a frontend badge or hidden button as proof of approval."/>}/>
      <Route path="/domains" element={<GenericPage title="Manage technical domains" eyebrow="PLATFORM CONFIGURATION" subtitle="Organise services around the three technical areas defined for Digital Passport." description="The first release groups service providers into Digital, Mechanical and Electrical domains. Each domain can contain more specific service categories." bullets={["Digital — software, devices, IT support and digital systems", "Mechanical — machines, components, maintenance and fabrication", "Electrical — electrical equipment, testing and qualified maintenance"]} note="Connect admin-only domain APIs before allowing changes to platform categories."/>}/>
      <Route path="/reviews" element={<GenericPage title="Review moderation" eyebrow="COMMUNITY QUALITY" subtitle="Useful feedback helps people make informed choices and helps startups improve." description="Reviews should be connected to completed service requests so that feedback reflects a real platform interaction." bullets={["Allow feedback only after a request is completed", "Flag abusive or irrelevant content for review", "Keep ratings and written feedback connected to the correct startup"]} note="The backend should validate request ownership and completion status before accepting a review."/>}/>
    </Route>
    <Route path="*" element={<HomeRedirect/>}/>
  </Routes>;
}
