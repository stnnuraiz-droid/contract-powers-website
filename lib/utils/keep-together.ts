/**
 * Line-break guards for CMS text: word joiners and no-break spaces, invisible to readers, so a line
 * never ends in the middle of a figure.
 */

/** Keeps a number range on one line ("10–50"): word joiners around the en dash. */
export function keepRanges(text: string): string {
  return text.replace(/(\d)–(\d)/g, "$1⁠–⁠$2");
}

/** Keeps a figure with its unit ("482 MW", "1.38 GW", "500 MWh"): a no-break space between them. */
export function keepUnits(text: string): string {
  return text.replace(/(\d)[  ]+(k?W|MW|GW|MWh|GWh|kWh)\b/g, "$1 $2");
}
