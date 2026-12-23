/* Illustrations for projects whose real screens cannot be shown or do not explain the work. */

const findingItems = [
  { label: "Root cause", status: "Approved", tone: "ok" },
  { label: "Correction", status: "Approved", tone: "ok" },
  { label: "Corrective action", status: "Returned", tone: "warn" },
];

const approvalStages = [
  { label: "Checker", state: "done" },
  { label: "Section Head", state: "done" },
  { label: "Auditor", state: "current" },
  { label: "Lead Auditor", state: "next" },
  { label: "Mgmt. Rep.", state: "next" },
];

export function InternalAuditVisual() {
  return (
    <div
      className="visual visual-audit"
      role="img"
      aria-label="Illustration with sample data: an audit finding with one item returned, waiting at the third of five approval stages."
    >
      <div className="visual-head">
        <strong>Finding · Clause 8.5.1</strong>
        <span className="visual-badge">Minor</span>
      </div>
      <div className="visual-rows">
        {findingItems.map((item) => (
          <div className="visual-row" key={item.label}>
            <span>{item.label}</span>
            <span className={"visual-status is-" + item.tone}>{item.status}</span>
          </div>
        ))}
      </div>
      <div className="visual-stages">
        {approvalStages.map((stage) => (
          <div className={"visual-stage is-" + stage.state} key={stage.label}>
            <i>{stage.state === "done" ? "✓" : ""}</i>
            <span>{stage.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Relations taken from the project's own ontology (teman-klinik-protege-full.ttl). */
const graphInputs = [
  { label: "Fever", kind: "Symptom" },
  { label: "Nasal congestion", kind: "Symptom" },
  { label: "Hypertension", kind: "Patient condition" },
];

const graphResults = [
  { label: "Paracetamol", kind: "Recommended", tone: "ok" },
  { label: "Nasal inhaler", kind: "Alternative", tone: "info" },
  { label: "Oral decongestant", kind: "Excluded", tone: "bad" },
];

const graphEdges = [
  { from: 0, to: 0, tone: "ok" },
  { from: 1, to: 1, tone: "info" },
  { from: 1, to: 2, tone: "muted" },
  { from: 2, to: 2, tone: "bad" },
];

const rowCenter = (index: number) => ((index * 2 + 1) * 100) / 6;

export function TemanKlinikVisual() {
  return (
    <div
      className="visual visual-graph"
      role="img"
      aria-label="Knowledge graph example: fever leads to paracetamol, nasal congestion leads to a nasal inhaler, and an oral decongestant is excluded because the patient has hypertension."
    >
      <div className="visual-graph-column">
        {graphInputs.map((node) => (
          <div className="visual-node" key={node.label}><small>{node.kind}</small><strong>{node.label}</strong></div>
        ))}
      </div>
      <svg className="visual-graph-edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {graphEdges.map((edge) => {
          const start = rowCenter(edge.from);
          const end = rowCenter(edge.to);
          return (
            <path
              key={`${edge.from}-${edge.to}`}
              className={"is-" + edge.tone}
              d={`M0 ${start} C50 ${start} 50 ${end} 100 ${end}`}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      <div className="visual-graph-column">
        {graphResults.map((node) => (
          <div className={"visual-node is-" + node.tone} key={node.label}><small>{node.kind}</small><strong>{node.label}</strong></div>
        ))}
      </div>
    </div>
  );
}
