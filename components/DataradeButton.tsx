type DataradeButtonProps = {
  url: string;
  className?: string;
};

export function DataradeButton({ url, className = "" }: DataradeButtonProps) {
  if (url) {
    return (
      <a
        href={url}
        className={`btn btn-solid ${className}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Buy on Datarade
      </a>
    );
  }

  return (
    <div className={className}>
      <button type="button" className="btn btn-line w-full sm:w-auto" disabled>
        Buy on Datarade
      </button>
      <p className="mt-3 max-w-[16rem] text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] text-white/75">
        Placeholder — listing URL not set
      </p>
    </div>
  );
}
