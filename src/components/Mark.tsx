/** The letter ش drawn as a rising chart: its teeth are the bars, its dots are pixels. */
export default function Mark({ size }: { size?: number }) {
  return (
    <svg className="mark" viewBox="0 0 16 15" width={size} aria-hidden="true" shapeRendering="crispEdges">
      <path fill="currentColor" d="M0 12h3V8h3v4h2V7h3v5h2V5h3v10H0z" />
      <path className="dots" d="M6 0h2v2H6zM4 3h2v2H4zM8 3h2v2H8z" />
    </svg>
  );
}
