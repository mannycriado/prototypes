import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { tokens } from "@/design/tokens";
import { cn } from "@/lib/cn";

const typeRoles = [
  {
    role: "Display",
    sample: "Schibsted Grotesk",
    className: "font-display text-display font-extrabold",
  },
  {
    role: "Heading 1",
    sample: "Page title",
    className: "font-display text-h1 font-extrabold",
  },
  {
    role: "Heading 2",
    sample: "Section",
    className: "font-display text-h2 font-bold",
  },
  {
    role: "Heading 3",
    sample: "Subsection",
    className: "font-display text-h3 font-bold",
  },
  {
    role: "Lead",
    sample: "A short lead in Arimo.",
    className: "font-ui text-lead text-ink-2",
  },
  {
    role: "Body",
    sample: "Body copy stays in Arimo at 16.",
    className: "font-ui text-body",
  },
  {
    role: "Label",
    sample: "Label in Geist Mono",
    className: "font-mono text-label text-ink-2",
  },
  {
    role: "Caption",
    sample: "Caption",
    className: "font-mono text-caption text-ink-3",
  },
  {
    role: "Hand",
    sample: "Proof notes stay in Caveat. Three on a page, at most.",
    className: "font-hand text-h3 font-bold text-chili",
  },
] as const;

const swatches = [
  { name: "Background", token: "--c-bg", className: "bg-bg" },
  { name: "Surface", token: "--c-surface", className: "bg-surface" },
  { name: "Raised", token: "--c-raised", className: "bg-raised" },
  { name: "Ink", token: "--c-ink", className: "bg-ink" },
  { name: "Secondary", token: "--c-ink-2", className: "bg-ink-2" },
  { name: "Tertiary", token: "--c-ink-3", className: "bg-ink-3" },
  { name: "Fill", token: "--c-fill", className: "bg-fill" },
  { name: "Line", token: "--c-line", className: "bg-line" },
  { name: "Chili", token: "--c-chili", className: "bg-chili" },
  { name: "Chili brand", token: "--c-chili-brand", className: "bg-chili-brand" },
  { name: "Chili 600", token: "--c-chili-600", className: "bg-chili-600" },
  { name: "Chili 700", token: "--c-chili-700", className: "bg-chili-700" },
] as const;

const chrome = [
  { step: "950", className: "bg-chrome-950" },
  { step: "900", className: "bg-chrome-900" },
  { step: "850", className: "bg-chrome-850" },
  { step: "800", className: "bg-chrome-800" },
  { step: "700", className: "bg-chrome-700" },
  { step: "600", className: "bg-chrome-600" },
  { step: "500", className: "bg-chrome-500" },
  { step: "400", className: "bg-chrome-400" },
  { step: "300", className: "bg-chrome-300" },
  { step: "200", className: "bg-chrome-200" },
  { step: "100", className: "bg-chrome-100" },
  { step: "50", className: "bg-chrome-50" },
] as const;

const radii = [
  { name: "Chip", className: "rounded-chip" },
  { name: "Pill", className: "rounded-pill" },
  { name: "Button", className: "rounded-button" },
  { name: "Card", className: "rounded-card" },
  { name: "Hero", className: "rounded-hero" },
  { name: "Sheet", className: "rounded-sheet" },
] as const;

function SectionTitle({ children }: { children: string }) {
  return <h2 className="font-display text-h2 font-bold">{children}</h2>;
}

export function StarterKit() {
  return (
    <div className="grid gap-8">
      <section className="grid gap-5">
        <SectionTitle>Type</SectionTitle>
        <ul className="grid gap-4">
          {typeRoles.map((item) => (
            <li key={item.role} className="grid items-baseline gap-2 desktop:grid-cols-12">
              <span className="font-mono text-caption text-ink-3 desktop:col-span-3">
                {item.role}
              </span>
              <span className={cn("desktop:col-span-9", item.className)}>{item.sample}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-5">
        <SectionTitle>Color</SectionTitle>
        <ul className="grid grid-cols-2 gap-4 desktop:grid-cols-4">
          {swatches.map((swatch) => (
            <li key={swatch.token} className="grid gap-2">
              <span
                className={cn("squircle block h-7 w-full border border-line", swatch.className)}
              />
              <span className="font-ui text-label">{swatch.name}</span>
              <span className="font-mono text-caption text-ink-3">{swatch.token}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-5">
        <SectionTitle>Chrome</SectionTitle>
        <ul className="flex flex-wrap gap-3">
          {chrome.map((step) => (
            <li key={step.step} className="grid justify-items-center gap-2">
              <span
                className={cn("squircle block h-8 w-8 border border-line", step.className)}
              />
              <span className="font-mono text-caption text-ink-3">{step.step}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-5">
        <SectionTitle>Space</SectionTitle>
        <ul className="grid gap-3">
          {Object.entries(tokens.space).map(([step, px]) => (
            <li key={step} className="flex items-center gap-4">
              <span className="w-5 font-mono text-caption text-ink-3">{step}</span>
              <span className="w-8 font-mono text-caption text-ink-2">{px}</span>
              <span
                className="block h-2 rounded-chip bg-thumb"
                style={{ width: `var(--s-${step})` }}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-5">
        <SectionTitle>Radius</SectionTitle>
        <ul className="flex flex-wrap gap-5">
          {radii.map((radius) => (
            <li key={radius.name} className="grid justify-items-center gap-2">
              <span
                className={cn(
                  "squircle block h-8 w-8 border border-line bg-raised",
                  radius.className,
                )}
              />
              <span className="font-mono text-caption text-ink-3">{radius.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-5">
        <SectionTitle>Controls</SectionTitle>
        <Card className="grid gap-5">
          <Input label="Name" name="name" placeholder="starter-kit" autoComplete="off" />
          <div className="flex flex-wrap gap-3">
            <Button>Save</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="quiet">Quiet</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="compact">Save</Button>
            <Button size="compact" variant="secondary">
              Secondary
            </Button>
            <Button size="compact" variant="quiet">
              Quiet
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Draft</Badge>
            <Badge>Ready</Badge>
            <Badge tone="accent">Accent</Badge>
          </div>
        </Card>
      </section>

      <section className="grid gap-5">
        <SectionTitle>Card</SectionTitle>
        <Card>
          <h3 className="font-display text-h3 font-bold">Surface and shadow</h3>
          <p className="mt-4 max-w-2xl font-ui text-body text-ink-2">
            20px radius, card shadow, and a line on the card. Sections separate with space.
          </p>
          <p className="mt-5 font-hand text-h3 font-bold text-chili">
            Chili marks the one primary action.
          </p>
        </Card>
      </section>
    </div>
  );
}
