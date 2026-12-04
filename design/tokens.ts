import tokensJson from "./tokens.json";

/**
 * Typed view of design/tokens.json.
 * Copied from mannycriado/mannycriado-design-system (tokens/tokens.json, v2.1).
 * Runtime values come from tokens.css. Where either file disagrees with
 * DESIGN-SYSTEM.md, the token files win.
 */
export const tokens = tokensJson;

export type Tokens = typeof tokens;
