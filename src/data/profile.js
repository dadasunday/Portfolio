// Who I am, what I've done and how to reach me. Shown on the home page, in Data City,
// in the page description (vite.config.js) and on the résumé (scripts/resume.mjs).
//
// Rule: a figure is written once. Anything that also appears in a case study is read
// from that project's `facts` in projects.js, never typed again here.

import { list, num, spell } from "./format.js";
import { meridian, suite } from "./projects.js";

const s = suite.facts;
const m = meridian.facts;

export const person = {
  name: "Sunday Dada",
  title: "Power BI Developer", // the one headline title, used everywhere
  location: "Canada",
  workStatus: "Authorized to work in Canada",
  phone: "+1 (469) 838-5748", // résumé only; the site does not show it
  email: "sundaydadag@gmail.com",
  linkedin: "linkedin.com/in/sundaydada",
  github: "github.com/dadasunday",
  portfolio: "https://dadasunday.github.io/Portfolio/",
  photo: "profile-sunday-dada.webp",
  resumePdf: "Sunday Dada — Resume.pdf", // built by `npm run resume`
};

export const contactLinks = [
  { id: "email", label: "Email", detail: person.email, href: `mailto:${person.email}` },
  { id: "linkedin", label: "LinkedIn", detail: person.linkedin, href: `https://${person.linkedin}`, external: true },
  { id: "github", label: "GitHub", detail: person.github, href: `https://${person.github}`, external: true },
];

export const contactInvite = "Whether you have a role in mind or just want to talk data — I'd love to hear from you.";

export const industries = ["healthcare", "financial services", "government", "travel & hospitality", "education"];

// The headline stats, in the order the home page shows them. There is deliberately no
// years-of-experience figure: it was removed from the site and the résumé.
export const stats = {
  industries: { value: String(industries.length), label: "Industries Served" },
  users: { value: s.users, label: "Dashboard Users Served" },
};

export const certifications = [
  { kind: "certification", name: "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)", badge: "Microsoft Certified Associate.png", link: "https://learn.microsoft.com/api/credentials/share/en-us/SundayTemitopeDada-5410/DBCEEEE2BAB4B9CB?sharingId=CE161EE0DA777E04" },
  { kind: "certification", name: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)", badge: "Microsoft Certified Associate.png", link: "https://learn.microsoft.com/api/credentials/share/en-us/SundayTemitopeDada-5410/72F5023E441E56D6?sharingId=CE161EE0DA777E04" },
  { kind: "certification", name: "Microsoft Certified: Power Platform Functional Consultant Associate (PL-200)", badge: "Microsoft Certified Associate.png", link: "https://learn.microsoft.com/api/credentials/share/en-us/SundayTemitopeDada-5410/96DD8939B1C22699?sharingId=CE161EE0DA777E04" },
  { kind: "applied", name: "Microsoft Applied Skills: Implement a Data Warehouse in Microsoft Fabric", badge: "Microsoft Applied Skills-Implement a data warehouse in Microsoft Fabric.png", link: "https://learn.microsoft.com/api/credentials/share/en-us/SundayTemitopeDada-5410/8BE8E92CCBC78811?sharingId=CE161EE0DA777E04" },
];

function credentialCount(kind, noun) {
  const count = certifications.filter((cert) => cert.kind === kind).length;
  return `${count === 1 ? "a" : spell(count)} ${noun}${count === 1 ? "" : "s"}`;
}

export const education = {
  degree: "Bachelor of Technology",
  abbreviation: "BTech",
  short: "B.Tech",
  field: "Physics",
  school: "Federal University of Technology Akure",
  note: "My background in physics gives me the analytical rigor to approach every problem systematically.",
};

// ── Home page copy ──
export const heroIntro = `I build production BI environments across ${list(industries)}. From semantic modeling to AI automation — I own the full lifecycle.`;

export const aboutIntro = `I'm a ${person.title} based in Canada, building analytics solutions that people actually use.`;

export const aboutParagraphs = [
  `${aboutIntro} My career spans ETL development, data warehousing, and enterprise BI — from Fastwire Tech in Lagos to Colaberry where I now partner with C-suite leadership across multiple industries. My specialty is Power BI — from semantic modeling with star and snowflake schemas to advanced DAX and performance optimization that keeps dashboards snappy at scale. I've built environments serving ${s.users} users with sub-${s.fastLoad}-second response times on complex reports.`,
  `Beyond dashboards, I design enterprise Power Apps and AI-powered automations that replace manual processes with intelligent workflows. My experience spans various industries, including ${list(industries)} — industries where getting the data right isn't optional. I hold ${credentialCount("certification", "Microsoft certification")} and ${credentialCount("applied", "Microsoft Applied Skills credential")} across Fabric, Power BI, and Power Platform, and my background in ${education.field} (${education.short}, ${education.school}) gives me the analytical rigor to approach every problem systematically.`,
];

// The browser-tab title and the page description that search engines and link previews read.
export const siteTitle = `${person.name} — ${person.title}`;
export const siteDescription = `${person.name} — ${person.title} with hands-on experience building production dashboards, data pipelines, and AI-powered automation for enterprise teams.`;

// ── Skills ──
export const skillGroups = [
  { category: "BI & Data Modeling", skills: ["Power BI (Desktop & Service)", "DAX (Advanced)", "Power Query (M)", "Semantic Modeling (Star & Snowflake)", "SSRS", "SSAS Tabular", "Row-Level Security"] },
  { category: "Data Engineering", skills: ["SQL Server", "T-SQL", "SSIS", "ETL Pipeline Design", "Data Warehouse Architecture", "Microsoft Fabric"] },
  { category: "Applications & Automation", skills: ["Power Apps (Canvas & Model-Driven)", "Power Automate", "Dataverse", "AI Builder", "Copilot Studio"] },
  { category: "Integrations", skills: ["Microsoft 365", "Salesforce", "DocuSign", "Azure AD"] },
];

// The résumé lists more tools than the site's skill chips.
export const resumeSkills = [
  { label: "BI & Analytics", items: "Power BI, DAX (Advanced), Power Query (M), Semantic Modeling, KPI Frameworks, Row-Level Security (RLS), SSRS, SSAS (Tabular)" },
  { label: "Data Engineering", items: "SQL Server, T-SQL (Advanced), Data Warehouse Architecture, ETL Pipeline Design, SSIS, Microsoft Fabric, Lakehouse (Bronze/Silver/Gold), Dataflow Gen2, Direct Lake" },
  { label: "Applications & Automation", items: "Power Apps (Canvas & Model-Driven), Power Automate, Dataverse, AI Builder, Copilot Studio" },
  { label: "Integrations", items: "Microsoft 365, Salesforce, DocuSign, Azure AD, Tabular Editor, DAX Studio, VertiPaq Analyzer" },
];

// ── Experience ──
const governanceAccuracyGain = "25%";

// Oldest first. Every bullet appears on the résumé; `featured` bullets also appear in
// Data City's Career Center.
export const roles = [
  {
    title: "ETL Developer",
    company: "Fastwire Tech",
    period: "Jan 2018 – Jul 2019",
    location: "Lagos State, Nigeria (Hybrid)",
    bullets: [
      { featured: true, text: "Automated 15+ manual data integration processes using SSIS and SQL Server Agent, recovering 25+ hours per week for the data team and reducing human error by 50%" },
      { featured: true, text: "Built data validation and cleansing logic directly into ETL workflows, proactively catching quality issues at the source before they reached downstream reports" },
    ],
  },
  {
    title: "Business Intelligence Developer",
    short: "BI Developer",
    company: "Fastwire Tech",
    period: "Aug 2019 – Mar 2021",
    location: "Lagos State, Nigeria (Hybrid)",
    bullets: [
      { featured: true, text: "Designed SSRS reports and SSAS tabular models that became the primary reporting layer across departments, reducing report generation time by 35% and providing leadership with consistent, trusted metrics" },
      { featured: true, text: "Implemented SQL-based data quality controls including triggers and constraints that reduced data integrity issues by 40% enterprise-wide" },
    ],
  },
  {
    title: "Business Intelligence Analyst",
    short: "BI Analyst",
    company: "Colaberry",
    period: "Apr 2021 – Jan 2023",
    location: "Texas, United States (Remote)",
    bullets: [
      { featured: true, text: "Designed production dashboards for Finance and Sales stakeholders that reduced monthly reporting time by 40%, supporting data-driven decisions affecting $4M+ in annual revenue" },
      { featured: true, text: "Led SQL performance optimization across 35+ production queries, reducing database resource consumption by 30% and saving approximately $20K annually in infrastructure costs" },
      { text: "Built reusable SQL views, stored procedures, and automated data quality checks that compressed reporting turnaround from 3–5 days to same-day delivery" },
      { text: "Led a data cleansing initiative across Finance and Sales that improved reporting accuracy by 20%, restoring stakeholder trust and confidence in analytical outputs" },
    ],
  },
  {
    title: "Power BI Developer",
    company: "Colaberry",
    period: "Feb 2023 – Present",
    location: "Canada (Remote)",
    current: true,
    bullets: [
      { featured: true, text: `Partner with cross-functional stakeholders including Finance, Operations, and C-suite leadership to translate complex business questions into actionable analytics and scalable reporting solutions, serving ${s.users} users across the organization` },
      { text: "Own the full data analytics lifecycle — from requirements gathering and data discovery through data modeling, visualization, and stakeholder delivery — compressing executive reporting cycles from weeks to hours" },
      { featured: true, text: `Diagnosed and resolved a critical dashboard performance issue (${s.slowLoad}s → sub-${s.fastLoad}s load time) by identifying a DAX measure forcing full table scans on ${s.rows}M rows through the Formula Engine; applied VertiPaq analysis, iterator-to-aggregator refactoring, VAR caching, and cardinality reduction — restoring leadership adoption of an $${s.pipeline}M pipeline dashboard` },
      { text: `Established data quality and governance frameworks across ${s.units} business units — implementing validation processes, standardized metric definitions, and monitoring that improved reporting accuracy by ${governanceAccuracyGain}` },
      { text: "Designed executive and operational dashboards with drill-through capabilities and dynamic Row-Level Security tied to organizational hierarchy, driving measurable increases in self-service reporting adoption" },
      { text: "Designed and delivered enterprise Power Apps integrated with Dataverse, Microsoft 365, Salesforce, and DocuSign, including an animal shelter operations platform that now serves as the organization's primary operational system" },
      { text: "Introduced AI-enabled automation using AI Builder and Copilot Studio — implementing intelligent document processing that cut manual data entry by 55% and reduced support ticket volume by roughly a third" },
    ],
  },
];

// "Jan 2018 – Jul 2019" → "2018–2019"; "Feb 2023 – Present" → "2023–now".
export function roleYears(role) {
  const [start, end] = role.period.split(" – ");
  return `${start.slice(-4)}–${end === "Present" ? "now" : end.slice(-4)}`;
}

export const resumeSummary = `${person.title} with strong hands-on experience partnering with Finance, Operations, and executive stakeholders to translate complex business questions into scalable reporting, data models, and strategic insights. Owns the full analytics lifecycle — from requirements gathering and data integration to semantic modeling and executive dashboard delivery — serving ${s.users} users with sub-${s.fastLoad}-second query performance. Hands-on with Microsoft Fabric, including an end-to-end SQL Server migration project with a Direct Lake semantic model checked against ${num(m.checks)} figures. Implemented data quality and governance frameworks across ${s.units} business units that improved reporting accuracy by ${governanceAccuracyGain}, and got leadership using an $${s.pipeline}M pipeline dashboard again by cutting its load time by more than ${s.loadCut}. Microsoft Certified in Power BI, Fabric Analytics, and Power Platform.`;
