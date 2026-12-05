/** Split SEO titles into a white H1 line + purple H2 line (em dash, en dash, pipe, or colon). */
export function splitPageHeading(title: string): { primary: string; secondary?: string } {
  const t = title.trim();
  if (!t) return { primary: t };

  const emParts = t.split(/\s+—\s+/);
  if (emParts.length >= 2 && emParts[1]?.trim()) {
    return { primary: emParts[0]!.trim(), secondary: emParts.slice(1).join(' — ').trim() };
  }

  const enParts = t.split(/\s+–\s+/);
  if (enParts.length >= 2 && enParts[1]?.trim()) {
    return { primary: enParts[0]!.trim(), secondary: enParts.slice(1).join(' – ').trim() };
  }

  const pipeParts = t.split(/\s+\|\s+/);
  if (pipeParts.length >= 2 && pipeParts[1]?.trim()) {
    return { primary: pipeParts[0]!.trim(), secondary: pipeParts.slice(1).join(' | ').trim() };
  }

  const colonMatch = t.match(/^([^:]{1,56}):\s+(.+)$/);
  if (colonMatch?.[1] && colonMatch[2]) {
    return { primary: colonMatch[1].trim(), secondary: colonMatch[2].trim() };
  }

  return { primary: t };
}