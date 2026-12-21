interface CounterStatProps {
  endValue: number;
  suffix?: string;
  label: string;
  colorClass?: string;
  iconClass?: string;
  duration?: number;
}

export default function CounterStat({
  endValue,
  suffix = '',
  label,
}: CounterStatProps) {
  return (
    <div className="text-center">
      <div
        className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1"
        style={{ color: '#082f49', fontFamily: "var(--font-display, 'Newsreader', ui-serif, Georgia, serif)" }}
      >
        {endValue.toLocaleString('en-IN')}
        {suffix}
      </div>
      <div className="text-xs sm:text-sm font-medium leading-tight" style={{ color: '#475569' }}>
        {label}
      </div>
    </div>
  );
}
