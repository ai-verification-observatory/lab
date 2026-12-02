// A finding's weight: its status and strength, always shown together. Retracted stays visible, struck.
export default function Weight({ status, strength, result }: { status: string; strength?: string; result?: string }) {
  return (
    <span className={`weight w-${status}`}>
      {result && <span className={`res res-${result}`}>{result}</span>}
      {strength && <span className="w-strength">{strength}</span>}
      <span className="w-status">{status}</span>
    </span>
  );
}
