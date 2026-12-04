/**
 * Prototypes shown on the index.
 * To add one: create app/prototypes/<slug>/, add a row here, and register the view in views.tsx.
 * Ship that change as a draft pull request on its own branch.
 */
export type Prototype = {
  slug: string;
  title: string;
  summary: string;
  status: "draft" | "ready";
  /** ISO date, YYYY-MM-DD. */
  added: string;
};

export const prototypes = [
  {
    slug: "starter-kit",
    title: "Starter kit",
    summary: "Reference for the shared components and the Manny Criado tokens.",
    status: "draft",
    added: "2026-12-04",
  },
] as const satisfies readonly Prototype[];

export type PrototypeSlug = (typeof prototypes)[number]["slug"];

export function getPrototype(slug: string) {
  return prototypes.find((prototype) => prototype.slug === slug);
}
