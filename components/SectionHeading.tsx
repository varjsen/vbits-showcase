import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
};

export function SectionHeading({
  index,
  kicker,
  title,
  children,
  id,
}: SectionHeadingProps) {
  return (
    <header className="max-w-4xl">
      <p className="lbl">
        {index}
        <span className="px-3 text-white/70">/</span>
        {kicker}
      </p>
      <h2
        id={id}
        className="mt-6 text-[clamp(3rem,8vw,6.25rem)] font-medium uppercase leading-[0.9] tracking-[0.08em]"
      >
        {title}
      </h2>
      {children ? (
        <div className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/75 sm:text-lg">
          {children}
        </div>
      ) : null}
    </header>
  );
}
