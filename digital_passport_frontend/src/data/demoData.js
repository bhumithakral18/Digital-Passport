export const demoStartups = [
  { _id: "s1", name: "TechFix Labs", domain: "Digital", category: "Laptop & software support", expertise: 92, rating: 4.8, response: 88, verified: true, description: "Laptop diagnostics, software troubleshooting and data recovery guidance." },
  { _id: "s2", name: "CircuitCare", domain: "Electrical", category: "Electrical equipment", expertise: 86, rating: 4.6, response: 90, verified: true, description: "Qualified electrical equipment inspection and maintenance." },
  { _id: "s3", name: "MechNova", domain: "Mechanical", category: "Machine maintenance", expertise: 89, rating: 4.7, response: 82, verified: false, description: "Mechanical equipment servicing and maintenance support." }
];

export const demoRequests = [
  { _id: "r1", title: "Laptop overheating", domain: "Digital", startup: "TechFix Labs", status: "Pending", date: "Today" },
  { _id: "r2", title: "Software installation issue", domain: "Digital", startup: "TechFix Labs", status: "In Progress", date: "Yesterday" },
  { _id: "r3", title: "Equipment inspection", domain: "Mechanical", startup: "MechNova", status: "Completed", date: "18 Nov 2026" }
];

export const demoUsers = [
  { _id: "u1", name: "TechFix Labs", type: "Startup", status: "Pending verification" },
  { _id: "u2", name: "CircuitCare", type: "Startup", status: "Verified" },
  { _id: "u3", name: "City Innovation Cell", type: "Organization", status: "Verified" }
];
