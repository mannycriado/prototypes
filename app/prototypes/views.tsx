import type { ComponentType } from "react";
import type { PrototypeSlug } from "@/app/prototypes/registry";
import { StarterKit } from "@/app/prototypes/starter-kit/StarterKit";

export const views: Record<PrototypeSlug, ComponentType> = {
  "starter-kit": StarterKit,
};
