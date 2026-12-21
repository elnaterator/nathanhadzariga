/** Plain inline list of technologies; type, not pills. */
export default function TechList({ tech }: { tech?: string[] }) {
  if (!tech || tech.length === 0) return null;
  return (
    <ul
      aria-label="Technologies"
      className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted"
    >
      {tech.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
