import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { TProjectFeature } from "@/types/portfolio";

type TProjectFeaturesProps = {
  features: TProjectFeature[];
};

const TYPE_LABELS: Record<string, string> = {
  backend: "Backend Architecture",
  database: "Database & Modeling",
  devops: "DevOps & Deployment",
  frontend: "Frontend Interface",
};

function formatGroupLabel(type: string) {
  const key = type.toLowerCase();
  return TYPE_LABELS[key] || `${key.charAt(0).toUpperCase()}${key.slice(1)}`;
}

export function ProjectFeatures({ features }: TProjectFeaturesProps) {
  if (!features.length) {
    return null;
  }

  const sorted = features.slice().sort((a, b) => a.order - b.order);

  const grouped = sorted.reduce<Record<string, TProjectFeature[]>>(
    (acc, feature) => {
      const key = (feature.type || "general").toLowerCase();
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(feature);
      return acc;
    },
    {},
  );

  const groups = Object.entries(grouped);

  return (
    <section className="section-padding border-t border-site">
      <div className="container-custom">
        <SectionHeading
          index="03"
          eyebrow="Features & Implementation"
          title="Key system capabilities across application layers."
          description="Implemented modules organized by backend architecture, data modeling, and deployment workflow."
          meta={`${String(sorted.length).padStart(2, "0")} Capabilities`}
        />

        <div
          className={cn(
            "mt-12 grid grid-cols-1 border-l border-t border-site md:mt-14",
            groups.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {groups.map(([groupKey, groupFeatures], groupIdx) => (
            <div
              key={groupKey}
              className="border-b border-r border-site p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 border-b border-site pb-4">
                <p className="editorial-kicker tabular-nums text-muted">
                  <span className="text-highlight">
                    {String(groupIdx + 1).padStart(2, "0")} /{" "}
                  </span>
                  {formatGroupLabel(groupKey)}
                </p>

                <span className="tabular-nums text-xs font-medium text-muted">
                  {String(groupFeatures.length).padStart(2, "0")}
                </span>
              </div>

              <ul className="mt-6 space-y-3.5">
                {groupFeatures.map((feature, idx) => (
                  <li
                    key={feature.id}
                    className="flex items-start gap-3 text-sm leading-6 text-highlight"
                  >
                    <span className="mt-0.5 tabular-nums text-[11px] font-medium text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div>
                      {feature.title ? (
                        <p className="font-medium text-highlight">
                          {feature.title}
                        </p>
                      ) : null}
                      {feature.text ? (
                        <p className="mt-1 text-sm leading-6 text-normal">
                          {feature.text}
                        </p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
