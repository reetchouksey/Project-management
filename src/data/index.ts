export interface Pillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
  bullets: string[];
}

export interface KpiItem {
  id: string;
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  timeframe: string;
  tint: 'blue' | 'indigo' | 'teal' | 'red' | 'orange';
  icon: string;
}

export interface ProjectRow {
  id: string;
  name: string;
  program: string;
  lead: string;
  stage: string;
  status: 'On Track' | 'At Risk' | 'Delayed';
  progress: number;
  dueDate: string;
  materialsStatus: string;
}

export interface AuditLogItem {
  id: string;
  action: string;
  target: string;
  actor: string;
  time: string;
  type: 'approval' | 'governance' | 'bom' | 'risk';
}

export const HERO_DATA = {
  eyebrow: "Enterprise project management",
  headlineWhite: "Project Management",
  headlineGradient: "for Engineering Excellence",
  subtext: "Plan, execute, govern, and deliver complex engineering programs from a unified project management platform.",
  primaryCta: "Request a demo",
  secondaryCta: "See the platform",
  mockupBadge: "Sample data",
};

export const THREE_PILLARS: Pillar[] = [
  {
    id: "planning",
    title: "Project Planning",
    description: "Multi-level WBS, dynamic Gantt tracking and critical path milestones.",
    iconName: "CalendarRange",
    bullets: [
      "Multi-level Work Breakdown Structure (WBS)",
      "Dynamic Gantt tracking with critical path calculation",
      "Milestone dependencies and automated baseline buffers",
    ],
  },
  {
    id: "governance",
    title: "Engineering Governance",
    description: "Stage-gate sign-offs, formal design reviews and compliance workflows.",
    iconName: "ShieldCheck",
    bullets: [
      "Configurable stage-gate approvals and sign-offs",
      "Formal design review checklists and revision control",
      "Strict compliance workflows and verifiable auditability",
    ],
  },
  {
    id: "lifecycle",
    title: "Lifecycle Management",
    description: "End-to-end BOM tracking, ERPNext material requests and auditability.",
    iconName: "Workflow",
    bullets: [
      "End-to-end multi-tier BOM tracking and synchronization",
      "Direct ERPNext material requests & requisition sync",
      "Complete chronological audit trails for every revision",
    ],
  },
];

export const TRUST_CHIPS = [
  "Multi-level Planning",
  "Dynamic Gantt",
  "Stage Gates",
  "Risk Assessment",
  "Engineering BOM",
  "Warehouse & Materials",
  "Business Audit Trail",
  "ERPNext Enterprise Integration",
];

export const MODULES_LIST = [
  {
    id: "risk",
    name: "Risk Assessment",
    description: "Quantitative risk matrices, mitigation action plans, and impact tracking across engineering disciplines.",
    tint: "red" as const,
    icon: "AlertTriangle",
  },
  {
    id: "flawless",
    name: "Flawless Launch",
    description: "Pre-production readiness verification, APQP alignment, and operational launch containment protocols.",
    tint: "teal" as const,
    icon: "Rocket",
  },
  {
    id: "stage-mover",
    name: "Stage Mover",
    description: "Automated gate transition engine enforcing prerequisite sign-offs prior to phase advancement.",
    tint: "indigo" as const,
    icon: "GitBranch",
  },
  {
    id: "task-mgmt",
    name: "Task Management",
    description: "Engineering work package breakdown, Kanban board tracking, and cross-functional team accountability.",
    tint: "blue" as const,
    icon: "CheckSquare",
  },
  {
    id: "warehouse",
    name: "Warehouse and Materials",
    description: "Direct inventory allocation, staging status, and automated ERPNext procurement synchronization.",
    tint: "orange" as const,
    icon: "Boxes",
  },
  {
    id: "planning-gantt",
    name: "Planning and Gantt",
    description: "Real-time task dependencies, critical path highlighting, and automated schedule recalculation.",
    tint: "blue" as const,
    icon: "BarChart3",
  },
  {
    id: "open-issues",
    name: "Open Issues",
    description: "Root cause analysis, 8D problem-solving workflows, and corrective action assignment.",
    tint: "red" as const,
    icon: "LifeBuoy",
  },
  {
    id: "documents",
    name: "Documents & Specs",
    description: "Centralized technical drawings, revision histories, and engineering change notices (ECN).",
    tint: "teal" as const,
    icon: "FileText",
  },
  {
    id: "team-allocation",
    name: "Team Allocation",
    description: "Engineering capacity balancing, skill matrix deployment, and multi-program resource loading.",
    tint: "indigo" as const,
    icon: "Users",
  },
];

export const MOCKUP_KPIS: KpiItem[] = [
  {
    id: "kpi-1",
    title: "Programs and Projects",
    value: "14 Active",
    change: "+2 this quarter",
    trend: "up",
    timeframe: "4 in Stage 3",
    tint: "blue",
    icon: "FolderKanban",
  },
  {
    id: "kpi-2",
    title: "Execution Tasks",
    value: "284 Total",
    change: "92% on schedule",
    trend: "up",
    timeframe: "24 due this week",
    tint: "indigo",
    icon: "CheckCircle2",
  },
  {
    id: "kpi-3",
    title: "Open Issues",
    value: "7 Critical",
    change: "-4 resolved",
    trend: "down",
    timeframe: "3 awaiting sign-off",
    tint: "red",
    icon: "AlertOctagon",
  },
  {
    id: "kpi-4",
    title: "Material Requisitions",
    value: "52 Synced",
    change: "100% ERPNext verified",
    trend: "neutral",
    timeframe: "Zero backorders",
    tint: "teal",
    icon: "Layers",
  },
];

export const MOCKUP_PROJECTS: ProjectRow[] = [
  {
    id: "PRJ-901",
    name: "Gen-IV Cryogenic Propulsion",
    program: "Aerospace Systems",
    lead: "Lead Systems Architect",
    stage: "Stage 3: Validation",
    status: "On Track",
    progress: 74,
    dueDate: "Dec 18, 2026",
    materialsStatus: "ERPNext Linked",
  },
  {
    id: "PRJ-884",
    name: "High-Voltage Power Distribution",
    program: "E-Mobility Architecture",
    lead: "Chief Electrical Eng.",
    stage: "Stage 2: Detailed Design",
    status: "At Risk",
    progress: 58,
    dueDate: "Jan 12, 2027",
    materialsStatus: "BOM Pending Review",
  },
  {
    id: "PRJ-722",
    name: "Autonomous Guidance Telemetry",
    program: "Defense Avionics",
    lead: "Firmware Directorate",
    stage: "Stage 4: Pilot Build",
    status: "On Track",
    progress: 89,
    dueDate: "Nov 30, 2026",
    materialsStatus: "Fully Allocated",
  },
  {
    id: "PRJ-649",
    name: "Thermal Barrier Composite Testing",
    program: "Advanced Materials",
    lead: "Materials Tech Lead",
    stage: "Stage 1: Concept Feasibility",
    status: "On Track",
    progress: 35,
    dueDate: "Mar 15, 2027",
    materialsStatus: "ERPNext Linked",
  },
];

export const MOCKUP_AUDIT_LOG: AuditLogItem[] = [
  {
    id: "log-1",
    action: "Stage Gate 3 Approved",
    target: "Cryogenic Propulsion",
    actor: "PMO Administrator",
    time: "2 mins ago",
    type: "governance",
  },
  {
    id: "log-2",
    action: "BOM Revision D Released",
    target: "High-Voltage Distribution",
    actor: "Chief Electrical Eng.",
    time: "14 mins ago",
    type: "bom",
  },
  {
    id: "log-3",
    action: "ERPNext Material Req #4092 Synced",
    target: "Cryogenic Valves Batch",
    actor: "Automated Service",
    time: "1 hour ago",
    type: "approval",
  },
  {
    id: "log-4",
    action: "Risk Mitigation Logged (Impact Low)",
    target: "Autonomous Guidance",
    actor: "Quality Assurance Lead",
    time: "3 hours ago",
    type: "risk",
  },
];

export const STAGE_GATES_DATA = [
  { number: "01", name: "Concept", code: "G0", status: "Completed", signoff: "Technical Feasibility Verified", date: "Q1" },
  { number: "02", name: "Design", code: "G1", status: "Completed", signoff: "Detailed CAD & Schematic Lock", date: "Q2" },
  { number: "03", name: "Build", code: "G2", status: "In Review", signoff: "Proto Assembly & ERPNext MRF", date: "Current" },
  { number: "04", name: "Test", code: "G3", status: "Pending", signoff: "Environmental & Qualification", date: "Q4" },
  { number: "05", name: "Launch", code: "G4", status: "Pending", signoff: "Series Production Gate Signoff", date: "Q1 Next" },
];

export const ROLES_DATA = [
  {
    id: "pmo",
    title: "PMO Administrator",
    tagline: "Program governance and portfolio-wide auditability",
    benefits: [
      "Real-time governance dashboard tracking all active engineering programs across the enterprise.",
      "Enforce mandatory stage-gate approval workflows and document baselines before capital deployment.",
      "Consolidated cross-program resource visibility and milestone compliance metrics.",
    ],
  },
  {
    id: "pm",
    title: "Project Manager",
    tagline: "Dynamic scheduling, critical path, and risk management",
    benefits: [
      "Dynamic Gantt charts with automatic dependency recalculation and critical path highlights.",
      "Live synchronization with engineering work packages, task boards, and issue resolutions.",
      "Proactive schedule risk alerts before milestones slip behind committed delivery windows.",
    ],
  },
  {
    id: "engineer",
    title: "Lead Engineer",
    tagline: "BOM alignment, design reviews, and issue resolution",
    benefits: [
      "Structured engineering BOM breakdown linked directly to procurement and manufacturing stages.",
      "Context-aware technical review sign-offs with revision history and ECN attachments.",
      "Track open engineering issues with 8D problem-solving checklists and root-cause tracing.",
    ],
  },
  {
    id: "materials",
    title: "Warehouse & Materials Lead",
    tagline: "Direct ERPNext procurement and parts allocation",
    benefits: [
      "Seamless bi-directional integration with ERPNext for automated Material Requisitions.",
      "Real-time visibility into engineering prototype staging, bill-of-materials revisions, and stock reserves.",
      "Eliminate manual parts reconciliation and prevent production stoppages from unverified BOM changes.",
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Plan",
    description: "Structure multi-tier engineering programs using hierarchical WBS, critical-path Gantt schedules, and baseline targets.",
  },
  {
    step: "02",
    title: "Execute",
    description: "Coordinate engineering teams, assign work packages, track prototype parts, and manage active engineering sprints.",
  },
  {
    step: "03",
    title: "Govern",
    description: "Enforce formal stage-gate approvals, regulatory compliance reviews, and immutable business audit logging.",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Synchronize approved BOM items directly with ERPNext procurement for on-time and flawless production launch.",
  },
];

export const HONEST_STATS = [
  { label: "Multi-level WBS", detail: "Hierarchical breakdown of complex systems down to part assemblies" },
  { label: "Stage-Gate Sign-offs", detail: "Formal sign-off matrix with digital signatures and role baselines" },
  { label: "ERPNext Integrated", detail: "Native enterprise synchronization for materials and requisitions" },
  { label: "Dynamic Critical Path", detail: "Deterministic float calculation and dependency management" },
];

export const FAQ_DATA = [
  {
    question: "What is Netlink Project Management?",
    answer: "Netlink Project Management is an enterprise-grade platform specifically architected for complex engineering and manufacturing programs. Unlike generic task trackers, Netlink unites multi-level WBS scheduling, formal stage-gate governance, multi-tier BOM tracking, and native ERPNext enterprise integration in a single audit-ready system.",
  },
  {
    question: "How does the ERPNext Enterprise Integration work?",
    answer: "Netlink connects directly to your ERPNext instance via secure APIs. When engineering bills of materials (BOM) reach approved milestone gates, material requisitions and stock allocation requests are automatically synchronized between the engineering work breakdown and ERPNext procurement without manual re-entry.",
  },
  {
    question: "What makes Stage-Gate governance different in Netlink?",
    answer: "Netlink's Stage Mover module enforces strict gate prerequisite sign-offs. Projects cannot advance to subsequent phases (such as Build or Launch) without completed design reviews, verified test reports, and authorized role signatures. Every decision is recorded into an immutable business audit trail.",
  },
  {
    question: "How does Dynamic Gantt and Critical Path tracking help engineering teams?",
    answer: "Complex engineering dependencies mean that delays in a single sub-tier component can impact overall prototype delivery. Netlink calculates critical paths in real-time, highlighting zero-float activities in red and automatically buffering milestones whenever upstream engineering revisions occur.",
  },
  {
    question: "How can my enterprise request a demo and evaluate the platform?",
    answer: "Click the 'Request a demo' button at the top or bottom of this page. Our engineering solutions team will schedule a customized technical walkthrough tailored to your program structure, ERPNext environment, and governance requirements.",
  },
];

