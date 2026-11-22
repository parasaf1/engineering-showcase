import type { Metadata } from "next"; import { CaseStudy, type CaseStudyContent } from "@/components/case-study"; import { loadProjectData } from "@/lib/projects";
export const metadata: Metadata = {
  title: "AI Company / Extera Case Study",
  description: "A governed multi-agent AI platform architecture and engineering case study.",
  alternates: {
    canonical: "/projects/ai-company", languages: { en: "/projects/ai-company", de: "/de/projects/ai-company" },
  },
  openGraph: {
    type: "website",
    url: "/projects/ai-company",
    title: "AI Company / Extera Case Study — Parsa Afshar Fard",
    description: "A governed multi-agent AI platform architecture and engineering case study.",
    siteName: "Parsa Afshar Fard — Engineering Portfolio",
  },
};
const content: CaseStudyContent = {
  name: "AI Company / Extera", descriptor: "A multi-agent AI platform designed around controlled execution, provider routing, persistent state, approvals, memory boundaries, and verifiable outcomes.", role: "System designer and implementing engineerâ€”decomposing the platform, defining boundaries, implementing runtime capabilities, and validating integration behavior.",
  overview: "AI Company / Extera explores what is required to move from isolated AI prompts to an operating platform: specialized agents, policy-owned routing, execution coordination, durable task state, approval gates, context isolation, events, and recovery.",
  goal: "Coordinate AI-assisted work across multiple product contexts without losing control of execution, state, security boundaries, or the ability to explain what happened.",
  built: ["A supervisor and agent registry with capability-oriented task intake.", "A model-policy router with direct and agent lanes, escalation rules, and output validation.", "Execution coordination with isolated workspaces, node-scoped tokens, retries, and result persistence.", "Persistent tasks, approvals, audit/usage concepts, recovery paths, and event publication.", "Memory interfaces and adapters designed to keep context scoped to the work that owns it.", "Local, opt-in microphone capture and Persian-specialized speech-to-text tested on Windows; latency remains an active engineering constraint."],
  architecture: ["Supervision and task intake select capabilities without embedding provider choice in every caller.", "The runtime owns durable workflow state, approvals, recovery, and coordination.", "The execution layer isolates worker activity and verifies results before they are accepted.", "Routing, provider, memory, browser, and event capabilities remain separable integrations."],
  technology: ["Python", "JavaScript", "LLM provider APIs", "Policy routing", "Persistent JSON state", "Event bus", "CLI tooling", "Automated tests"],
  challenges: ["Giving agents enough autonomy to be useful without making execution ungoverned.", "Keeping model/provider selection policy-owned and observable across escalation paths.", "Persisting and recovering multi-step work without mixing project or customer context.", "Verifying execution results and mapping adapter/provider failure into stable runtime behavior."],
  decisions: ["Separate task intent, routing policy, and provider execution so each can change independently.", "Require approval and scoped authorization at privileged execution boundaries.", "Persist workflow state atomically and design explicit recovery/resume paths.", "Use events and structured attempt records as the foundation for auditability and future observability."],
  testing: ["Tests cover agent registry behavior, task intake, execution coordination, retry policy, recovery, routing contracts, adapters, memory, events, and browser capability boundaries.", "Authentication and provider failures are mapped to explicit result states.", "Routing tests verify policy ownership, forward escalation, timeouts, and compatibility behavior.", "Execution tests exercise context propagation, scoped tokens, isolated workspaces, and persisted results."],
  skills: ["Multi-agent system architecture", "Python runtime engineering", "Provider/model routing", "Approval-gated execution", "Persistent workflow state", "Testing and failure design"],
  focus: "Phase 14 SEVERUS owner acceptance: Persian speech recognition and free-model inference tested on Windows; source-grounded conversation, governed missions and spoken response remain release gates.",
  interview: ["A high-level platform walkthrough from task intake to verified execution.", "The routing-policy and escalation model without exposing private provider configuration.", "How approvals, scoped execution, persistence, and recovery fit together.", "A safe demo task or sanitized test-driven failure scenario."],
  sourceAccess: "Source, internal agent instructions, prompts, private memory, credentials, customer context, and reusable operating logic remain private. I can demonstrate the architecture, selected safe runtime behavior, and sanitized evidence during an interview."
};
export default function Page() { return <CaseStudy content={content} status={loadProjectData("ai-company")} />; }
