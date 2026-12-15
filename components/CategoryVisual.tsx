const tokenColumns = [
  "0100110101101001",
  "1101001011010010",
  "0011010010110101",
  "1010100110101100",
  "0110011010010110",
  "1001101001011010",
  "0101011001101001",
];

const ledgerRows = [
  { width: "82%", flag: false },
  { width: "46%", flag: false },
  { width: "94%", flag: true },
  { width: "58%", flag: false },
  { width: "34%", flag: false },
  { width: "73%", flag: true },
  { width: "51%", flag: false },
  { width: "88%", flag: false },
];

function TokenStream() {
  return (
    <div className="token-stream" aria-hidden="true">
      {tokenColumns.map((column, index) => (
        <div
          key={column}
          className="token-col"
          style={{
            animationDuration: `${22 + index * 3}s`,
            animationDelay: `${-index * 1.6}s`,
          }}
        >
          <span>{column.split("").join("\n")}</span>
          <span>{column.split("").join("\n")}</span>
        </div>
      ))}
    </div>
  );
}

function Ledger() {
  return (
    <div className="flex h-[9.5rem] flex-col justify-between" aria-hidden="true">
      {ledgerRows.map((row, index) => (
        <div
          key={`${row.width}-${index}`}
          className="ledger-row flex items-center gap-3"
          style={{ animationDelay: `${index * 0.28}s` }}
        >
          <span className="block h-px bg-white/70" style={{ width: row.width }} />
          <span
            className={
              row.flag
                ? "block h-1.5 w-1.5 shrink-0 bg-[var(--ice)]"
                : "block h-1.5 w-1.5 shrink-0 border border-white/35"
            }
          />
        </div>
      ))}
    </div>
  );
}

function FlowGraph() {
  return (
    <svg
      viewBox="0 0 360 150"
      className="h-[9.5rem] w-full"
      aria-hidden="true"
      fill="none"
    >
      <g className="flow-path" stroke="rgba(255,255,255,0.55)" strokeWidth="1">
        <path d="M16 78H78L118 36H196L236 78H344" />
        <path d="M118 36L156 112H248" />
        <path d="M78 78L104 118H176" />
        <path d="M236 78L268 112H332" />
      </g>
      {[
        [16, 78],
        [78, 78],
        [118, 36],
        [196, 36],
        [236, 78],
        [344, 78],
        [156, 112],
        [248, 112],
        [104, 118],
        [268, 112],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.2" fill="#fff" />
      ))}
      <circle cx="196" cy="36" r="3" fill="var(--ice)" />
      <circle cx="248" cy="112" r="3" fill="var(--ice)" />
    </svg>
  );
}

export function CategoryVisual({ variant }: { variant: "text" | "ledger" | "flow" }) {
  return (
    <div className="border border-white/15 px-4 py-4 md:px-5">
      {variant === "text" ? <TokenStream /> : null}
      {variant === "ledger" ? <Ledger /> : null}
      {variant === "flow" ? <FlowGraph /> : null}
    </div>
  );
}
