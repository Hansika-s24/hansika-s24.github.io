// Facts come from each repo's README, the previous site and the résumé.
// Don't add numbers here that can't be pointed to in one of those.

export type Stat = { label: string; value: string };
export type Link = { label: string; href: string };

export type CaseStudy = {
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  award?: string;
  role?: string;
  stats: Stat[];
  stack: string[];
  problem: string;
  approach: string[];
  result: string[];
  security: string;
  links: Link[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "fludd",
    name: "Fludd",
    kicker: "Full-stack · Live product",
    tagline: "A flood report card for any address near USF.",
    award: "Best Overall · HackJam '26",
    role: "Built with Harshith in one day at HackJam '26 (SHPE USF / MLH), Nov 21, 2026. My part: the flood depth model, the grading rules and thresholds, the validation against Hurricane Milton, the data pipeline, the API routes and the Supabase backend.",
    stats: [
      { label: "Stack", value: "Next.js · TS · Supabase" },
      { label: "Tests", value: "450+ web · 70 pipeline" },
      { label: "Scale", value: "8,612 bowls · 9,064 roads" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "MapLibre GL", "Python", "NumPy", "Vitest", "Playwright", "Vercel"],
    problem:
      "The official flood map tells you which zone a building is in, not what happens at its door. Two homes on the same street, in the same zone, can flood very differently.",
    approach: [
      "**Bowl-and-spill depth model** on 3 m lidar: it fills low ground bowl by bowl and spills into the next, the way the University Area flooded in Hurricane Milton. Pump stations are objects you can switch off.",
      "**Letter grade** from the smallest storm that puts 6 in or more of water at the building. Caps for pump dependence, deep water at the floor and Milton damage within 100 m can only lower it.",
      "**Time-aware routing** over the real OpenStreetMap road graph, in a web worker: each road segment closes at its own hour for a car, a truck and a fire engine.",
      "**Next.js App Router** with API routes and **Supabase** (Postgres, storage, auth) for photo reports, hosted on Vercel.",
    ],
    result: [
      "Checked against Hurricane Milton without tuning to it: the model puts water at **286 of 547** county flood-damage points (52.3%), including **136 of the 207** outside FEMA's high-risk zones.",
      "**Best Overall** at HackJam '26. Live at fludd.app with guided demos.",
    ],
    security:
      "Home, car spot and insurance details stay in the browser and are never sent to the server. Reports carry no identity and photos are stripped of metadata. Every Gemini answer is checked so it can't add numbers the model didn't give it, and the app still works with the model off.",
    links: [
      { label: "Live · fludd.app", href: "https://fludd.app" },
      { label: "Source", href: "https://github.com/Hansika-s24/Fludd" },
    ],
  },
  {
    slug: "cloudsentinel",
    name: "CloudSentinel",
    kicker: "Full-stack · Cloud security",
    tagline: "AWS security posture & access-control scanner.",
    stats: [
      { label: "Stack", value: "FastAPI · React · TS" },
      { label: "Tests", value: "58 · pytest + moto" },
      { label: "Scale", value: "14 checks · IAM, S3, EC2" },
    ],
    stack: ["Python", "boto3", "FastAPI", "React", "TypeScript", "pytest", "moto"],
    problem:
      "Risky AWS settings, like console users without MFA, public buckets or SSH open to the world, are easy to miss when you check an account by hand.",
    approach: [
      "**14 checks across IAM, S3 and EC2**: console users without MFA, root MFA, AdministratorAccess on users, stale access keys, public buckets and ACLs, missing encryption, and SSH/RDP or all ports open to 0.0.0.0/0.",
      "**Severity-weighted 0–100 risk score** with A–F grades to decide what to fix first, and per-finding AWS CLI remediation.",
      "**FastAPI service** with alerting and JSON, CSV and HTML reports, plus a **React dashboard**.",
    ],
    result: [
      "**58 tests against moto-mocked AWS APIs**, so every check and collector runs offline, without cloud credentials.",
    ],
    security:
      "The test suite never needs real AWS credentials: every collector runs against mocked services. Each finding ships with the exact CLI command to fix it.",
    links: [{ label: "Source", href: "https://github.com/Hansika-s24/CloudSentinel" }],
  },
  {
    slug: "sentinelxdr",
    name: "SentinelXDR",
    kicker: "Backend · Distributed systems",
    tagline: "Distributed, event-driven detection & response platform.",
    stats: [
      { label: "Stack", value: "FastAPI · Redis · Postgres" },
      { label: "Tests", value: "~100 + ATT&CK harness" },
      { label: "Scale", value: "9 services · 4 sensors" },
    ],
    stack: ["Python", "FastAPI", "Redis Streams", "PostgreSQL", "asyncio", "Docker", "GitHub Actions"],
    problem:
      "Security telemetry arrives from many sensors in different shapes, and a pipeline that loses events when one service crashes can miss an attack.",
    approach: [
      "**9 independently deployable services** (ingest → normalize → enrich → correlate → respond) linked by Redis Streams consumer groups: a stage can crash mid-batch and another replica reprocesses the unacknowledged events.",
      "Normalizes **Suricata, Sysmon, Zeek and Wazuh** telemetry into one schema. A threat-intel service over **7 providers** adds caching, per-provider rate limits and exponential backoff.",
      "**JWT-authenticated API gateway** in front of the services.",
    ],
    result: [
      "CI runs lint and **~100 tests** in a per-service matrix.",
      "A **detection-as-code harness** proves ATT&CK techniques are caught end to end against a live Suricata sensor in Docker.",
    ],
    security:
      "Response playbooks are safe by default: destructive actions are off and dry-run mode is on, and every action is written to a persistent audit trail.",
    links: [{ label: "Source", href: "https://github.com/Hansika-s24/SentinelXDR" }],
  },
];

export type SmallProject = {
  name: string;
  badge?: string;
  description: string;
  tags: string[];
  href?: string;
};

export const moreProjects: SmallProject[] = [
  {
    name: "Sensory",
    badge: "Best UI/UX for Accessibility · Hackabull VII",
    description:
      "AI accessibility navigation app built in a weekend: sensory-aware routing, multilingual sign recognition with Gemini, and voice guidance with ElevenLabs.",
    tags: ["Gemini", "ElevenLabs", "Geospatial"],
  },
  {
    name: "Network Traffic Anomaly Detector",
    description:
      "Live and pcap capture with flow aggregation and 19 flow features, scored against a learned baseline with z-score, IQR and Isolation Forest. Emits JSONL/CSV alerts.",
    tags: ["Python", "Scapy", "scikit-learn"],
    href: "https://github.com/Hansika-s24/netanamoly",
  },
  {
    name: "AI Security & Compliance Auditor",
    description:
      "Flask REST API that uses an LLM for context-aware config analysis, with output guardrails, and a React dashboard for GDPR, SOC 2, HIPAA and PCI DSS checks with structured remediation.",
    tags: ["Flask", "LLM API", "React", "GRC"],
  },
  {
    name: "Mystego",
    description:
      "Steganography system pairing AES-256 encryption with digital watermarking, using spatial- and frequency-domain techniques to protect confidentiality and integrity.",
    tags: ["Java", "AES-256", "Cryptography"],
    href: "https://github.com/Hansika-s24/Mystego",
  },
  {
    name: "PoisonTap Simulation",
    badge: "Lab · research",
    description:
      "Controlled Raspberry Pi lab studying insider threats (cookie siphoning, internal enumeration, session hijacking, persistence) to understand trust-boundary violations.",
    tags: ["Raspberry Pi", "Python", "Networking"],
  },
  {
    name: "ARP Spoofing & Keylogger Labs",
    badge: "Lab · offensive basics",
    description:
      "Early offensive-tooling studies in Python, built in an isolated lab to understand what endpoint and network detections must catch.",
    tags: ["Python", "Scapy", "MITM"],
    href: "https://github.com/Hansika-s24/arpspoofing",
  },
];
