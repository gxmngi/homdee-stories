import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}

/**
 * Unified Master Editorial Grid Rail: max-w-[1260px] mx-auto px-6 md:px-12
 */
export function Container({ children, className = "", narrow = false }: ContainerProps) {
  const maxWidthClass = narrow ? "max-w-3xl" : "max-w-[1260px]";
  return (
    <div className={`mx-auto w-full px-6 md:px-12 ${maxWidthClass} ${className}`}>
      {children}
    </div>
  );
}
