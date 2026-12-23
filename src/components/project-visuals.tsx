/* Own artwork: the official ISO and IATF logos are trademarks and may not be used here. */
const standards = [
  {
    body: "IATF",
    number: "16949",
    scope: "Automotive quality",
    tone: "quality",
    icon: <><path d="M4 16v-3.2l1.9-4.6A2 2 0 0 1 7.8 7h8.4a2 2 0 0 1 1.9 1.2l1.9 4.6V16" /><path d="M3 12.8h18M3 16h18v2.5h-3.2V16M6.2 16v2.5H3V16" /><path d="M7 14.4h1.2M15.8 14.4H17" /></>,
  },
  {
    body: "ISO",
    number: "14001",
    scope: "Environment",
    tone: "environment",
    icon: <><path d="M5 19c0-9 5-14 15-14 0 10-5 15-12 14.2" /><path d="M4 21c1.6-5.2 4.8-8.6 9.5-10.5" /></>,
  },
  {
    body: "ISO",
    number: "45001",
    scope: "Health and safety",
    tone: "safety",
    icon: <><path d="M4 16v-1.5a8 8 0 0 1 16 0V16" /><path d="M2.5 16h19v2.5h-19Z" /><path d="M9.5 11V6.3h5V11" /></>,
  },
];

export function AuditStandardsVisual() {
  return (
    <div className="visual-standards" role="img" aria-label="The three audited standards: IATF 16949 for automotive quality, ISO 14001 for the environment, and ISO 45001 for occupational health and safety.">
      {standards.map((standard) => (
        <div className={"visual-standard is-" + standard.tone} key={standard.number}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{standard.icon}</svg>
          <span>{standard.body}</span>
          <strong>{standard.number}</strong>
          <small>{standard.scope}</small>
        </div>
      ))}
    </div>
  );
}
