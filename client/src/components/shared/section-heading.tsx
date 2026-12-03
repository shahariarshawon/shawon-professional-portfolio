import { cn } from "@/lib/utils";

type TSectionHeadingProps = {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  meta,
  align = "left",
  className,
}: TSectionHeadingProps) {
  return (
    <div
      className={cn(
        "border-b border-site pb-7 md:pb-9",
        align === "center" && "text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-4",
          align === "center" && "justify-center",
        )}
      >
        {eyebrow || index ? (
          <p className="editorial-kicker tabular-nums text-muted">
            {index ? <span className="text-highlight">{index} / </span> : null}
            {eyebrow}
          </p>
        ) : null}

        {meta ? (
          <p className="editorial-kicker tabular-nums text-muted">{meta}</p>
        ) : null}
      </div>

      <div
        className={cn(
          "mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10",
          align === "center" && "block",
        )}
      >
        <h2
          className={cn(
            "text-3xl font-bold leading-[1.03] tracking-[-0.035em] text-highlight sm:text-4xl lg:col-span-7 lg:text-[3.1rem]",
            align === "center" && "mx-auto max-w-3xl",
          )}
        >
          {title}
        </h2>

        {description ? (
          <p
            className={cn(
              "text-base leading-[1.7] text-normal lg:col-span-5",
              align === "center" && "mx-auto mt-4 max-w-2xl",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
