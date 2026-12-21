import type { ElementType, ReactNode } from "react";

type HeadingProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export function H1({ as: Tag = "h1", className = "", children }: HeadingProps) {
  return (
    <Tag
      className={`font-serif italic font-normal text-[2.6rem] sm:text-6xl lg:text-[4.5rem] leading-[0.98] tracking-[-0.015em] text-balance ${className}`}
    >
      {children}
    </Tag>
  );
}

export function H2({ as: Tag = "h2", className = "", children }: HeadingProps) {
  return (
    <Tag
      className={`font-serif italic font-normal text-[2.25rem] sm:text-5xl lg:text-[3.25rem] leading-[1.02] text-balance ${className}`}
    >
      {children}
    </Tag>
  );
}

export function H3({ as: Tag = "h3", className = "", children }: HeadingProps) {
  return (
    <Tag className={`font-serif italic font-normal text-xl sm:text-2xl leading-snug ${className}`}>
      {children}
    </Tag>
  );
}

export function H4({ as: Tag = "h4", className = "", children }: HeadingProps) {
  return (
    <Tag className={`font-serif italic font-normal text-lg leading-snug ${className}`}>
      {children}
    </Tag>
  );
}

// 13px floor for labels (was 0.7rem / 11.2px).
export function Eyebrow({
  tone = "default",
  className = "",
  children,
}: {
  tone?: "default" | "inverted";
  className?: string;
  children: ReactNode;
}) {
  const color = tone === "inverted" ? "text-brass-soft" : "text-brass";
  return (
    <p
      className={`tracking-[0.16em] text-[0.8125rem] font-semibold uppercase ${color} ${className}`}
    >
      {children}
    </p>
  );
}
