import { Component, computed, effect, ElementRef, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { Platform } from './landing-content';
import { Locale, type Text } from './locale';
import { ProjectArt } from './project-art';
import { latestProject, platformNames, projects, type Project } from './portfolio-content';

type Filter = 'all' | Platform;

@Component({
  selector: 'app-projects-page',
  imports: [ProjectArt, RouterLink],
  templateUrl: './projects-page.html',
  styleUrls: ['./projects-page.css', './portfolio-intro.css', './portfolio-cards.css', './portfolio-dialog.css'],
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
  private filterAnimation?: Animation;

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

    this.filter.set(filter);
    this.filterAnimation?.cancel();

    if (grid.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.filterAnimation = grid.animate(
      [{ opacity: .55, translate: '0 8px' }, { opacity: 1, translate: '0 0' }],
      { duration: 280, easing: 'cubic-bezier(.22, 1, .36, 1)' },
    );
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
