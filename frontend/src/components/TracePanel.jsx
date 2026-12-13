export default function TracePanel({ trace }) {
  if (!trace?.length) return null;
  return (
    <details>
      <summary>Agent trace</summary>
      {trace.map(({ type, call_number, tool, ...data }, i) =>
        <div className="event" key={i}>
          {type ? type.replaceAll('_', ' ').toLowerCase() : `Call ${call_number} · ${tool}`}
          {Object.keys(data).length > 0 && <pre>{JSON.stringify(data, null, 2)}</pre>}
        </div>
      )}
    </details>
  );
}