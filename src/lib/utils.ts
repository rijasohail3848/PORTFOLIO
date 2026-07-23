export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function externalRel(href: string): string | undefined {
  if (href.startsWith("http")) return "noopener noreferrer";
  return undefined;
}
