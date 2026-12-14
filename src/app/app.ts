import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { makeChart } from './chart';
import { CountUpDirective } from './count-up.directive';
import { PROFILE, type Status } from './data/profile';
import { IconComponent } from './icon';
import { ProjectCardComponent } from './project-card';
import { ProjectViewerComponent } from './project-viewer';
import { RevealDirective } from './reveal.directive';
import { ThemeService } from './theme.service';

interface NavItem {
  id: string;
  label: string;
}

/** Ligne du blotter « Parcours » du haut de page. */
interface BlotterRow {
  href: string;
  period: string;
  title: string;
  detail: string;
  status: Status;
  statusLabel: string;
}

const STATUS_LABELS: Record<Status, string> = { live: 'En poste', done: 'Terminé', honor: 'Diplômée' };

/** Intitulés courts des postes, pour le blotter. */
const SHORT_ROLES: Record<string, string> = {
  'exp-smarttrade': 'Ingénieure Full Stack Java',
  'exp-value': 'Stage de fin d’études, plateforme d’engagement client',
  'exp-omnilink': 'Stage d’été, gestion des tickets',
};

@Component({
  selector: 'app-root',
  imports: [IconComponent, RevealDirective, CountUpDirective, ProjectCardComponent, ProjectViewerComponent],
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

  /** Entreprise du poste actuel, pour le badge du portrait. */
  protected readonly currentCompany = PROFILE.experiences.find((exp) => exp.status === 'live')?.company ?? '';

  protected readonly blotter: BlotterRow[] = [
    ...PROFILE.experiences.map((exp) => ({
      href: `#${exp.id}`,
      period: exp.periodShort,
      title: exp.company,
      detail: SHORT_ROLES[exp.id] ?? exp.role,
      status: exp.status,
      statusLabel: STATUS_LABELS[exp.status],
    })),
    ...PROFILE.education
      .filter((edu) => edu.honor)
      .map((edu) => ({
        href: `#${edu.id}`,
        period: edu.period,
        title: 'ENICarthage',
        detail: 'Diplôme d’ingénieur en génie informatique',
        status: 'honor' as const,
        statusLabel: edu.honor ?? STATUS_LABELS.honor,
      })),
  ];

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
