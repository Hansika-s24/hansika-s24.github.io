export type Job = {
  title: string;
  org: string;
  when: string;
  where: string;
  kind: string;
  current?: boolean;
  points: string[];
  tags?: string[];
};

// Newest first. Dates are from the résumé and previous site; leave `when`
// as a label (not a date) where no dates are known.
export const experience: Job[] = [
  {
    title: "Student Assistant",
    org: "USF Student Accessibility Services",
    when: "Aug 2025 — Present",
    where: "Tampa, FL",
    kind: "Part-time",
    current: true,
    points: [
      "Administer exams, keep accurate records, and coordinate with faculty and students while handling confidential information under **FERPA** requirements.",
    ],
  },
  {
    title: "AI Security Research Assistant",
    org: "University of South Florida",
    when: "Volunteer",
    where: "Tampa, FL",
    kind: "Research",
    points: [
      "Worked on **LLM-based security automation** workflows to detect vulnerabilities and misconfigurations in IoT environments.",
      "Studied **prompt injection, data leakage and model misuse** risks, and applied ML to security telemetry to surface adversarial patterns.",
    ],
    tags: ["LLM security", "Prompt injection", "IoT", "ML"],
  },
  {
    title: "Cyber Security Intern",
    org: "Indian Space Research Organisation (ISRO)",
    when: "Jan 2025 — Jul 2025",
    where: "India",
    kind: "Internship",
    points: [
      "Built a Python **ML network-intrusion classifier** end to end (data prep, feature engineering, training, evaluation), reaching **92% accuracy** on the UNSW-NB15 benchmark for malicious vs. benign traffic.",
      "Built a Python **security-metrics dashboard** and applied statistical analysis to flag anomalous traffic consistent with **lateral movement and insider threats**.",
    ],
    tags: ["Python", "scikit-learn", "UNSW-NB15", "Anomaly detection"],
  },
  {
    title: "Vice President & Mentor",
    org: "Cybersecurity Club, Sreenidhi Institute",
    when: "Mar 2024 — May 2025",
    where: "Hyderabad, India",
    kind: "Leadership",
    points: [
      "Ran hands-on technical training for **100+ students** and mentored student teams through security projects.",
      "Organized industry workshops with working security professionals.",
    ],
  },
  {
    title: "Security Analyst Intern",
    org: "Supraja Technologies",
    when: "Oct 2023 — Dec 2023",
    where: "India",
    kind: "Internship",
    points: [
      "Assessed **15+ web applications** and documented **50+ vulnerabilities** (SQL injection, XSS) with reproduction steps and remediation guidance.",
      "Retested fixes alongside developers before release to confirm each issue was closed.",
    ],
    tags: ["OWASP Top 10", "Burp Suite", "SQLMap", "OWASP ZAP"],
  },
];
