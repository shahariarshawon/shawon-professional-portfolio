import { TechIcon } from "@/components/shared/tech-icon";
import { cn } from "@/lib/utils";

type TProjectBadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export function ProjectBadge({ children, className }: TProjectBadgeProps) {
  const techName = typeof children === "string" ? children : "";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-site bg-site px-3.5 py-2 text-xs font-medium tracking-[0.04em] text-highlight transition-colors duration-200 hover:border-(--color-highlight) hover:bg-(--color-highlight) hover:text-(--color-background)",
        className,
      )}
    >
      {techName ? <TechIcon name={techName} size={13} /> : null}
      <span>{children}</span>
    </span>
  );
}
