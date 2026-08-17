/* ------------------------------------------------------------------ */
/* SYNTHETIC DEMO DATA — modeled on real Nagpur sectors (IT, Defence & */
/* Aviation/MIHAN, Manufacturing, Logistics, EV, Textiles, Agro).      */
/* No real candidate or government data used.                          */
/* ------------------------------------------------------------------ */

const API_BASE = "https://your-backend.example.com/api";

const SECTOR_SKILLS = {
  "IT/AI": [
    "Python", "Machine Learning", "Deep Learning", "SQL", "React", 
    "Cloud (AWS/GCP)", "Data Analytics", "Cyber Security", "GenAI / LLMs", "DevOps"
  ],
  "Defence & Aviation": [
    "CAD", "Aerospace Design", "AutoCAD", "Avionics", "Drone Tech", 
    "Embedded Systems", "Electronics", "C++", "Composite Materials"
  ],
  "Manufacturing": [
    "CAD", "AutoCAD", "PLC / SCADA", "Lean Manufacturing", "Six Sigma", 
    "CNC Programming", "Quality Control", "Industrial IoT"
  ],
  "EV & Auto": [
    "Battery Management Systems", "Motor Controllers", "Embedded Systems", 
    "EV Powertrain", "C++", "MATLAB / Simulink", "Electronics"
  ],
  "Logistics": [
    "Supply Chain", "Operations", "Warehouse Automation", "Excel", 
    "PowerBI", "Fleet Management", "ERP / SAP", "Cold Chain"
  ],
  "Textiles": [
    "Textile Design", "Quality Control", "Fabric Testing", 
    "Garment Tech", "Sustainable Dyeing", "Production Planning"
  ],
  "Agro/Food": [
    "Food Tech", "Quality Control", "HACCP Standards", 
    "Cold Storage Ops", "Post-Harvest Tech", "Supply Chain", "Packaging"
  ]
};

const STUDENTS = [
  { id: "S01", name: "Ayush Rathi", branch: "B.Tech AI", skills: ["Python", "Machine Learning", "SQL", "React", "Data Analytics"], exp: 2, loc: "Nagpur", sector: "IT/AI", college: "VNIT Nagpur" },
  { id: "S02", name: "Priya Deshmukh", branch: "B.Tech CSE", skills: ["Python", "SQL", "Data Analytics", "Cloud (AWS/GCP)"], exp: 1, loc: "Nagpur", sector: "IT/AI", college: "RCOEM Nagpur" },
  { id: "S03", name: "Rohan Kale", branch: "B.Tech Mechanical", skills: ["CAD", "AutoCAD", "Lean Manufacturing", "CNC Programming"], exp: 2, loc: "Nagpur", sector: "Manufacturing", college: "GCOE Nagpur" },
  { id: "S04", name: "Sneha Wagh", branch: "B.Tech ECE", skills: ["Embedded Systems", "C++", "Electronics", "Avionics"], exp: 1, loc: "Nagpur", sector: "Defence & Aviation", college: "VNIT Nagpur" },
  { id: "S05", name: "Aditya Bhoyar", branch: "B.Tech CSE", skills: ["Python", "GenAI / LLMs", "SQL", "React"], exp: 1, loc: "Nagpur", sector: "IT/AI", college: "YCCE Nagpur" },
  { id: "S06", name: "Isha Tayde", branch: "B.Tech AI", skills: ["Python", "Machine Learning", "Data Analytics", "Deep Learning"], exp: 3, loc: "Nagpur", sector: "IT/AI", college: "IIIT Nagpur" },
  { id: "S07", name: "Kunal Meshram", branch: "Diploma Mechanical", skills: ["CAD", "AutoCAD", "Quality Control", "PLC / SCADA"], exp: 1, loc: "Nagpur", sector: "Manufacturing", college: "Govt Poly Nagpur" },
  { id: "S08", name: "Vaishnavi Ingle", branch: "B.Tech ECE", skills: ["Embedded Systems", "Electronics", "C++", "Battery Management Systems"], exp: 2, loc: "Nagpur", sector: "EV & Auto", college: "RCOEM Nagpur" },
  { id: "S09", name: "Om Bawankar", branch: "B.Tech CSE", skills: ["Python", "SQL", "Cloud (AWS/GCP)", "DevOps"], exp: 2, loc: "Nagpur", sector: "IT/AI", college: "GH Raisoni Nagpur" },
  { id: "S10", name: "Sakshi Pande", branch: "B.Com / MBA", skills: ["Excel", "Operations", "Supply Chain", "PowerBI"], exp: 1, loc: "Nagpur", sector: "Logistics", college: "GS College Nagpur" },
  { id: "S11", name: "Yash Ambulkar", branch: "B.Tech Mechanical", skills: ["CAD", "Aerospace Design", "AutoCAD", "Drone Tech"], exp: 2, loc: "Nagpur", sector: "Defence & Aviation", college: "VNIT Nagpur" },
  { id: "S12", name: "Neha Sahare", branch: "B.Tech AI", skills: ["Python", "Machine Learning", "React", "GenAI / LLMs"], exp: 1, loc: "Nagpur", sector: "IT/AI", college: "YCCE Nagpur" },
  { id: "S13", name: "Prathamesh Gawande", branch: "B.Tech CSE", skills: ["Python", "SQL", "Data Analytics", "Cyber Security"], exp: 1, loc: "Nagpur", sector: "IT/AI", college: "RCOEM Nagpur" },
  { id: "S14", name: "Anjali Thakre", branch: "B.Tech Textile", skills: ["Textile Design", "Quality Control", "Fabric Testing"], exp: 1, loc: "Nagpur", sector: "Textiles", college: "LIT Nagpur" },
  { id: "S15", name: "Harsh Zade", branch: "B.Tech Mechanical", skills: ["CAD", "PLC / SCADA", "Lean Manufacturing", "Industrial IoT"], exp: 2, loc: "Nagpur", sector: "Manufacturing", college: "VNIT Nagpur" },
  { id: "S16", name: "Riya Chaudhari", branch: "B.Tech CSE", skills: ["Python", "Cloud (AWS/GCP)", "SQL", "DevOps"], exp: 3, loc: "Nagpur", sector: "IT/AI", college: "IIIT Nagpur" },
  { id: "S17", name: "Sarthak Bhagat", branch: "B.Tech ECE", skills: ["Embedded Systems", "C++", "EV Powertrain"], exp: 0, loc: "Nagpur", sector: "EV & Auto", college: "GCOE Nagpur" },
  { id: "S18", name: "Pooja Rahangdale", branch: "B.Sc Food Tech", skills: ["Food Tech", "Quality Control", "HACCP Standards"], exp: 1, loc: "Nagpur", sector: "Agro/Food", college: "LIT Nagpur" },
  { id: "S19", name: "Mihir Kotangale", branch: "B.Tech AI", skills: ["Python", "Machine Learning", "SQL", "Cloud (AWS/GCP)"], exp: 2, loc: "Nagpur", sector: "IT/AI", college: "VNIT Nagpur" },
  { id: "S20", name: "Tanvi Gedam", branch: "B.Tech CSE", skills: ["Python", "React", "Data Analytics", "SQL"], exp: 1, loc: "Nagpur", sector: "IT/AI", college: "RCOEM Nagpur" },
  { id: "S21", name: "Aryan Fulzele", branch: "B.Tech Mechanical", skills: ["AutoCAD", "Aerospace Design", "Composite Materials"], exp: 1, loc: "Nagpur", sector: "Defence & Aviation", college: "VNIT Nagpur" },
  { id: "S22", name: "Ketki Marbate", branch: "B.Com / Supply Chain", skills: ["Supply Chain", "Operations", "Excel", "ERP / SAP"], exp: 2, loc: "Nagpur", sector: "Logistics", college: "Nagpur University" },
  { id: "S23", name: "Devendra Bopche", branch: "B.Tech ECE", skills: ["Electronics", "Embedded Systems", "C++", "Motor Controllers"], exp: 1, loc: "Nagpur", sector: "EV & Auto", college: "YCCE Nagpur" },
  { id: "S24", name: "Shruti Chute", branch: "B.Tech AI", skills: ["Python", "Machine Learning", "GenAI / LLMs"], exp: 0, loc: "Nagpur", sector: "IT/AI", college: "IIIT Nagpur" },
  { id: "S25", name: "Nikhil Sarode", branch: "B.Tech CSE", skills: ["Python", "SQL", "React", "DevOps"], exp: 1, loc: "Nagpur", sector: "IT/AI", college: "GH Raisoni Nagpur" },
  { id: "S26", name: "Vedika Lanjewar", branch: "B.Tech Textile", skills: ["Textile Design", "Operations", "Sustainable Dyeing"], exp: 1, loc: "Nagpur", sector: "Textiles", college: "LIT Nagpur" },
  { id: "S27", name: "Rutuja Bhagwat", branch: "Diploma Mechanical", skills: ["CAD", "Quality Control", "PLC / SCADA"], exp: 1, loc: "Nagpur", sector: "Manufacturing", college: "Govt Poly Nagpur" },
  { id: "S28", name: "Aniket Selokar", branch: "B.Tech CSE", skills: ["Python", "SQL", "Machine Learning", "Cyber Security"], exp: 2, loc: "Nagpur", sector: "IT/AI", college: "VNIT Nagpur" },
  { id: "S29", name: "Diksha Kohale", branch: "B.Sc Food Tech", skills: ["Food Tech", "Supply Chain", "Post-Harvest Tech"], exp: 1, loc: "Nagpur", sector: "Agro/Food", college: "LIT Nagpur" },
  { id: "S30", name: "Piyush Turkar", branch: "B.Tech ECE", skills: ["Embedded Systems", "C++", "Electronics", "Drone Tech"], exp: 2, loc: "Nagpur", sector: "Defence & Aviation", college: "RCOEM Nagpur" },
  { id: "S31", name: "Manasi Ramteke", branch: "B.Tech CSE", skills: ["Python", "Data Analytics", "SQL", "PowerBI"], exp: 1, loc: "Nagpur", sector: "IT/AI", college: "YCCE Nagpur" },
  { id: "S32", name: "Sahil Choudhary", branch: "B.Tech Mechanical", skills: ["CAD", "AutoCAD", "Six Sigma"], exp: 0, loc: "Nagpur", sector: "Manufacturing", college: "GCOE Nagpur" },
];

const OPPORTUNITIES = [
  { id: "O01", org: "Infotech Nagpur (MIHAN)", role: "Data & AI Analyst Intern", skills: ["Python", "SQL", "Data Analytics", "Machine Learning"], sector: "IT/AI", seats: 2, loc: "Nagpur", stipend: "₹18,000/mo" },
  { id: "O02", org: "MihanTech Cloud Labs", role: "Cloud & DevOps Intern", skills: ["Python", "Cloud (AWS/GCP)", "SQL", "DevOps"], sector: "IT/AI", seats: 2, loc: "Nagpur", stipend: "₹20,000/mo" },
  { id: "O03", org: "VNIT Robotics & AI Center", role: "GenAI & ML Research Intern", skills: ["Python", "Machine Learning", "GenAI / LLMs"], sector: "IT/AI", seats: 2, loc: "Nagpur", stipend: "₹22,000/mo" },
  { id: "O04", org: "Boeing MRO MIHAN Nagpur", role: "Aerospace Design & Quality Intern", skills: ["CAD", "Aerospace Design", "AutoCAD", "Composite Materials"], sector: "Defence & Aviation", seats: 2, loc: "Nagpur", stipend: "₹25,000/mo" },
  { id: "O05", org: "Reliance Defence Systems", role: "Avionics & Embedded Intern", skills: ["Embedded Systems", "C++", "Electronics", "Avionics"], sector: "Defence & Aviation", seats: 2, loc: "Nagpur", stipend: "₹24,000/mo" },
  { id: "O06", org: "Ace Heavy Engineering", role: "Industry 4.0 & PLC Intern", skills: ["CAD", "Lean Manufacturing", "PLC / SCADA", "Industrial IoT"], sector: "Manufacturing", seats: 2, loc: "Nagpur", stipend: "₹16,000/mo" },
  { id: "O07", org: "Nagpur Precision Auto Components", role: "Quality Assurance & Six Sigma Intern", skills: ["AutoCAD", "Quality Control", "Six Sigma"], sector: "Manufacturing", seats: 2, loc: "Nagpur", stipend: "₹15,000/mo" },
  { id: "O08", org: "MIHAN Multi-Modal Cargo Hub", role: "Smart Logistics & Supply Chain Intern", skills: ["Supply Chain", "Operations", "Excel", "PowerBI"], sector: "Logistics", seats: 2, loc: "Nagpur", stipend: "₹16,500/mo" },
  { id: "O09", org: "Nagpur EV Mobility Works", role: "EV Battery & Powertrain Intern", skills: ["Battery Management Systems", "Motor Controllers", "Embedded Systems", "C++"], sector: "EV & Auto", seats: 2, loc: "Nagpur", stipend: "₹21,000/mo" },
  { id: "O10", org: "Vidarbha Advanced Textile Mills", role: "Sustainable Textile Tech Intern", skills: ["Textile Design", "Quality Control", "Sustainable Dyeing"], sector: "Textiles", seats: 1, loc: "Nagpur", stipend: "₹14,000/mo" },
  { id: "O11", org: "Nagpur Agro-Food Processing Cluster", role: "Food Safety & QA Intern", skills: ["Food Tech", "Quality Control", "HACCP Standards"], sector: "Agro/Food", seats: 2, loc: "Nagpur", stipend: "₹15,000/mo" },
  { id: "O12", org: "Maharashtra Digital Innovation Hub", role: "Fullstack & Cloud Intern", skills: ["React", "Python", "SQL", "Cloud (AWS/GCP)"], sector: "IT/AI", seats: 2, loc: "Nagpur", stipend: "₹19,000/mo" },
  { id: "O13", org: "Central India Cold Chain Logistics", role: "Warehouse & Fleet Ops Intern", skills: ["Operations", "Supply Chain", "ERP / SAP", "Cold Chain"], sector: "Logistics", seats: 1, loc: "Nagpur", stipend: "₹15,500/mo" },
  { id: "O14", org: "Nagpur Smart City Governance Cell", role: "Cyber Security & Data Intern", skills: ["Python", "SQL", "Cyber Security", "Data Analytics"], sector: "IT/AI", seats: 2, loc: "Nagpur", stipend: "₹20,000/mo" },
];

