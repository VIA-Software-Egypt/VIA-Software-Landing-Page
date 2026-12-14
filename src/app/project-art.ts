import { Component, inject, input } from '@angular/core';
import { Locale } from './locale';
import type { Project } from './portfolio-content';

@Component({
  selector: 'app-project-art',
  templateUrl: './project-art.html',
  styles: ':host { display: block; min-width: 0; }',
})
export class ProjectArt {
  readonly project = input.required<Project>();
  readonly featured = input(false);
  protected readonly locale = inject(Locale);
}
