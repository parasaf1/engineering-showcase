import type { Metadata } from "next"; import { CaseStudy, type CaseStudyContent } from "@/components/case-study"; import { loadProjectData } from "@/lib/projects";
export const metadata: Metadata = {
  title: "LearnAva Case Study",
  description: "A cross-stack Flutter and FastAPI learning-product engineering case study.",
  alternates: {
    canonical: "/projects/lernava", languages: { en: "/projects/lernava", de: "/de/projects/lernava" },
  },
  openGraph: {
    type: "website",
    url: "/projects/lernava",
    title: "LearnAva Case Study — Parsa Afshar Fard",
    description: "A cross-stack Flutter and FastAPI learning-product engineering case study.",
    siteName: "Parsa Afshar Fard — Engineering Portfolio",
  },
};
const content: CaseStudyContent = {
  name: "LearnAva", descriptor: "A real cross-stack learning product spanning client development, API services, protected media, progress-oriented workflows, and AI-assisted practice.", role: "Product builder and cross-stack engineerâ€”shaping requirements, architecture, implementation tasks, integration, debugging, and validation.",
  overview: "LearnAva is a Persian-first German-learning and exam-preparation product. The work joins a Flutter client to modular FastAPI services and uses AI-assisted capabilities inside learner workflows rather than as a standalone demo.",
  goal: "Create a useful learning experience that can support identity, speaking practice, exam preparation, learner-safe generated media, and progress-oriented interactions across a maintainable client/service boundary.",
  built: ["Flutter flows for onboarding, authentication, speaking practice, and exam preparation.", "FastAPI modules for identity, billing, speaking conversations, and exam-preparation packs.", "Authenticated REST integration between the learner client and backend services.", "Protected learner audio delivery, multi-speaker exam audio, and quality-gated generation workflows.", "Containerized local development and iterative Git/GitHub delivery."],
  architecture: ["Feature-oriented Flutter client with shared networking, configuration, and theme foundations.", "Modular FastAPI application with presentation, application, domain, and infrastructure boundaries where the feature warrants them.", "Persistent product services behind authenticated API routes, with external AI/media providers isolated behind gateways."],
  technology: ["Flutter", "Dart", "Python", "FastAPI", "REST/JSON", "Docker Compose", "Automated tests", "LLM/media integration"],
  challenges: ["Keeping client and backend behavior aligned while both evolve.", "Delivering generated audio only to the authorized learner and rejecting media that fails quality checks.", "Turning exam requirements into reusable, testable workflows across several formats.", "Debugging failures that cross UI, networking, service, persistence, and provider boundaries."],
  decisions: ["Organize features around product capabilities instead of one large application layer.", "Treat generated media as a verified artifact with quality gates, not an assumed-success provider response.", "Keep learner delivery protected by ownership checks and authenticated client calls.", "Use AI-assisted implementation as an accelerator while retaining explicit review, tests, and product decisions."],
  testing: ["API tests cover identity/session flows, speaking conversations, exam packs, billing contracts, and health behavior.", "Ownership tests verify that exam audio is delivered only to the relevant learner attempt.", "Audio generation tests cover rejection, feedback-driven regeneration, and failure after quality attempts are exhausted.", "Flutter tests and end-to-end debugging validate the client/service integration."],
  skills: ["Flutter product development", "Python/FastAPI backend engineering", "Authentication and API integration", "Protected media delivery", "Automated testing and debugging", "Cross-stack product execution"],
  focus: "Strengthening exam-oriented learning workflows, media quality, and the reliability of the full learner journey from client interaction through service response.",
  interview: ["A selected learner flow and its client/service interaction.", "How the feature modules and API boundaries are organized.", "A sanitized debugging or test example involving protected audio or generated media.", "The trade-offs behind AI-assisted workflows inside a real product."],
  sourceAccess: "The implementation remains private to protect product IP, prompts, content, user data, and reusable business logic. I can provide a live walkthrough, screen sharing, architecture discussion, and narrowly scoped sanitized excerpts during an interview."
};
export default function Page() { return <CaseStudy content={content} status={loadProjectData("lernava")} />; }
