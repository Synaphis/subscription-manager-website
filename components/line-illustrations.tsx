export function RenewalLoopIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative min-h-[360px] border border-foreground bg-background p-6"
    >
      <div className="absolute inset-6 border border-border" />
      <div className="absolute left-10 top-10 h-24 w-24 rounded-full border border-foreground" />
      <div className="absolute right-12 top-16 h-28 w-28 rounded-full border border-foreground" />
      <div className="absolute bottom-14 left-16 h-32 w-32 rounded-full border border-foreground" />
      <div className="absolute bottom-10 right-10 h-20 w-20 rounded-full border border-foreground" />
      <div className="absolute left-1/2 top-1/2 h-px w-48 -translate-x-1/2 -rotate-12 bg-foreground" />
      <div className="absolute left-1/2 top-1/2 h-48 w-px -translate-y-1/2 rotate-12 bg-foreground" />
      <div className="absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center border border-foreground bg-background">
        <span className="font-mono text-xs uppercase tracking-[0.16em]">
          Renewals
        </span>
      </div>
      <div className="absolute bottom-6 left-6 right-6 grid grid-cols-4 border border-foreground bg-background">
        {["01", "08", "14", "28"].map((day) => (
          <div
            key={day}
            className="border-r border-foreground p-3 text-center font-mono text-xs last:border-r-0"
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MiniLedger() {
  return (
    <div aria-hidden="true" className="space-y-2">
      {[72, 48, 88, 56].map((width, index) => (
        <div key={width} className="flex items-center gap-3">
          <span className="size-3 rounded-full border border-foreground" />
          <span
            className="h-px bg-foreground"
            style={{ width: `${width}%` }}
          />
          <span className="font-mono text-xs">{index + 1}</span>
        </div>
      ))}
    </div>
  );
}
