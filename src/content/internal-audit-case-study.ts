// Written from the internship journal. Finding counts, customer names, document
// numbers, and real screens are left out on purpose: the repository is private.

export const caseStudy = {
  path: "/projects/internal-audit",
  title: "Internal Audit Management System",
  type: "Case study · Internship",
  lead: "How a factory's internal audits moved from Excel files, printed checklists, and manual signatures into one web application, and what changed once auditors used it for real.",
  facts: [
    { label: "Role", value: "Full-Stack Developer Intern" },
    { label: "Company", value: "PT G-TEKT Indonesia Manufacturing" },
    { label: "Timeline", value: "Design from September 2026, in production since November 2026" },
    { label: "Worked with", value: "My supervisor, who also developed the module, and the internal audit team" },
  ],
  stack: ["NestJS", "Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zod", "TanStack Query"],
  problem: [
    "The company audits itself every fiscal year against three standards: IATF 16949 for automotive quality, ISO 14001 for the environment, and ISO 45001 for occupational safety. The work was spread across Excel files, paper checklists, and manual signatures.",
    "The process had never been written down as one system flow, and each party pictured it a little differently. Last year's findings sat in a separate archive, so auditors had no direct way to check whether an old problem had really been fixed.",
  ],
  role: [
    "Turned the audit procedure into a workflow and a database design together with my supervisor and the audit team, over several rounds of review.",
    "Built the audit plan, the audit checklist, the dashboards, the summary report, and a large part of the findings workflow, on both the backend and the frontend.",
    "Tested the whole flow by signing in as each role, from auditor to final approver, until a finding could be closed.",
    "Prepared the demo and training data for the rollout, then supported users on site during the first five-day audit.",
  ],
  roleNote: "My supervisor built other parts of the module, including the external audit import, the email reminders, and the protection against two people editing the same row.",
  workflow: [
    { title: "Plan", who: "Admin, Lead Auditor", text: "Set the sections, schedule, auditors, and checklists. The system checks each auditor's competence and stops auditors from auditing their own section." },
    { title: "Audit", who: "Auditors", text: "Answer every clause with Yes, No, or N/A and attach evidence. Answers are saved while they work." },
    { title: "Lock", who: "Lead Auditor", text: "Review and lock the checklist. Every No becomes a finding automatically." },
    { title: "Respond", who: "Responsible section", text: "Record the root cause, the correction, and the corrective action with its target date." },
    { title: "Approve", who: "Five stages", text: "Checker, Section Head, Auditor, Lead Auditor, then Management Representative. A single item can be returned without rejecting the rest." },
    { title: "Close", who: "Management Representative", text: "The finding is closed and stays available for next year's audit." },
  ],
  decisions: [
    {
      title: "One finding per clause",
      context: "One problem can touch several check items, and auditors also ask questions that are not on the list.",
      choice: "Each clause is one row and raises at most one finding. Extra questions go into their own field instead of a duplicated clause. We settled this with the audit team before coding.",
      result: "Reports stay consistent per clause, and the extra questions are kept as input for evaluating auditors.",
    },
    {
      title: "Autosave instead of a Save button",
      context: "Auditors work on tablets, walk between areas, and forget to save. They also need to pause at any moment.",
      choice: "A selected answer is saved at once and typed text shortly after typing stops, queued per row. Completeness is checked only when the audit ends, with the reason shown on each row.",
      result: "This writes to the database more often, which is a small cost for the number of auditors working at once.",
    },
    {
      title: "Let the database accept an unfinished No",
      context: "While testing, I found that evidence disappeared after a refresh. A database constraint required a classification for every No, so autosave held the answer back until one was chosen.",
      choice: "I made the constraint one-directional. Finding details may exist only on a No, but a No may still be incomplete.",
      result: "Nothing typed is lost, and a finding still cannot be issued without a classification, because ending and locking the audit enforce it.",
    },
    {
      title: "Approval state from status and history",
      context: "A checker is anyone at the right level in a section, not a fixed list of names. The approval engine shared by other modules could not express that.",
      choice: "The module keeps its own status and approval log, so an engine that other modules depend on stayed untouched.",
      result: "Later we could show who rejected an item by reading the log, without changing the schema.",
    },
  ],
  liveUse: [
    { title: "Evidence was slow to attach", text: "Auditors could add only one file at a time and had to save screenshots first. I added multiple files, drag and drop, and pasting a screenshot straight into the row." },
    { title: "Pause looked like an error", text: "Pausing warned about incomplete rows, which confused people who only wanted a break. Pause now always works, and the check runs when the audit ends." },
    { title: "Two auditors, two different views", text: "The mark that an old finding had been verified was first kept in the browser, so a second auditor could not see it. It moved to the database, and an audit cannot end while old findings are still unverified." },
  ],
  outcome: [
    "Released to production in early November 2026, about four weeks after the first line of code and two weeks of design before that.",
    "Used the following week for a real five-day internal audit. Its findings are answered and approved in the system.",
    "Earlier audit archives were imported after a release rehearsal on a copy of the production database, so trends and last year's findings are in the same place.",
  ],
  lessons: [
    "Agree on terms and decision points before drawing the details. The workflow changed almost daily until we did.",
    "Testing with a real login for each role finds problems that reading the code does not.",
  ],
} as const;
