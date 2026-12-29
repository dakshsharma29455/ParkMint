export default function QrPass({ seed = 'BK-0000', size = 84 }) {
  // Deterministic 9x9 matrix resembling a crisp QR access pass
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }

  const cells = [];
  const grid = 9;
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const inTopLeft = r < 3 && c < 3;
      const inTopRight = r < 3 && c >= grid - 3;
      const inBottomLeft = r >= grid - 3 && c < 3;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r >= grid - 3 ? r - (grid - 3) : r;
        const lc = c >= grid - 3 ? c - (grid - 3) : c;
        const border = lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1);
        if (border) {
          cells.push(<rect key={`${r}-${c}`} x={c} y={r} width="0.88" height="0.88" rx="0.16" fill="#0f172a" />);
        }
      } else {
        const bit = ((hash >>> ((r * grid + c) % 24)) ^ (r * 7 + c * 13)) & 1;
        if (bit === 1) {
          cells.push(<rect key={`${r}-${c}`} x={c} y={r} width="0.84" height="0.84" rx="0.18" fill="#059669" />);
        }
      }
    }
  }

  return (
    <div
      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 shadow-sm"
      style={{ width: size, height: size }}
      aria-label={`QR access pass for ${seed}`}
    >
      <svg viewBox="0 0 9 9" className="h-full w-full">
        {cells}
      </svg>
    </div>
  );
}
