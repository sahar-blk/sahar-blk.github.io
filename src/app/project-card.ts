import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { PortfolioProject } from './data/profile';
import { IconComponent } from './icon';

/**
 * Carte d'un projet. Faute de captures d'écran (projets internes), le visuel est un schéma
 * du fonctionnement du projet : blotter, cycle de vie, tableau de tickets ou espaces par rôle.
 */
@Component({
  selector: 'app-project-card',
  imports: [IconComponent],
  templateUrl: './project-card.html',
  host: { class: 'project-card' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCardComponent {
  readonly project = input.required<PortfolioProject>();

  protected readonly sides = ['buy', 'sell', 'buy'] as const;
  protected readonly lifecycle = ['Création', 'Ciblage', 'Diffusion', 'Suivi'];
  protected readonly board = [
    { title: 'En attente', cards: ['', ''] },
    { title: 'En cours', cards: ['drag', ''] },
    { title: 'Terminé', cards: [''] },
  ];
  protected readonly roles = ['Administrateur', 'Technicien', 'Utilisateur'];
  protected readonly priorities = ['haute', 'moyenne', 'basse'];
}
