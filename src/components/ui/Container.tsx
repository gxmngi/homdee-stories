import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}

export function Container({ children, className = "", narrow = false }: ContainerProps) {
  const maxWidthClass = narrow ? "max-w-3xl px-6 md:px-12" : "px-[var(--gutter)]";
  return <div className={`mx-auto w-full ${maxWidthClass} ${className}`}>{children}</div>;
}
