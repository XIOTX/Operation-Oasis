import { clsx } from "clsx";
import type { ElementType, ReactNode } from "react";

interface ContainerProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}

export function Container({
  as: Tag = "div",
  children,
  className,
  narrow = false,
}: ContainerProps) {
  return (
    <Tag
      className={clsx(
        "mx-auto w-full px-6 sm:px-8 lg:px-12",
        narrow ? "max-w-3xl" : "max-w-7xl",
        className
      )}
    >
      {children}
    </Tag>
  );
}
