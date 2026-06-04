export function WaveformIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden
    >
      {[4, 8, 12, 8, 4].map((h, i) => (
        <rect
          key={i}
          x={3 + i * 4}
          y={12 - h / 2}
          width="2"
          height={h}
          rx="1"
          className="waveform-bar fill-[#F8FAFC] origin-center"
          style={{ transformOrigin: "center" }}
        />
      ))}
    </svg>
  );
}
