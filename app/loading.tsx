export default function Loading() {
  return <main className="shell loading-shell" aria-busy="true" role="status">
    <span className="sr-only">Loading ShipYard...</span>
    <div className="loading-hero" aria-hidden="true" />
    <div className="loading-grid" aria-hidden="true">{[0, 1, 2].map((item) => <div className="loading-card" key={item} />)}</div>
  </main>;
}
