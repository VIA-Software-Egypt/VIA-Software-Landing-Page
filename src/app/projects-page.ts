import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { type Platform } from './landing-content';
import { Locale, type Text } from './locale';
import { ProjectArt } from './project-art';
import { platformNames, projects } from './portfolio-content';

type Filter = 'all' | Platform;

@Component({
  selector: 'app-projects-page',
  imports: [ProjectArt, RouterLink],
  templateUrl: './projects-page.html',
  styleUrl: './projects-page.css',
})
export class ProjectsPage {
  protected readonly locale = inject(Locale);
  protected readonly platformNames = platformNames;
  protected readonly filter = signal<Filter>('all');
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
}
