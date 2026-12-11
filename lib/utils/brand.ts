/**
 * The company writes its name as one word: ContractPower. Some CMS values the live site (main) also
 * renders still say "Contract Power" (settings title, the home page's SEO title, the video caption),
 * so the new site corrects them where it shows them instead of editing the shared dataset.
 * CARRY-OVER: at launch, correct those CMS values and drop this helper.
 */
export const BRAND_NAME = "ContractPower";

/** "Contract Power" (any spacing) → "ContractPower"; other text unchanged. */
export function brandName(text: string): string;
export function brandName(text: string | null | undefined): string | undefined;
export function brandName(text: string | null | undefined): string | undefined {
  return text == null ? undefined : text.replace(/\bContract\s+Power\b/g, BRAND_NAME);
}
