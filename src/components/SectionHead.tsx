export function SectionHead({ eyebrow, heading, sub }: { eyebrow: string; heading: string; sub?: string }) {
  return (
    <div className="shead reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="shead__title">{heading}</h2>
      {sub && <p className="shead__sub">{sub}</p>}
    </div>
  );
}
