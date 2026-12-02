// A finding's weight: its status and strength, always shown together. Retracted stays visible, struck.
export default function Weight({ status, strength, result }: { status: string; strength?: string; result?: string }) {
  return (
    <span className={`weight w-${status}`}>
      {result && <span className={`badge res res-${result}`}>{result}</span>}
      {strength && <span className="badge quiet">{strength}</span>}
      <span className="badge w-status">{status}</span>
    </span>
  );
}
