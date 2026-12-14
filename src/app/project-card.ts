import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import type { PortfolioProject, Screenshot } from './data/profile';
import { IconComponent } from './icon';

/** Largeur d'affichage des captures selon la mise en page de la grille (voir styles.css). */
const SIZES_FEATURED = '(max-width: 900px) calc(100vw - 40px), 680px';
const SIZES_DEFAULT = '(max-width: 640px) calc(100vw - 40px), (max-width: 900px) calc(50vw - 30px), 370px';

/**
 * Carte d'un projet. Avec des captures d'écran : sélecteur de capture et agrandissement dans la visionneuse.
 * Sans captures (projet interne ou confidentiel) : schéma de son fonctionnement.
 */
@Component({
  selector: 'app-project-card',
  imports: [IconComponent],
  templateUrl: './project-card.html',
  host: { class: 'project-card', '[class.featured]': 'project().featured' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCardComponent {
  readonly project = input.required<PortfolioProject>();
  /** Agrandissement demandé : index de la capture affichée. */
  readonly zoom = output<number>();

  protected readonly active = signal(0);
  protected readonly images = computed(() => this.project().images ?? []);
  protected readonly shot = computed(() => this.images()[this.active()]);
  protected readonly sizes = computed(() => (this.project().featured ? SIZES_FEATURED : SIZES_DEFAULT));

  protected readonly lifecycle = ['Création', 'Ciblage', 'Diffusion', 'Suivi'];
  protected readonly board = [
    { title: 'En attente', cards: ['', ''] },
    { title: 'En cours', cards: ['drag', ''] },
    { title: 'Terminé', cards: [''] },
  ];
  protected readonly roles = ['Administrateur', 'Technicien', 'Utilisateur'];
  protected readonly priorities = ['haute', 'moyenne', 'basse'];

  protected srcset(image: Screenshot): string {
    return `${image.small} 720w, ${image.src} ${image.width}w`;
  }
}
