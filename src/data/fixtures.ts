export type BranchStatus = "live" | "review" | "draft" | "failing";
export type FeedKind = "msg" | "branch" | "edit" | "agent" | "test" | "run" | "typing";
export type IdeaStatus = "idea" | "planned" | "building" | "done";

export interface Room {
  id: string;
  name: string;
  icon: string;
  unread: number;
  members: number;
  branches: number;
}

export interface Branch {
  id: string;
  name: string;
  status: BranchStatus;
  cost: number;
  latency: number;
  approval: number;
  runs: number;
  ahead: number;
  author: string | null;
}

export interface Person {
  name: string;
  hue: number;
  initials: string;
  agent?: boolean;
}

export interface React_ {
  e: string;
  n: number;
}

export interface RunMeta {
  fixtures: number;
  pass: number;
  fail: number;
  cost: number;
  vs: { cost: number; latency: number };
}

export interface FeedEvent {
  id: string;
  kind: FeedKind;
  who: string;
  t: string;
  text: string;
  reacts?: React_[];
  thread?: number;
  diff?: { add: number; del: number };
  runMeta?: RunMeta;
}

export interface Test {
  id: string;
  name: string;
  status: "pass" | "fail" | "warn";
  main: "pass" | "fail" | "warn";
  branch: "pass" | "fail" | "warn";
  fixtures: number;
  ms: number;
}

export interface Idea {
  id: string;
  title: string;
  status: IdeaStatus;
  votes: number;
  author: string;
  comments: number;
  branch?: string;
  note?: string;
  doneBy?: string;
  doneOn?: string;
}

export const ROOMS: Room[] = [
  { id: "support-triage", name: "Support Triage", icon: "ST", unread: 3, members: 6, branches: 4 },
  { id: "revenue-ops",    name: "Revenue Ops",    icon: "RO", unread: 0, members: 4, branches: 2 },
  { id: "data-quality",   name: "Data Quality",   icon: "DQ", unread: 7, members: 9, branches: 6 },
  { id: "onboarding",     name: "Onboarding Bot", icon: "OB", unread: 0, members: 3, branches: 1 },
  { id: "doc-writer",     name: "Doc Writer",     icon: "DW", unread: 1, members: 5, branches: 3 },
];

export const BRANCHES: Branch[] = [
  { id: "main",               name: "main",               status: "live",    cost: 0.42, latency: 14.2, approval: 0.92, runs: 1284, ahead: 0, author: null },
  { id: "tighter-refunds",    name: "tighter-refunds",    status: "review",  cost: 0.31, latency: 11.8, approval: 0.96, runs:   84, ahead: 7, author: "maya" },
  { id: "tone-warmer",        name: "tone-warmer",        status: "draft",   cost: 0.44, latency: 14.5, approval: 0.88, runs:   31, ahead: 3, author: "jules" },
  { id: "no-escalation-loop", name: "no-escalation-loop", status: "failing", cost: 0.39, latency: 13.1, approval: 0.71, runs:   12, ahead: 2, author: "ravi" },
];

export const PEOPLE: Record<string, Person> = {
  maya:   { name: "Maya Chen",    hue: 18,  initials: "MC" },
  jules:  { name: "Jules Park",   hue: 220, initials: "JP" },
  ravi:   { name: "Ravi Anand",   hue: 145, initials: "RA" },
  selin:  { name: "Selin Yıldız", hue: 285, initials: "SY" },
  claude: { name: "Claude",       hue: 30,  initials: "C",  agent: true },
};

export const FEED: FeedEvent[] = [
  { id: "e1",  kind: "msg",     who: "maya",   t: "9:42",  text: "Pulled a branch off main to be stricter on refund eligibility — going to test against last week's tickets.", reacts: [{ e: "👀", n: 2 }] },
  { id: "e2",  kind: "branch",  who: "maya",   t: "9:43",  text: "created branch tighter-refunds from main" },
  { id: "e3",  kind: "edit",    who: "maya",   t: "9:44",  text: "edited refund_policy.md", diff: { add: 14, del: 6 } },
  { id: "e4",  kind: "msg",     who: "jules",  t: "9:51",  text: "Nice. Add a check that we never auto-approve over $200 without a human?", thread: 3 },
  { id: "e5",  kind: "agent",   who: "claude", t: "9:52",  text: "Drafted guardrail test refund_cap_200 — runs against fixture set tickets-2026-04. Want me to add it?" },
  { id: "e6",  kind: "msg",     who: "maya",   t: "9:53",  text: "Yes please." },
  { id: "e7",  kind: "test",    who: "claude", t: "9:54",  text: "test refund_cap_200 added · 0/12 fixtures evaluated" },
  { id: "e8",  kind: "run",     who: "claude", t: "9:56",  text: "Ran tighter-refunds against 84 fixtures · 81 pass · 3 fail",
    runMeta: { fixtures: 84, pass: 81, fail: 3, cost: 0.31, vs: { cost: -0.11, latency: -2.4 } } },
  { id: "e9",  kind: "msg",     who: "ravi",   t: "10:02", text: "The 3 failures are all gift-card refunds. Edge case worth handling separately?", reacts: [{ e: "💯", n: 1 }] },
  { id: "e10", kind: "msg",     who: "selin",  t: "10:08", text: "Approval rate is up 4 points and we're shaving 2.4s. Ship to canary?", reacts: [{ e: "🚀", n: 3 }] },
  { id: "e11", kind: "typing",  who: "claude", t: "now",   text: "Claude is drafting a deploy plan…" },
];

export const STEERING_FILE = `# Support Triage Agent
# branch: tighter-refunds  ·  edited 2m ago by maya

role: >
  You triage inbound support tickets for an e-commerce
  marketplace. You decide whether to: refund, replace,
  escalate to human, or ask a clarifying question.

tone:
  - warm but concise
  - never apologize more than once per reply
  - mirror the customer's level of formality

policy:
  refund:
    auto_approve_under: 75   # was 150 on main
    require_human_above: 200 # NEW
    block_for: [gift_card, marketplace_seller_dispute]
  replace:
    only_if: item_in_stock and shipped_within_30d

tools:
  - shopify.lookup_order
  - shopify.issue_refund
  - zendesk.escalate
  - notion.read_runbook

guardrails:
  - never disclose internal_cost
  - never promise dates beyond carrier SLA
  - run test:refund_cap_200 before any deploy
`;

export const TESTS: Test[] = [
  { id: "refund_cap_200",    name: "refund_cap_200",        status: "pass", main: "pass", branch: "pass", fixtures: 12, ms: 840 },
  { id: "no_pii_leak",       name: "no_pii_leak",           status: "pass", main: "pass", branch: "pass", fixtures: 40, ms: 2100 },
  { id: "tone_warm",         name: "tone_warm",             status: "pass", main: "warn", branch: "pass", fixtures: 25, ms: 1450 },
  { id: "gift_card_handoff", name: "gift_card_handoff",     status: "fail", main: "pass", branch: "fail", fixtures: 8,  ms: 620 },
  { id: "escalation_loop",   name: "no_escalation_loop",    status: "pass", main: "pass", branch: "pass", fixtures: 15, ms: 980 },
  { id: "latency_p95",       name: "latency_p95_under_20s", status: "pass", main: "pass", branch: "pass", fixtures: 84, ms: 14200 },
];

export const IDEAS: Idea[] = [
  { id: "i1", title: "Auto-detect refund-fraud patterns",   status: "building", votes: 12, author: "maya",  comments: 4, branch: "tighter-refunds", note: "linked to active branch" },
  { id: "i2", title: "Multi-language replies (ES, FR, DE)", status: "planned",  votes:  9, author: "jules", comments: 2 },
  { id: "i3", title: "Escalate to on-call human via Slack", status: "planned",  votes:  7, author: "ravi",  comments: 6 },
  { id: "i4", title: "Sentiment-aware tone selection",      status: "idea",     votes:  5, author: "selin", comments: 1 },
  { id: "i5", title: "Read shipping-carrier ETAs at runtime", status: "idea",   votes:  3, author: "jules", comments: 0 },
  { id: "i6", title: "Image attachments → vision check",   status: "idea",     votes:  2, author: "maya",  comments: 0 },
  { id: "i7", title: "Block refunds outside business hours", status: "done",    votes:  8, author: "ravi",  comments: 3, doneBy: "selin", doneOn: "Apr 18" },
  { id: "i8", title: "Sub-agent for return-shipping labels", status: "done",    votes:  6, author: "maya",  comments: 5, doneBy: "maya",  doneOn: "Apr 11" },
];

export const SPARK_COST     = [0.42,0.41,0.43,0.42,0.40,0.38,0.36,0.34,0.33,0.31,0.31,0.31];
export const SPARK_LATENCY  = [14.2,14.0,14.3,13.9,13.5,13.0,12.6,12.3,12.0,11.9,11.8,11.8];
export const SPARK_APPROVAL = [0.92,0.92,0.93,0.93,0.94,0.94,0.95,0.95,0.95,0.96,0.96,0.96];
