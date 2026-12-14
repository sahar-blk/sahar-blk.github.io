/**
 * Icônes au trait (grille 24 × 24) dessinées pour le site.
 * Chaque icône est un seul tracé SVG ; chaque sous-tracé commence par une commande « M » absolue.
 */
export const ICONS = {
  mail: 'M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z M3.5 7.5 12 13l8.5-5.5',
  download: 'M12 4v11 M7 10l5 5 5-5 M5 20h14',
  external: 'M7 17 17 7 M8.5 7H17v8.5',
  pin: 'M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z M12 8.25a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5z',
  code: 'M8.5 7 3.5 12l5 5 M15.5 7l5 5-5 5',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  star: 'M12 3.5l2.6 5.3 5.9.85-4.25 4.15 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.65l5.9-.85L12 3.5z',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M15.5 15.5 20 20',
  arrowUp: 'M12 19V5 M5.5 11.5 12 5l6.5 6.5',
  lock: 'M7.5 11V8a4.5 4.5 0 0 1 9 0v3 M5.5 11h13a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z',
  expand: 'M14.5 3.5h6v6 M20.5 3.5 14 10 M9.5 20.5h-6v-6 M3.5 20.5 10 14',
  close: 'M6 6l12 12 M18 6 6 18',
  chevronLeft: 'M14.5 5.5 8 12l6.5 6.5',
  chevronRight: 'M9.5 5.5 16 12l-6.5 6.5',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2.5v2 M12 19.5v2 M4.6 4.6 6 6 M18 18l1.4 1.4 M2.5 12h2 M19.5 12h2 M4.6 19.4 6 18 M18 6l1.4-1.4',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z',
} as const;

export type IconName = keyof typeof ICONS;
