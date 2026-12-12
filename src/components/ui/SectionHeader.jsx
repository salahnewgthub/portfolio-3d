/**
 * Shared section header: kicker, headline, optional lead paragraph.
 * Keeps every section on the same type scale and rhythm.
 */
export default function SectionHeader({ kicker, title, lead, id }) {
  return (
    <header className="section-intro">
      {kicker && <p className="section-kicker">{kicker}</p>}
      <h2 id={id}>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}