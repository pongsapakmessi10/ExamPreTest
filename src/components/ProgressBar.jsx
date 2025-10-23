export default function ProgressBar({ value, max }) {
  const pct = Math.round((value / Math.max(1, max)) * 100);
  return (
    <div className="progress">
      <div className="bar" style={{ width: `${pct}%` }} />
      <span className="label">{pct}%</span>
    </div>
  );
}
