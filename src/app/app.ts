import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { makeChart } from './chart';
import { CountUpDirective } from './count-up.directive';
import type { Status } from './data/profile';
import { LanguageService, type Lang } from './i18n';
import { IconComponent } from './icon';
import { ProjectCardComponent } from './project-card';
import { ProjectViewerComponent } from './project-viewer';
import { RevealDirective } from './reveal.directive';
import { ThemeService } from './theme.service';

/** Ligne du blotter « Parcours » du haut de page. */
interface BlotterRow {
  id: string;
  period: string;
  title: string;
  detail: string;
  status: Status;
  statusLabel: string;
}

const NAV_IDS = ['experience', 'projets', 'competences', 'formation', 'contact'] as const;

@Component({
  selector: 'app-root',
  imports: [IconComponent, RevealDirective, CountUpDirective, ProjectCardComponent, ProjectViewerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class App {
  private readonly i18n = inject(LanguageService);
  private readonly themeService = inject(ThemeService);

  protected readonly lang = this.i18n.lang;
  protected readonly t = this.i18n.t;
  protected readonly data = this.i18n.profile;
  protected readonly year = new Date().getFullYear();
  protected readonly chart = makeChart(72, 1440, 170);
  protected readonly menuOpen = signal(false);
  /** Vrai dès que la page a défilé : ombre sous l'en-tête. */
  protected readonly scrolled = signal(false);
  /** Section visible au centre de l'écran : lien actif dans la navigation. */
  protected readonly activeSection = signal('');
  protected readonly isDark = computed(() => this.themeService.theme() === 'dark');

  protected readonly nav = computed(() => NAV_IDS.map((id) => ({ id, label: this.t().nav[id] })));

  /** Entreprise du poste actuel, pour le badge du portrait. */
  protected readonly currentCompany = computed(
    () => this.data().experiences.find((exp) => exp.status === 'live')?.company ?? '',
  );

  protected readonly blotter = computed<BlotterRow[]>(() => {
    const data = this.data();
    const status = this.t().status;
    return [
      ...data.experiences.map((exp) => ({
        id: exp.id,
        period: exp.periodShort,
        title: exp.company,
        detail: exp.roleShort,
        status: exp.status,
        statusLabel: status[exp.status],
      })),
      ...data.education
        .filter((edu) => edu.honor)
        .map((edu) => ({
          id: edu.id,
          period: edu.period,
          title: edu.shortSchool ?? edu.school,
          detail: edu.shortDegree ?? edu.degree,
          status: 'honor' as const,
          statusLabel: edu.honor ?? status.honor,
        })),
    ];
  });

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

  /**
   * Lien vers une section de la page affichée. Avec `<base href>`, un lien « #section » seul pointerait
   * vers la racine du site, donc vers la version française depuis /en/.
   */
  protected anchor(id: string): string {
    return `${this.i18n.pagePath()}#${id}`;
  }

  /** Adresse de la version dans une langue (ouvrable dans un nouvel onglet). */
  protected langHref(lang: Lang): string {
    return lang === 'en' ? 'en/' : './';
  }

  protected switchLang(event: MouseEvent, lang: Lang): void {
    // Clic normal : changement sur place ; Ctrl/Cmd/Maj-clic : le lien s'ouvre normalement.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    this.i18n.set(lang);
    this.closeMenu();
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
