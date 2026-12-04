import Link from "next/link";
import { Badge } from "@/components/Badge";
import { cardClassName } from "@/components/Card";
import { Shell } from "@/components/Shell";
import { prototypes } from "@/app/prototypes/registry";
import { cn } from "@/lib/cn";

function formatAdded(isoDate: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export default function HomePage() {
  return (
    <Shell
      home
      summary="Feature and UI prototypes for Manny Criado. Each one ships as a draft pull request on its own branch."
    >
      <ul className="grid gap-5">
        {prototypes.map((prototype) => (
          <li key={prototype.slug}>
            <Link
              href={`/p/${prototype.slug}`}
              className={cn(
                cardClassName,
                "block transition-shadow duration-base ease-settle hover:shadow-card-hover",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-chili",
              )}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-h3 font-bold">{prototype.title}</h2>
                <Badge>{prototype.status === "draft" ? "Draft" : "Ready"}</Badge>
              </div>
              <p className="mt-3 max-w-2xl font-ui text-body text-ink-2">{prototype.summary}</p>
              <p className="mt-4 font-mono text-caption text-ink-3">
                {formatAdded(prototype.added)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
