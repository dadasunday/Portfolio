// The case studies. Shown on the home page, the project pages, Data City and the résumé.
//
// Rule: a figure that appears more than once is defined once, in the project's `facts`,
// and every sentence that mentions it reads it from there. Change a figure here and the
// card, the case study, the city and the résumé all follow. (The résumé is regenerated
// with `npm run resume`; the build stops if it is out of date.)

import { cap, num, spell } from "./format.js";

// The public Power BI links need a Power BI Pro licence. On 2026-12-22 both returned
// "PowerBINotLicensedException" and showed visitors an error. Set this to true once they
// open again; until then the site shows recordings and screenshots instead.
export const dashboardsOnline = false;

// ── 1. Executive Analytics Suite ──
const s = {
  users: "300+",
  units: 4, // business units
  slowLoad: 10, // seconds, before tuning
  fastLoad: 2, // seconds, "sub-2"
  loadCut: "80%", // 10 s to under 2 s cuts the wait by more than 80%
  rows: 2, // million rows in the slow measure's table scan
  pipeline: 8, // $M pipeline managed from the dashboard
};

export const suite = {
  id: 1,
  title: "Executive Analytics Suite",
  facts: s,
  thumbnail: "Suite_Executive_Overview.svg",
  industry: "Cross-Industry",
  hook: `How I built a BI environment that ${s.users} users — including C-suite — actually trust.`,
  metrics: `Sub-${s.fastLoad}s queries · ${s.loadCut}+ less load time · $${s.pipeline}M pipeline`,
  disclaimer: "Built under NDA — wireframes shown in place of live dashboards to protect client data.",
  overview: `A mid-size enterprise client needed a unified BI environment that could serve everyone from analysts to C-suite — with trusted data, fast dashboards, and self-service capability. The existing setup was fragmented: teams ran their own reports, numbers didn't match across departments, and executives waited weeks for updates that were often contradictory. Leadership was making multi-million dollar decisions based on spreadsheets that nobody could verify. I was brought in to design and deliver the end-to-end solution — from data modeling to dashboard deployment — that would become the single source of truth for the entire organization.`,
  tools: ["Power BI (Desktop & Service)", "DAX (Advanced — CALCULATE, time intelligence, iterator functions)", "Power Query (M)", "Row-Level Security", "Star & Snowflake Schema Design"],
  dataContext: `Multiple source systems across ${s.units} business units. Mix of SQL Server databases, Excel files, and Salesforce exports. Required heavy transformation and standardization before modeling. Advanced techniques included composite models, incremental refresh, dynamic RLS based on organizational hierarchy, and drill-through pages for executive-to-detail navigation.`,
  challenges: [
    {
      title: `Fragmented data across ${s.units} business units`,
      problem: "Every team had their own spreadsheets and definitions. The same KPI could mean three different things depending on which department you asked.",
      solution: "I built a unified semantic model with a shared business logic layer, standardizing KPIs across all units so leadership could compare apples to apples.",
      learning: "Getting stakeholders to agree on definitions upfront saved weeks of rework downstream."
    },
    {
      title: `Dashboard took ${s.slowLoad} seconds to load — leadership stopped using it`,
      problem: `A critical dashboard was taking ${s.slowLoad} seconds to load. Leadership abandoned it entirely, and an $${s.pipeline}M pipeline started being managed on gut feeling instead of data. The root cause wasn't the data or the visuals — it was a single DAX measure doing a full table scan on ${s.rows} million rows every refresh, using FILTER() + EARLIER() which forced row-by-row evaluation on the slow, single-threaded Formula Engine instead of the fast, parallel Storage Engine.`,
      solution: `I used DAX Studio + Performance Analyzer to pinpoint the bottleneck, then ran VertiPaq Analyzer and found a Notes column with 500K unique values eating 200MB of memory — removed it. Replaced iterators with aggregators (SUMX loops to simple SUM where row context wasn't needed). Used VAR caching to eliminate a measure calculating the same value 4 times. Reduced cardinality by rounding a datetime column from 1.4M unique timestamps to 365 date-only values, improving compression by 80%. Finally, cleaned the model — removed bidirectional relationships, collapsed snowflake to star schema, and hid 30+ unused columns. Result: ${s.slowLoad} seconds down to sub-${s.fastLoad} seconds — over ${s.loadCut} less load time.`,
      learning: "Anyone can build a dashboard, but if it takes more than 3 seconds to load, nobody will use it. Performance isn't a nice-to-have — it's the difference between a dashboard that drives decisions and one that collects dust. The key insight: understand which DAX engine your measures run on. The moment you force everything into the Formula Engine, you've lost."
    },
    {
      title: "Self-service adoption was low",
      problem: "People didn't trust the old reports, so they built their own — creating a vicious cycle of inconsistency.",
      solution: "I created intuitive drill-through paths, added visual-level filters, and documented everything — reducing ad-hoc requests to IT significantly.",
      learning: "Trust isn't a feature you ship — it's earned through consistency, transparency, and making the right path the easy path."
    }
  ],
  walkthrough: [
    { step: "Requirements & Data Profiling", desc: `Interviewed stakeholders across all ${s.units} business units to understand what decisions they needed to make, then profiled every data source for quality, completeness, and join-ability.`, screenshot: "Illustrative discovery and requirements map", image: "Suite_Requirements_Map.svg" },
    { step: "Semantic Model Design", desc: "Designed a star schema with clearly defined fact and dimension tables. Built a shared date table, standardized naming conventions, and created a business logic layer in DAX.", screenshot: "Conceptual semantic model diagram", image: "Suite_Model_Map.svg" },
    { step: "DAX Development & Optimization", desc: "Wrote measures for all core KPIs using best practices (variables, CALCULATE patterns, avoiding nested iterators). Tested with DAX Studio and Performance Analyzer.", screenshot: "Illustrative DAX measure design", image: "Suite_DAX_Playbook.svg" },
    { step: "Row-Level Security & Governance", desc: "Implemented dynamic RLS tied to organizational hierarchy so each user sees only their scope. Set up deployment pipelines and workspace governance.", screenshot: "Illustrative access and governance flow", image: "Suite_Access_Governance.svg" },
    { step: "Dashboard Design & User Enablement", desc: "Built executive summary pages with drill-through to departmental detail. Created reusable templates and documentation to enable self-service.", screenshot: "NDA-safe executive dashboard concept", image: "Suite_Executive_Overview.svg" },
    { step: "Performance Tuning & Deployment", desc: `Used DAX Studio, Performance Analyzer, and VertiPaq Analyzer to diagnose a ${s.slowLoad}-second load time. Removed high-cardinality columns, replaced iterators with aggregators, applied VAR caching, reduced datetime cardinality by 99.97%, collapsed snowflake to star schema, and achieved sub-${s.fastLoad}-second response times — over ${s.loadCut} less load time.`, screenshot: "Illustrative performance tuning flow", image: "Suite_Performance_Tuning.svg" }
  ],
  takeaways: [
    { title: "Know which engine your DAX runs on", desc: `The biggest win came from understanding that DAX runs on two engines — the fast, parallel Storage Engine and the slow, single-threaded Formula Engine. One FILTER() + EARLIER() pattern forced ${s.rows} million rows through the slow engine. Replacing it, combined with cardinality reduction and model cleanup, took load times from ${s.slowLoad} seconds to sub-${s.fastLoad} seconds — over ${s.loadCut} less load time.` },
    { title: "Governance enables trust", desc: "RLS and consistent definitions gave leadership the confidence to act on the data. When executives know the numbers are real, decisions happen faster — and that's the whole point of BI." },
    { title: "Self-service requires design, not just access", desc: "Intuitive navigation and documentation mattered more than raw features. The teams that adopted self-service fastest were the ones with the clearest drill-through paths and the best tooltips." }
  ],
  metricBoxes: [
    { value: `Sub-${s.fastLoad}s`, label: "Query Response Time" },
    { value: `${s.loadCut}+`, label: "Less Load Time" },
    { value: s.users, label: "Users Served" },
    { value: `$${s.pipeline}M`, label: "Pipeline on the Dashboard" }
  ],
  resume: {
    title: "Executive Analytics Suite",
    line: `Unified BI environment for ${s.users} users across ${s.units} business units. Sub-${s.fastLoad}s queries, $${s.pipeline}M pipeline dashboard, dynamic RLS, star schema optimization.`,
    note: "NDA — wireframes available in portfolio",
  },
};

// ── 2. Meridian Executive Reporting & Fabric Migration ──
const m = {
  companies: 4,
  lines: 8, // Meridian lines of business
  sourceDatabases: 6,
  mirroredTables: 6, // reservation tables mirrored into Fabric
  copiedDatabases: 5, // other databases copied into Fabric
  reportingTables: 16,
  measures: 122,
  checks: 2103, // figures the model is checked against
  securityRoles: 5,
  reportPages: 5, // reader-facing pages
  nightlyRun: "02:00",
};

// The original work is under NDA. Every place that shows Meridian must say that the names
// are changed and that this is a rebuild with made-up data; the counts describe the rebuild.
export const meridianDisclosure = "Based on client work under NDA. Company names have been changed, and this public version is my own rebuild with made-up data. The figures describe the rebuild, not the client's system.";

export const meridian = {
  id: 2,
  title: "Meridian Executive Reporting & Fabric Migration",
  facts: m,
  thumbnail: "Meridian_Fabric_Architecture.svg",
  industry: "Travel & Hospitality",
  disclaimer: meridianDisclosure,
  hook: `Unified executive reporting across ${spell(m.companies)} companies and ${spell(m.lines)} Meridian lines of business. Based on client work, rebuilt with changed names and made-up data.`,
  metrics: `${num(m.measures)} measures · ${num(m.checks)} checked figures · Direct Lake`,
  overview: `In this rebuilt version, the fictional Voyager Group operates ${spell(m.companies)} travel companies: Meridian, Lindenmark Advisors, Astrelle Travel Alliance, and Velbrook Systems. Their existing reports used different definitions for sales, margin, and commission, so leadership could not reliably compare profitability or see one month-end forecast across the group. I rebuilt the reporting in two stages: first, a consolidated SQL Server and Power BI solution with shared definitions and one semantic model; second, a Microsoft Fabric architecture that mirrors ${spell(m.mirroredTables)} selected reservations tables, copies ${spell(m.copiedDatabases)} other databases, lands finance files, and consolidates the sources through Python notebooks into a Direct Lake model. Production is configured for a ${m.nightlyRun} Eastern nightly pipeline; its schedule is intentionally disabled by the owner. The implementation also adds Development, Test, and Production stages, with promotion checks and failure protection before changes reach readers.`,
  tools: ["Power BI (Desktop & Service)", "Microsoft Fabric", "Lakehouses", "Mirroring", "Copy Jobs", "Direct Lake", "T-SQL", "Python", "DAX", "Star Schema Design", "Row-Level Security", "Tabular Editor", "Deployment Pipelines", "SQL Server"],
  dataContext: `No client data is used. For this public version I generated ${spell(m.sourceDatabases)} SQL Server databases containing 33 tables, plus 1,721 extract files, 56 supplier statement workbooks, and a finance assumptions workbook. The SQL and Python consolidation produces a reporting star schema across ${m.reportingTables} tables. The ${spell(m.securityRoles)}-security-role model is checked against ${num(m.checks)} figures, with exact totals retained for Fabric verification.`,
  challenges: [
    {
      title: "Different meanings for the same KPI",
      problem: "Each source system used its own definition of sales, margin, commissions, and revenue. Adding the old reports directly would have produced inconsistent answers.",
      solution: "I established a shared executive ladder for sales, gross margin, commissions, net revenue, operating expenses, and operating profit, then mapped each source column to that ladder.",
      learning: "Definitions must be governed before visualization. A shared mapping workbook and a reconciled reporting model keep source differences from leaking into executive decisions."
    },
    {
      title: "Migrating to Fabric without changing the report",
      problem: "The report had to move from an Import model on SQL Server to Direct Lake without silently changing totals or reader behaviour.",
      solution: `I compared the SQL consolidation with an independent Python computation, switched the report only after the Direct Lake model passed all ${num(m.checks)} figure checks, and preserved a failure-safe notebook write path.`,
      learning: "A migration is complete only when totals, filters, and security behaviour have been independently verified in the target architecture."
    },
    {
      title: "Providing a controlled forward view",
      problem: "Leadership needed a month-end estimate and plan comparison, not only historical totals.",
      solution: "I implemented a month-end estimate based on normal pace and finance's line-level cancellation allowance, plus what-if adjustments for sales growth and cost growth. Back-testing across 38 past months showed 2.6% average error at mid-month, versus 3.0% for a plain run rate; the allowance was estimated from those same months, so the test is not fully independent.",
      learning: "Forecast features are most useful when their assumptions and validation limits are visible and tied to the same controlled semantic model as historical reporting."
    }
  ],
  walkthrough: [
    { step: "Discovery & Definition Mapping", desc: `Inventoried the ${spell(m.sourceDatabases)} source databases and legacy reports, profiled data quality, and documented how old definitions map to the shared executive ladder.`, screenshot: "Shared executive reporting ladder illustration", image: "Meridian_Reporting_Ladder.svg" },
    { step: "Consolidation & Star Schema", desc: `Built ${m.reportingTables} reporting tables and a semantic model with 13 relationships, then checked the SQL consolidation against an independent Python computation.`, screenshot: "Illustrative reporting star schema", image: "Meridian_Star_Schema.svg" },
    { step: "Semantic Model & DAX", desc: `Built ${num(m.measures)} measures in the same script for SQL Server Import and Fabric Direct Lake models, with descriptions, formats, what-if controls, and ${spell(m.securityRoles)} security roles.`, screenshot: "Illustrative semantic model overview", image: "Meridian_Semantic_Model.svg" },
    { step: "Executive Report", desc: `Created ${spell(m.reportPages)} reader-facing report pages plus a hidden Validation page: Executive Summary, Month-end outlook, Profit, Company and line, and Definitions.`, screenshot: "Illustrative executive report page map", image: "Meridian_Report_Structure.svg" },
    { step: "Fabric Data Platform", desc: `Mirrored ${spell(m.mirroredTables)} selected reservation tables, copied 15 tables from ${spell(m.copiedDatabases)} other databases, and landed source files separately. The Python notebook reads the source-systems lakehouse and writes to the unit-figures and group-reporting lakehouses. The Production ${m.nightlyRun} schedule was intentionally disabled by the owner; it worked when enabled.`, screenshot: "Meridian Fabric architecture diagram", image: "Meridian_Fabric_Architecture.svg", download: { file: "Meridian_Fabric_Architecture_QA.docx", label: "Download as-built architecture" } },
    { step: "Governance & Promotion", desc: `Separated Development, Test, and Production, connected Development to Git, and promoted changes through a deployment pipeline that runs the full ${num(m.checks)}-figure check.`, screenshot: "Illustrative Development, Test, and Production promotion flow", image: "Meridian_Release_Gates.svg" }
  ],
  takeaways: [
    { title: "Shared definitions precede shared reporting", desc: `The same company-level ladder, mapping, and reconciliation rules make the reports comparable across ${spell(m.companies)} companies rather than simply combining old dashboards.` },
    { title: "Direct Lake requires explicit verification", desc: `The migration proved the target model against ${num(m.checks)} expected figures and behaviour checks before the report was pointed to it.` },
    { title: "Bad data should stop the night, not damage the report", desc: "Before writing, the Fabric consolidation notebook verifies mirror freshness, source completeness, and reporting totals; a failed check keeps the last good figures." }
  ],
  metricBoxes: [
    { value: num(m.measures), label: "DAX Measures" },
    { value: num(m.checks), label: "Checked Figures" },
    { value: String(m.reportPages), label: "Report Pages" },
    { value: "Direct Lake", label: "Semantic Model" }
  ],
  resume: {
    title: "Executive Reporting & Fabric Migration",
    note: "based on client work under NDA; rebuilt with changed names and made-up data",
    line: `Rebuilt a SQL Server → Fabric migration end to end for a fictional ${spell(m.companies)}-company travel group: ${num(m.measures)} DAX measures, ${num(m.checks)} checked figures, ${spell(m.securityRoles)} security roles, and promotion through Development, Test, and Production.`,
  },
};

// ── 3. Hospital Length of Stay ──
const h = {
  losRise: "7.8%",
  kpis: 5,
  admissions: "1,000",
  billing: "$9.59M",
  avgLos: 16, // days
  conditions: 29,
  treatments: 35,
  highCostShare: "11.7%", // of admissions
  highCostBilling: "38.6%", // of total billing
  highCostDayRate: "$1,932",
  avgDayRate: "$612",
  slicerYears: "2021–2024",
  fractureGap: "37.9%",
  disparityCount: 14, // condition-gender combinations
  disparityDays: 2,
  topConditions: 5,
  case1: { reduction: 2, benefit: "$1.11M", cost: "$450K", roi: "146%" }, // predictive discharge planning
  case2: { bedDays: 292, benefit: "$523K", cost: "$250K", roi: "109%" }, // pathway standardization
};

// A practice project. Every place that shows it must say so: no hospital commissioned it,
// and the savings are modelled scenarios, not results.
export const hospital = {
  id: 3,
  disclaimer: "Practice project using a public Kaggle dataset, not work for a real hospital. The savings and ROI figures are modelled scenarios, not results.",
  title: "Hospital Length of Stay — Performance Analytics & ROI Modeling",
  facts: h,
  thumbnail: "LOS Performance Dashboard.gif",
  industry: "Healthcare",
  hook: `A practice project on public Kaggle data: average length of stay rose ${h.losRise}, so where would you act first?`,
  metrics: `${h.billing} billing · ${h.admissions} admissions · ${h.avgLos}-day avg LOS · ${h.case1.benefit} modelled savings`,
  overview: `I used a public Kaggle dataset to practise a question hospitals face: what drives patient Length of Stay (LOS), and where would you intervene? In this data, average LOS climbed from 14.9 days in 2021 to 16.0 days by 2023 — a ${h.losRise} increase — while total bed-days grew 6.6% against only a 6.2% rise in admissions, meaning more capacity used per patient over time. I built the full analytics layer as I would for a client: a multi-page interactive Power BI dashboard with year/quarter slicers, QoQ trend analysis across ${h.kpis} KPIs, condition-gender breakdowns, treatment cost distribution, and two modelled ROI business cases — one for hospital-wide predictive discharge planning (${h.case1.benefit} annual benefit, ${h.case1.roi} ROI) and one for condition-gender pathway standardization (${h.case2.benefit} annual benefit, ${h.case2.roi} ROI).`,
  tools: ["Power BI (Desktop & Service)", "DAX (Advanced — time intelligence, QoQ calculations, iterator functions)", "Power Query (M)", "Star Schema Design", "Python (data profiling)", "Excel (ROI modeling)"],
  dataContext: `A public Kaggle dataset: one CSV of ${h.admissions} patient records spanning July 2021 to July 2024, containing Patient ID, demographics (DOB, Gender), Medical Condition (${h.conditions} unique conditions), Treatment type (${h.treatments} unique treatments), Admit/Discharge dates, and Bill Amount. Required calculated columns for LOS (date difference), Year-Quarter extraction, and Avg Bill per LOS Day. Analysis revealed high-cost treatments (Chemotherapy, Radiation Therapy, Surgery, Dialysis, Antiviral Drugs, Ventilation) representing just ${h.highCostShare} of admissions yet generating ${h.highCostBilling} of total billing at ${h.highCostDayRate}/bed-day — 215.4% higher than the ${h.avgDayRate} hospital-wide average.`,
  challenges: [
    {
      title: "No analytical framework for LOS optimization",
      problem: "The raw data only records admissions and discharges. It does not show LOS by condition, gender, treatment, or cost, or where the extra bed-days go.",
      solution: `I built a multi-dimensional analytical model with calculated measures for Avg LOS, Total Bill, Avg Bill/LOS Day, Total Admissions, and Total Bed-Days — each with QoQ trend calculations. A year slicer (${h.slicerYears}) enabled period-over-period comparison across all dimensions.`,
      learning: `The most impactful insight came from the simplest calculation: Avg Bill per LOS Day revealed that ${h.highCostShare} of admissions generated ${h.highCostBilling} of billing, immediately identifying the highest-value intervention targets.`
    },
    {
      title: "Gender-based LOS disparities hidden in aggregate numbers",
      problem: `Hospital-wide Avg LOS masked significant variation at the condition-gender level. Aggregate metrics showed a stable ${h.avgLos}-day average, but drilling down revealed male Fracture patients staying ${h.fractureGap} longer than females (21.6 vs 15.6 days) and male Skin Infection patients staying 34.5% longer (19.3 vs 15.1 days).`,
      solution: `I built a condition-by-gender bar chart with dual-axis overlay showing both Avg LOS bars and QoQ percentage trend lines for each sub-KPI. This visualization immediately surfaced the ${h.disparityCount} condition-gender combinations where disparity exceeded ${h.disparityDays} days.`,
      learning: "Aggregation hides the story. The hospital-wide average was stable and unremarkable — the condition-gender drill-down revealed the differences worth acting on."
    },
    {
      title: "Translating analytics into executive-ready ROI cases",
      problem: "Charts alone rarely win a budget. I wanted to practise turning findings into business cases, with assumed implementation costs, modelled savings, and ROI.",
      solution: `I developed two fully modeled ROI cases: Case 1 (Predictive Discharge Planning) projected freeing 610 bed-days/year through a ${h.case1.reduction}-day hospital-wide LOS reduction, yielding ${h.case1.benefit} annual benefit against ${h.case1.cost} implementation cost (${h.case1.roi} ROI). Case 2 (Condition-Gender Pathway Standardization) targeted ${h.case2.bedDays} freed bed-days from the top disparity conditions, yielding ${h.case2.benefit} against ${h.case2.cost} implementation (${h.case2.roi} ROI).`,
      learning: "A business case needs its assumptions in plain view. The costs and savings here are my own estimates, so a real hospital would replace them with its own figures."
    }
  ],
  walkthrough: [
    { step: "Data Profiling & Preparation", desc: `Profiled the ${h.admissions}-record patient dataset for completeness, outliers, and distribution patterns. Calculated LOS as the date difference between Admit and Discharge dates, extracted Year-Quarter from admission dates, and computed Avg Bill per LOS Day. Identified ${h.conditions} unique medical conditions and ${h.treatments} treatment types across the 3-year study period.`, screenshot: "Data Profiling Summary", image: "Data Profiling Summary.png" },
    { step: "Semantic Model & DAX Development", desc: `Built a star schema with a patient fact table and date dimension. Developed DAX measures for all ${h.kpis} KPIs (Avg LOS, Total Bill, Avg Bill/LOS Day, Total Admissions, Total Bed-Days) plus QoQ percentage change calculations for each. Created conditional formatting rules to show green/red arrows based on QoQ direction.`, screenshot: "DAX Measure Library", image: "DAX Measure Library.png" },
    { step: "Interactive Dashboard Design", desc: `Designed a single-page dashboard with 6 visual zones: KPI header row with QoQ indicators, Avg Bill and Avg LOS Over Time (bar-line combo chart by Year-Quarter), Avg LOS vs Medical Condition By Gender (clustered bar with QoQ trend overlay), LOS Distribution (scatter plot of Avg LOS vs Avg Bill/LOS Day by treatment), QoQ % Breakdown by Sub KPIs (stacked bar), and a Year slicer (${h.slicerYears}) for dynamic filtering.`, screenshot: "LOS Performance Dashboard", image: "LOS Performance Dashboard.gif" },
    { step: "Treatment Cost Analysis", desc: `Segmented all ${h.treatments} treatment types by Avg LOS and Avg Bill per LOS Day in a scatter plot. Identified that high-cost treatments (Chemotherapy at $6K/day, Radiation Therapy at $4K/day, Dialysis, Surgery, Ventilation, Antiviral Drugs) clustered in the upper-right quadrant — representing ${h.highCostShare} of volume but ${h.highCostBilling} of total billing.`, screenshot: "LOS Distribution Analysis", image: "LOS Distribution Analysis.png" },
    { step: "Condition-Gender Disparity Analysis", desc: `Built a condition-by-gender matrix comparing Avg LOS for male vs female patients across all ${h.conditions} conditions. Identified ${h.disparityCount} condition-gender combinations where disparity exceeded ${h.disparityDays} days, with the top ${h.topConditions} highest-LOS conditions (Fracture, Skin Infection, Influenza, Depression, Alzheimer's) averaging 17.5 days — 11.9% above the hospital mean.`, screenshot: "Gender Disparity Analysis", image: "Gender Disparity Analysis.png" },
    { step: "ROI Business Case Development", desc: `Developed two financially modeled business cases using dashboard-derived metrics. Case 1: Hospital-wide predictive discharge planning targeting a ${h.case1.reduction}-day LOS reduction across all 305 annual admissions — ${h.case1.benefit} annual benefit, ${h.case1.cost} implementation, ${h.case1.roi} ROI. Case 2: Condition-gender pathway standardization recovering ${h.case2.bedDays} excess bed-days — ${h.case2.benefit} annual benefit, ${h.case2.cost} implementation, ${h.case2.roi} ROI. Both cases included implementation cost breakdowns and payback period analysis.`, screenshot: "Illustrative modeled ROI scenario comparison", image: "Hospital_ROI_Scenarios.svg" }
  ],
  takeaways: [
    { title: "Aggregation hides the story — always drill down", desc: `The hospital-wide ${h.avgLos}-day average LOS looked stable and unremarkable. But drilling into condition-gender combinations revealed that male Fracture patients stayed ${h.fractureGap} longer than females and the top ${h.topConditions} conditions consumed 22% of total bed-days. The actionable insights were two levels below the headline number.` },
    { title: "Cost per bed-day turns a clinical measure into money", desc: `Avg Bill per LOS Day (${h.avgDayRate} hospital-wide vs ${h.highCostDayRate} for high-cost treatments) turns 'length of stay is rising' into a modelled $373K cost-avoidance opportunity. Putting clinical measures into financial terms makes the options easier to compare.` },
    { title: "Two business cases are stronger than one", desc: `Presenting both a high-investment/high-return option (Case 1: ${h.case1.benefit}, ${h.case1.roi} ROI) and a lower-cost entry point (Case 2: ${h.case2.benefit}, ${h.case2.roi} ROI) gives a decision-maker a choice: start with Case 2 to build confidence, then scale to Case 1, rather than face an all-or-nothing decision.` }
  ],
  metricBoxes: [
    { value: h.billing, label: "Total Billing Analyzed" },
    { value: h.admissions, label: "Patient Admissions" },
    { value: `${h.avgLos} days`, label: "Avg Length of Stay" },
    { value: h.case1.benefit, label: "Modelled Annual Savings" },
    { value: h.case1.roi, label: "Modelled ROI (Case 1)" }
  ],
  powerBiEmbed: dashboardsOnline && "https://app.fabric.microsoft.com/view?r=eyJrIjoiMGJjNGZmOTEtMGY4MS00MzA2LWI5MmQtMDMzODkzOTkzNTI2IiwidCI6IjRkMTYxZjExLTQ2MzAtNDE1Zi1iMWI0LTg5YWM3MmNlYzk5NyJ9",
  resume: {
    title: "Hospital LOS Analytics",
    note: "practice project on public Kaggle data",
    line: `Power BI dashboard on ${h.admissions} admissions, with length-of-stay analysis by condition and gender and a modelled discharge-planning case (${h.case1.benefit} a year, ${h.case1.roi} ROI).`,
    link: dashboardsOnline ? "View Live Dashboard" : "View Case Study",
  },
};

// ── 4. Parking Management System ──
const p = {
  inspections: "1,299",
  compliance: 88.07, // % of inspections with a valid request
  unauthorized: 155,
  spaces: 15,
  guidLength: 36, // characters
  tables: 3, // Dataverse tables
  screens: 4, // canvas app screens
};
const compliance = `${Math.round(p.compliance)}%`;

// A practice project: the brief is the Power Up Challenge and the school is made up.
export const parking = {
  id: 4,
  disclaimer: "Practice project, built for the Power Up Challenge, a Power Platform training programme. The school is made up and the data is sample data.",
  title: "Parking Management System",
  facts: p,
  thumbnail: "Canvas-App Home Page.png",
  industry: "Education",
  hook: "A practice project for the Power Up Challenge: a school parking lot where no one knows who has permission to park.",
  metrics: `${p.inspections} inspections · ${compliance} compliance · ${p.spaces} spaces managed`,
  overview: `The challenge brief describes a made-up school with a growing parking problem: staff cannot find spaces, visitors park without permission, and no one has data on who uses the lot. The school needs a system that would let staff and visitors request parking daily, allow inspectors to verify compliance on the ground, and give administrators a clear picture of parking usage and unauthorized access. I designed and delivered a complete Power Platform solution: a model-driven app for administrative review and parking requests, a tablet-ready canvas app for field inspections, automated email confirmations via Power Automate, and a Power BI report that revealed an ${compliance} compliance rate — meaning nearly 12% of inspections in the sample data had no valid request.`,
  tools: ["Power Apps (Canvas & Model-Driven)", "Power Automate", "Dataverse", "Power BI", "DAX"],
  dataContext: `${cap(spell(p.tables))} Dataverse tables — Vehicles, Parking Requests, and Parking Inspections — formed the data backbone. Vehicle records included make, model, and owner email. Parking requests tracked which vehicle requested access on which date. Inspections logged every vehicle found in the lot during the daily 5 PM sweep. The key analytical challenge was joining inspections to requests to determine which parked vehicles actually had permission — requiring a calculated column and careful relationship management through ${p.guidLength}-character GUIDs across tables.`,
  challenges: [
    {
      title: `Joining tables via ${p.guidLength}-character GUIDs in Power BI`,
      problem: `The Vehicle table connected to Parking Inspections through a unique identifier — a ${p.guidLength}-character GUID that Dataverse generates automatically. Getting this relationship to work correctly in Power BI's data model was one of the trickiest parts of the build.`,
      solution: "I carefully mapped the relationships in Power BI using the record unique identifiers, establishing a many-to-one cardinality between Parking Inspections and Vehicles. This enabled cross-table filtering so the report could show inspection details alongside vehicle information.",
      learning: "Working with Dataverse GUIDs in Power BI is a skill that pays dividends — it comes up constantly when building reports on top of Power Platform data."
    },
    {
      title: "Determining valid vs. unauthorized parking",
      problem: "An inspection record alone doesn't tell you whether a vehicle had permission to park. That required cross-referencing each inspection against the Parking Requests table to see if a matching request existed for that date.",
      solution: `I built a calculated column (isRequested) in the Parking Inspections table that flagged whether each inspection had a corresponding valid parking request. This became the foundation for the compliance metrics — ${p.compliance}% of inspections had valid requests, meaning ${p.unauthorized} out of ${p.inspections} were unauthorized.`,
      learning: "The business value of the entire report hinged on one calculated column. Getting the logic right was essential — a wrong join condition would have made the compliance numbers meaningless."
    },
    {
      title: "Building a field-ready canvas app for inspectors",
      problem: "The parking inspector needed to walk the lot with a tablet, log every vehicle present, and move quickly — the app had to be fast, intuitive, and default to the right values to minimize tapping.",
      solution: `I built a ${p.screens}-screen canvas app with smart defaults: the inspection date auto-set to today, the hour and minute defaulted to now, and a 'Create New Vehicle' flow was accessible directly from the inspection form for unrecognized vehicles. The review screen filtered to today's inspections only.`,
      learning: "Field apps live or die by their defaults. Every tap you save the user is a tap they won't get wrong."
    }
  ],
  walkthrough: [
    { step: "Dataverse Table Design", desc: `Created ${spell(p.tables)} tables in Dataverse — Vehicles (with make, model, owner email, and vehicle image), Parking Requests (with request name, vehicle lookup, and request datetime), and Parking Inspections (with inspection name, vehicle lookup, parking request lookup, and inspection datetime). Configured forms, views, and subgrids to link related records.`, screenshot: "Dataverse Table Structure", image: "Dataverse Table Structure.png" },
    { step: "Model-Driven App Development", desc: `Built an administrative model-driven app with site map navigation across all ${spell(p.tables)} tables. Admins could review vehicle registrations, create parking requests on behalf of staff and visitors, and monitor inspection records — all from a single unified interface.`, screenshot: "Model-Driven App Interface", image: "Model-Driven App Interface.png" },
    { step: "Canvas App for Field Inspections", desc: `Developed a tablet-optimized canvas app with ${spell(p.screens)} screens: Home (navigation hub), Review (today's inspections gallery with vehicle details and invalid-parking indicators), New Inspection (form with smart datetime defaults), and New Vehicle (for registering unrecognized vehicles on the spot).`, screenshot: "Canvas App Inspection Screen", image: "Canvas App Inspection Screen.png" },
    { step: "Power Automate Cloud Flow", desc: "Created a cloud flow triggered whenever a new Parking Request was created. The flow automatically sent a confirmation email to the vehicle owner with the request ID and vehicle name, using the school's branded email template.", screenshot: "Power Automate Flow", image: "Power Automate Flow.png" },
    { step: "Power BI Data Model & DAX", desc: "Connected Power BI to Dataverse, established relationships via GUIDs, and built a calculated date dimension using DAX (CALENDARAUTO with school year logic). Created measures for Total Inspections, Total Valid Requests, and % Valid Requests. Added a calculated isRequested column to identify unauthorized parking.", screenshot: "Power BI Data Model", image: "PowerBI Data Model.png" },
    { step: "Power BI Report & Dashboards", desc: `Built a 3-page report: a navigation home page, a filters page (Vehicle Make/Model, Calendar, Day of Week), and the main Parking Review dashboard with KPI cards (${p.inspections} inspections, ${p.compliance}% compliance, ${p.unauthorized} unauthorized), a matrix table by vehicle, a bar chart of authorized vs. unauthorized inspections over time, and a detail table with drill-through links back to the model-driven app.`, screenshot: "Parking Review Dashboard", image: "Parking Review Dashboard.png" },
    { step: "Drill-Through for Vehicle Detail", desc: "Added a drill-through page that activates when a user clicks on a specific vehicle in the matrix. The drill-through displays the vehicle's total inspections, valid request percentage, a full history of every inspection record with timestamps, and a direct link back to the model-driven app record — giving administrators complete visibility into any vehicle's parking compliance at a glance.", screenshot: "Parking Drillthrough", image: "Parking Drillthrough.png" }
  ],
  takeaways: [
    { title: "One calculated column can unlock the entire story", desc: "The isRequested flag was a simple piece of logic, but it transformed raw inspection data into an actionable compliance metric. Without it, the report would have been a list of vehicles — with it, the report shows exactly where parking rules are not being followed." },
    { title: "The Power Platform is greater than the sum of its parts", desc: "This project used Dataverse, Power Apps (both canvas and model-driven), Power Automate, and Power BI as a unified solution. Each component handled what it does best — and the integration between them was seamless because they share the same data layer." },
    { title: "Design for the person holding the tablet", desc: "The canvas app's success came from smart defaults and minimal required input. The inspector could log a vehicle in seconds because the date, hour, and minute were pre-filled. Reducing friction in field apps directly improves data quality." }
  ],
  metricBoxes: [
    { value: p.inspections, label: "Total Inspections" },
    { value: compliance, label: "Compliance Rate" },
    { value: String(p.unauthorized), label: "Unauthorized Vehicles" },
    { value: String(p.spaces), label: "Parking Spaces Managed" }
  ],
  powerBiEmbed: dashboardsOnline && "https://app.powerbi.com/view?r=eyJrIjoiMDZjMzc1ODctNzcyMS00ZTQ3LWFhM2ItN2Q2MTRmYmQ0NjA2IiwidCI6IjRkMTYxZjExLTQ2MzAtNDE1Zi1iMWI0LTg5YWM3MmNlYzk5NyJ9"
};

export const projects = [suite, meridian, hospital, parking];
