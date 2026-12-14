import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { makeChart } from './chart';
import { PROFILE, type Status } from './data/profile';
import { IconComponent } from './icon';
import { ProjectCardComponent } from './project-card';
import { ProjectViewerComponent } from './project-viewer';
import { ThemeService } from './theme.service';

interface NavItem {
  id: string;
  label: string;
}

/** Ligne du blotter « Parcours » du haut de page. */
interface BlotterRow {
  href: string;
  from: string;
  to: string;
  title: string;
  detail: string;
  status: Status;
  statusLabel: string;
}

const STATUS_LABELS: Record<Status, string> = { live: 'En poste', done: 'Terminé', honor: 'Diplômée' };

/** Intitulés courts des postes, pour le blotter. */
const SHORT_ROLES: Record<string, string> = {
  'exp-smarttrade': 'Ingénieure Full Stack Java',
  'exp-value': 'Stage de fin d’études',
  'exp-omnilink': 'Stage d’été',
};

/** Colonnes de la watchlist des compétences. */
const COLUMN_LABELS: Record<string, string> = {
  'exp-smarttrade': 'smartTrade',
  'exp-value': 'Value (PFE)',
  'exp-omnilink': 'OMNILINK',
};

/** « 08.2025 – auj. » → début et fin, affichés sur deux lignes dans le blotter. */
function splitPeriod(period: string): { from: string; to: string } {
  const [from, to = ''] = period.split(/\s*–\s*/);
  return { from, to };
}

@Component({
  selector: 'app-root',
  imports: [IconComponent, ProjectCardComponent, ProjectViewerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class App {
  protected readonly data = PROFILE;
  protected readonly year = new Date().getFullYear();
  protected readonly chart = makeChart(72, 1440, 170);
  protected readonly menuOpen = signal(false);
  /** Vrai dès que la page a défilé : ombre sous l'en-tête. */
  protected readonly scrolled = signal(false);
  /** Section visible au centre de l'écran : lien actif dans la navigation. */
  protected readonly activeSection = signal('');

  private readonly themeService = inject(ThemeService);
  protected readonly isDark = computed(() => this.themeService.theme() === 'dark');

  protected readonly nav: NavItem[] = [
    { id: 'experience', label: 'Expérience' },
    { id: 'projets', label: 'Projets' },
    { id: 'competences', label: 'Compétences' },
    { id: 'formation', label: 'Formation' },
    { id: 'contact', label: 'Contact' },
  ];

  protected readonly blotter: BlotterRow[] = [
    ...PROFILE.experiences.map((exp) => ({
      href: `#${exp.id}`,
      ...splitPeriod(exp.periodShort),
      title: exp.company,
      detail: SHORT_ROLES[exp.id] ?? exp.role,
      status: exp.status,
      statusLabel: STATUS_LABELS[exp.status],
    })),
    ...PROFILE.education
      .filter((edu) => edu.honor)
      .map((edu) => ({
        href: `#${edu.id}`,
        ...splitPeriod(edu.period),
        title: 'ENICarthage',
        detail: 'Ingénieure en génie informatique',
        status: 'honor' as const,
        statusLabel: edu.honor ?? STATUS_LABELS.honor,
      })),
  ];

  protected readonly columns = PROFILE.experiences.map((exp) => ({
    id: exp.id,
    label: COLUMN_LABELS[exp.id] ?? exp.company,
    company: exp.company,
    detail: `${SHORT_ROLES[exp.id] ?? exp.role}, ${exp.period}`,
  }));

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) {
        return;
      }

      const sectionSpy = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.activeSection.set(entry.target.id);
            }
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      document.querySelectorAll('main section[id]').forEach((section) => sectionSpy.observe(section));

      const sentinel = document.getElementById('scroll-sentinel');
      const headerSpy = new IntersectionObserver(([entry]) => this.scrolled.set(!entry.isIntersecting));
      if (sentinel) {
        headerSpy.observe(sentinel);
      }

      destroyRef.onDestroy(() => {
        sectionSpy.disconnect();
        headerSpy.disconnect();
      });
    });
  }

  protected usedAt(names: string[], id: string): boolean {
    return names.includes(id);
  }

  protected toggleTheme(event: Event): void {
    const button = event.currentTarget as HTMLElement | null;
    const rect = button?.getBoundingClientRect();
    this.themeService.toggle(rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : undefined);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
