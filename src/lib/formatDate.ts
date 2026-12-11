const formatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "medium",
  timeZone: "Europe/Paris",
});

/** Formate une date ISO 8601 pour l'affichage, par exemple "9 déc. 2026". */
export function formatDate(iso: string): string {
  return formatter.format(new Date(iso));
}
