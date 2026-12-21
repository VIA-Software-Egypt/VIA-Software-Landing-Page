import { afterNextRender, Component, computed, effect, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { Platform } from './landing-content';
import { Locale, type Text } from './locale';
import { ProjectArt } from './project-art';
import { latestProject, platformNames, projects, type Project } from './portfolio-content';
import { Motion } from './motion';
import { SwipeDismiss } from './swipe-dismiss';

type Filter = 'all' | Platform;

@Component({
  selector: 'app-projects-page',
  imports: [ProjectArt, RouterLink, Motion, SwipeDismiss],
  templateUrl: './projects-page.html',
  styleUrls: ['./projects-page.css', './portfolio-intro.css', './portfolio-visual.css', './portfolio-cards.css', './portfolio-dialog.css'],
})
export class ProjectsPage {
  protected readonly locale = inject(Locale);
  protected readonly platformNames = platformNames;
  protected readonly latestProject = latestProject;
  protected readonly filter = signal<Filter>('all');
  protected readonly selectedProject = signal<Project | null>(null);
  protected readonly filters: readonly { id: Filter; label: Text }[] = [
    { id: 'all', label: ['الكل', 'All'] },
    { id: 'mobile', label: platformNames.mobile },
    { id: 'web', label: platformNames.web },
    { id: 'desktop', label: platformNames.desktop },
  ];
  protected readonly visibleProjects = computed(() => {
    const filter = this.filter();
    return filter === 'all' ? projects : projects.filter((project) => project.platform === filter);
  });
  private readonly projectFragment = toSignal(inject(ActivatedRoute).fragment);
  private readonly details = viewChild<ElementRef<HTMLDialogElement>>('details');
  private readonly dialogContent = viewChild<ElementRef<HTMLElement>>('dialogContent');
  private readonly injector = inject(Injector);
  private cardAnimations: Animation[] = [];

  constructor() {
    effect(() => {
      const fragment = this.projectFragment();
      const dialog = this.details()?.nativeElement;
      if (!fragment || !dialog) return;

      const project = projects.find((entry) => entry.id === fragment);
      if (project) this.showProject(project, dialog);
    });
  }

  protected selectFilter(filter: Filter, grid: HTMLElement): void {
    if (filter === this.filter()) return;

    const view = grid.ownerDocument.defaultView;
    this.cardAnimations.forEach((animation) => animation.cancel());
    this.cardAnimations = [];

    if (!view || view.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.filter.set(filter);
      return;
    }

    const previous = new Map<string, DOMRect>();
    for (const card of grid.querySelectorAll<HTMLElement>('.portfolio-card')) {
      if (card.classList.contains('motion-pending')) continue;
      const rect = card.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < view.innerHeight) previous.set(card.id, rect);
    }
    this.filter.set(filter);

    afterNextRender({
      earlyRead: () => {
        if (this.filter() !== filter) return [];
        return Array.from(grid.querySelectorAll<HTMLElement>('.portfolio-card')).map((card) => ({
          card,
          before: previous.get(card.id),
          after: card.getBoundingClientRect(),
        }));
      },
      write: (moves) => {
        for (const { card, before, after } of moves) {
          if (!before || after.bottom <= 0 || after.top >= view.innerHeight) continue;

          const x = before.x - after.x;
          const y = before.y - after.y;
          if (Math.abs(x) < 1 && Math.abs(y) < 1) continue;

          this.cardAnimations.push(card.animate(
            [{ translate: `${x}px ${y}px` }, { translate: '0 0' }],
            { duration: 280, easing: 'cubic-bezier(.22, 1, .36, 1)' },
          ));
        }
      },
    }, { injector: this.injector });
  }

  protected openProjectLink(event: MouseEvent, project: Project, dialog: HTMLDialogElement): void {
    if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    this.showProject(project, dialog);
  }

  private showProject(project: Project, dialog: HTMLDialogElement): void {
    this.selectedProject.set(project);
    if (!dialog.open) dialog.showModal();
    const content = this.dialogContent()?.nativeElement;
    if (content) content.scrollTop = 0;
  }
}
