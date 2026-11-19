/**
 * Extracts plain text from a portable text block array or string.
 * Safe to use in Sanity `prepare()` preview functions.
 */
export function previewPlainText(value: unknown, maxLength?: number): string {
  if (typeof value === "string") {
    return maxLength && value.length > maxLength
      ? `${value.slice(0, maxLength)}...`
      : value;
  }

  if (!Array.isArray(value)) return "";

  const text = value
    .filter(
      (block: Record<string, unknown>) =>
        block._type === "block" && Array.isArray(block.children),
    )
    .map((block: Record<string, unknown>) =>
      (block.children as Array<{ text?: string }>)
        .map((child) => child.text ?? "")
        .join(""),
    )
    .join(" ");

  return maxLength && text.length > maxLength
    ? `${text.slice(0, maxLength)}...`
    : text;
}
