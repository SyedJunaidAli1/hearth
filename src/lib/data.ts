import workItemsSource from "../../data/work-items.json";
import peopleAndClientsSource from "../../data/people-and-clients.json";

export const TODAY = "2026-11-20";

export type WorkItem = {
  id: string;
  title: string;
  client: string;
  brand: string;
  type: string;
  status: "todo" | "in_progress" | "client_review" | "blocked" | "done";
  priority: "low" | "normal" | "high" | "urgent";
  owners: string[];
  due: string;
};

export type Person = {
  initials: string;
  name: string;
  role: string;
};

export type Client = {
  name: string;
  brands: string[];
  contact?: string;
  email?: string;
  lastMessage?: string;
  lastMessageAt?: string;
  lastMessageChannel?: string;
  lastMessageDirection?: "inbound" | "outbound";
};

export type WorkItemExtended = WorkItem & {
  overdue: boolean;
  dueToday: boolean;
  dueSoon: boolean; // within 3 days
  waitingOnClient: boolean;
  waitingOnUs: boolean;
};

export type Invoice = {
  id: string;
  client: string;
  amount: number;
  due: string;
  status: "draft" | "sent" | "paid" | "overdue";
  brand?: string;
};

export type Bill = {
  id: string;
  vendor: string;
  amount: number;
  due: string;
  status: "unpaid" | "paid";
};

export type Expense = {
  id: string;
  client: string;
  category: string;
  amount: number;
  date: string;
  reimbursable: boolean;
};

export type Candidate = {
  id: string;
  name: string;
  role: string;
  client: string | null; // null = internal hire
  stage: "applied" | "screening" | "interview" | "offer" | "hired" | "rejected";
  appliedAt: string;
  owner: string;
};

export type JobOpening = {
  id: string;
  title: string;
  department: string;
  status: "open" | "paused" | "filled";
  owner: string;
};

export type Lead = {
  id: string;
  company: string;
  contact: string;
  stage: "prospect" | "qualified" | "proposal" | "negotiation" | "won" | "lost";
  value: number;
  expectedClose: string;
  owner: string;
};

export type Communication = {
  id: string;
  client: string;
  channel: "email" | "slack" | "call";
  direction: "inbound" | "outbound";
  snippet: string;
  at: string;
};

export const people: Person[] = peopleAndClientsSource.people as Person[];

export const baseClients: Client[] = (peopleAndClientsSource.clients as Client[]).map(
  (c) => c
);

export const workItemsRaw: WorkItem[] = workItemsSource.items as WorkItem[];

// ---- Client contact & last-message info (sample, ties all parts together) ----
const clientInfo: Record<string, Partial<Client>> = {
  "Sunrise Foods": {
    contact: "Priya Rao",
    email: "priya@sunrisefoods.com",
    lastMessage:
      "Can we see the Oats storyboard v2 before Friday? The launch slides need it.",
    lastMessageAt: "2026-11-17T16:40:00",
    lastMessageChannel: "email",
    lastMessageDirection: "inbound",
  },
  "Kestrel Motors": {
    contact: "Omar Khalid",
    email: "omar@kestrelmotors.com",
    lastMessage: "Approved the EV launch budget — go ahead with the 60s cut.",
    lastMessageAt: "2026-11-14T11:05:00",
    lastMessageChannel: "email",
    lastMessageDirection: "inbound",
  },
  "Bloom Skincare": {
    contact: "Lila Chen",
    email: "lila@bloomskincare.com",
    lastMessage: "When will the men's campaign hero assets be ready?",
    lastMessageAt: "2026-11-19T09:20:00",
    lastMessageChannel: "slack",
    lastMessageDirection: "inbound",
  },
  "Northwind Telecom": {
    contact: "Dev Patel",
    email: "dev@northwindtel.com",
    lastMessage: "Please resend the contract — I never received it.",
    lastMessageAt: "2026-11-18T14:10:00",
    lastMessageChannel: "email",
    lastMessageDirection: "inbound",
  },
  "Halo Jewellers": {
    contact: "Elena Rossi",
    email: "elena@halojewellers.com",
    lastMessage: "Loved the bridal film — thank you!",
    lastMessageAt: "2026-11-15T17:30:00",
    lastMessageChannel: "email",
    lastMessageDirection: "inbound",
  },
};

export const clients: Client[] = baseClients.map((c) => ({
  ...c,
  ...clientInfo[c.name],
}));

export const clientSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const clientByName = (name: string) =>
  clients.find((c) => c.name === name);

export const clientBySlug = (slug: string) =>
  clients.find((c) => clientSlug(c.name) === decodeURIComponent(slug));

// ---- Derive work-item urgency / waiting-on flags ----
const isDate = (d: string) => !isNaN(new Date(d).getTime());
const today = new Date(TODAY);
today.setHours(0, 0, 0, 0);
const addDays = (d: Date, n: number) => {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
};
const threeDaysFromNow = addDays(today, 3);

export const workItems: WorkItemExtended[] = workItemsRaw.map((item) => {
  const due = new Date(item.due);
  due.setHours(0, 0, 0, 0);
  const overdue = isDate(item.due) && due < today;
  const dueToday = isDate(item.due) && due.getTime() === today.getTime();
  const dueSoon =
    !overdue && !dueToday && isDate(item.due) && due <= threeDaysFromNow;
  // Waiting on client when item is in client review / needs client feedback
  const waitingOnClient = item.status === "client_review";
  // Waiting on us when it's active work we own (todo/in_progress/blocked) and not done
  const waitingOnUs =
    !waitingOnClient &&
    item.status !== "done" &&
    (item.status === "todo" ||
      item.status === "in_progress" ||
      item.status === "blocked");
  return { ...item, overdue, dueToday, dueSoon, waitingOnClient, waitingOnUs };
});

export const peopleByInitials = Object.fromEntries(
  people.map((p) => [p.initials, p])
);

export const personName = (initials: string | undefined) => {
  if (!initials) return "—";
  return peopleByInitials[initials]?.name || initials;
};

// =====================================================================
// FINANCE
// =====================================================================
export const invoices: Invoice[] = [
  { id: "INV-001", client: "Sunrise Foods", amount: 12000, due: "2026-11-25", status: "sent", brand: "Sunrise Oats" },
  { id: "INV-002", client: "Kestrel Motors", amount: 24000, due: "2026-11-15", status: "overdue", brand: "Kestrel EV" },
  { id: "INV-003", client: "Bloom Skincare", amount: 8500, due: "2026-11-30", status: "sent", brand: "Bloom Glow" },
  { id: "INV-004", client: "Northwind Telecom", amount: 15000, due: "2026-11-20", status: "sent", brand: "Northwind 5G" },
  { id: "INV-005", client: "Halo Jewellers", amount: 6000, due: "2026-12-05", status: "draft", brand: "Halo Bridal" },
  { id: "INV-006", client: "Sunrise Foods", amount: 4200, due: "2026-11-10", status: "paid", brand: "Sunrise Chai" },
  { id: "INV-007", client: "Kestrel Motors", amount: 9800, due: "2026-12-01", status: "sent", brand: "Kestrel EV" },
  { id: "INV-008", client: "Bloom Skincare", amount: 3100, due: "2026-11-18", status: "paid", brand: "Bloom Men" },
];

export const bills: Bill[] = [
  { id: "BIL-001", vendor: "Stock footage library", amount: 450, due: "2026-11-22", status: "unpaid" },
  { id: "BIL-002", vendor: "Music licensing", amount: 320, due: "2026-11-25", status: "unpaid" },
  { id: "BIL-003", vendor: "Cloud render farm", amount: 890, due: "2026-11-30", status: "paid" },
  { id: "BIL-004", vendor: "Courier — hard drives", amount: 120, due: "2026-11-20", status: "unpaid" },
];

export const expenses: Expense[] = [
  { id: "EXP-001", client: "Sunrise Foods", category: "Travel", amount: 340, date: "2026-11-12", reimbursable: true },
  { id: "EXP-002", client: "Kestrel Motors", category: "Catering", amount: 180, date: "2026-11-14", reimbursable: true },
  { id: "EXP-003", client: "Bloom Skincare", category: "Props", amount: 220, date: "2026-11-16", reimbursable: false },
  { id: "EXP-004", client: "Northwind Telecom", category: "Travel", amount: 410, date: "2026-11-17", reimbursable: true },
];

export const financeSummary = {
  outstanding: invoices
    .filter((i) => i.status !== "paid")
    .reduce((s, i) => s + i.amount, 0),
  overdue: invoices
    .filter((i) => i.status === "overdue")
    .reduce((s, i) => s + i.amount, 0),
  dueToday: invoices.filter((i) => i.due === TODAY && i.status !== "paid").length,
  unpaidBills: bills.filter((b) => b.status === "unpaid").length,
};

// =====================================================================
// HIRING
// =====================================================================
export const candidates: Candidate[] = [
  {
    id: "CAND-001",
    name: "Aditi Sharma",
    role: "Senior Editor",
    client: "Bloom Skincare",
    stage: "interview",
    appliedAt: "2026-11-05",
    owner: "AK",
  },
  {
    id: "CAND-002",
    name: "Rohan Mehta",
    role: "Motion Designer",
    client: "Kestrel Motors",
    stage: "screening",
    appliedAt: "2026-11-08",
    owner: "NV",
  },
  {
    id: "CAND-003",
    name: "Sienna D'Souza",
    role: "Producer",
    client: null,
    stage: "offer",
    appliedAt: "2026-10-28",
    owner: "RM",
  },
  {
    id: "CAND-004",
    name: "Tariq Ali",
    role: "Copywriter",
    client: "Sunrise Foods",
    stage: "applied",
    appliedAt: "2026-11-15",
    owner: "MK",
  },
  {
    id: "CAND-005",
    name: "Fatima Noor",
    role: "Designer",
    client: "Halo Jewellers",
    stage: "interview",
    appliedAt: "2026-11-10",
    owner: "NV",
  },
];

export const jobOpenings: JobOpening[] = [
  { id: "JOB-001", title: "Senior Editor", department: "Post Production", status: "open", owner: "RM" },
  { id: "JOB-002", title: "Motion Designer", department: "Creative", status: "open", owner: "NV" },
  { id: "JOB-003", title: "Producer", department: "Production", status: "filled", owner: "RM" },
  { id: "JOB-004", title: "Copywriter", department: "Creative", status: "open", owner: "AK" },
];

export const hiringSummary = {
  openRoles: jobOpenings.filter((j) => j.status === "open").length,
  inInterview: candidates.filter((c) => c.stage === "interview").length,
  offersOut: candidates.filter((c) => c.stage === "offer").length,
};

// =====================================================================
// SALES
// =====================================================================
export const leads: Lead[] = [
  { id: "L-001", company: "Velvet & Vine", contact: "Mira Kapoor", stage: "qualified", value: 18000, expectedClose: "2026-12-05", owner: "AK" },
  { id: "L-002", company: "Pulse Fitness", contact: "Derek Lin", stage: "proposal", value: 32000, expectedClose: "2026-11-28", owner: "AK" },
  { id: "L-003", company: "Cloud Nine Travel", contact: "Samira Joshi", stage: "negotiation", value: 45000, expectedClose: "2026-12-10", owner: "AK" },
  { id: "L-004", company: "Mint Books", contact: "Leo Grant", stage: "prospect", value: 9000, expectedClose: "2026-12-15", owner: "AK" },
  { id: "L-005", company: "Redwood Auto", contact: "Nina Choi", stage: "won", value: 52000, expectedClose: "2026-11-05", owner: "AK" },
];

export const salesSummary = {
  pipeline: leads
    .filter((l) => l.stage !== "won" && l.stage !== "lost")
    .reduce((s, l) => s + l.value, 0),
  expectedThisMonth: leads
    .filter(
      (l) =>
        l.expectedClose >= "2026-11-01" &&
        l.expectedClose <= "2026-11-30" &&
        l.stage !== "won" &&
        l.stage !== "lost"
    )
    .reduce((s, l) => s + l.value, 0),
  wonThisMonth: leads
    .filter((l) => l.stage === "won" && l.expectedClose >= "2026-11-01")
    .reduce((s, l) => s + l.value, 0),
};

// =====================================================================
// COMMUNICATIONS (client messages)
// =====================================================================
export const communications: Communication[] = [
  {
    id: "C-001",
    client: "Sunrise Foods",
    channel: "email",
    direction: "inbound",
    snippet:
      "Can we see the Oats storyboard v2 before Friday? The launch slides need it.",
    at: "2026-11-17T16:40:00",
  },
  {
    id: "C-002",
    client: "Sunrise Foods",
    channel: "email",
    direction: "outbound",
    snippet: "Storyboard v2 is with the team — we'll share a PDF by Thursday EOD.",
    at: "2026-11-18T09:15:00",
  },
  {
    id: "C-003",
    client: "Kestrel Motors",
    channel: "email",
    direction: "inbound",
    snippet: "Approved the EV launch budget — go ahead with the 60s cut.",
    at: "2026-11-14T11:05:00",
  },
  {
    id: "C-004",
    client: "Bloom Skincare",
    channel: "slack",
    direction: "inbound",
    snippet: "When will the men's campaign hero assets be ready?",
    at: "2026-11-19T09:20:00",
  },
  {
    id: "C-005",
    client: "Northwind Telecom",
    channel: "email",
    direction: "inbound",
    snippet: "Please resend the contract — I never received it.",
    at: "2026-11-18T14:10:00",
  },
  {
    id: "C-006",
    client: "Halo Jewellers",
    channel: "email",
    direction: "inbound",
    snippet: "Loved the bridal film — thank you!",
    at: "2026-11-15T17:30:00",
  },
  {
    id: "C-007",
    client: "Northwind Telecom",
    channel: "call",
    direction: "outbound",
    snippet: "Left voicemail confirming the offline cut delivery date.",
    at: "2026-11-16T10:00:00",
  },
];

export const lastCommunicationByClient = (client: string) =>
  communications
    .filter((c) => c.client === client)
    .sort((a, b) => (b.at > a.at ? 1 : -1))
    .pop();

// Roles: which parts each role sees
export type Role = "editor" | "account" | "finance" | "recruiter" | "sales";
export const ROLE_LABELS: Record<Role, string> = {
  editor: "Editor",
  account: "Account Manager",
  finance: "Finance",
  recruiter: "Recruiter",
  sales: "Sales",
};

export const ROLE_PARTS: Record<Role, string[]> = {
  editor: ["projects", "clients"],
  account: ["projects", "clients", "sales"],
  finance: ["finance", "clients"],
  recruiter: ["hiring", "clients"],
  sales: ["sales", "clients"],
};

export const PART_LABELS: Record<string, string> = {
  projects: "Projects",
  clients: "Clients",
  finance: "Finance",
  hiring: "Hiring",
  sales: "Sales",
};

export const PART_PATHS: Record<string, string> = {
  projects: "/projects",
  clients: "/clients",
  finance: "/finance",
  hiring: "/hiring",
  sales: "/sales",
};

export const ALL_PARTS = ["projects", "clients", "finance", "hiring", "sales"];
