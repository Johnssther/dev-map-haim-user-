/** Utilidad para combinar clases (ej. con Tailwind). */

export function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
