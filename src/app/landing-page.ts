import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DeviceStage } from './device-stage/device-stage';
import { IndustryExplorer } from './industry-explorer/industry-explorer';
import { contactUrl, phases, platforms, services, strengths, whatsappContacts, type Platform } from './landing-content';
import { Locale } from './locale';
import { ProjectArt } from './project-art';
import { latestProject, projects } from './portfolio-content';
import { Motion } from './motion';

@Component({
  selector: 'app-landing-page',
  imports: [DeviceStage, IndustryExplorer, ProjectArt, RouterLink, Motion],
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.css', './contact-section.css'],
})
export class LandingPage {
  protected readonly locale = inject(Locale);
  protected readonly activePlatform = signal<Platform>('web');
  protected readonly platforms = platforms;
  protected readonly hasSelectedPlatform = signal(false);
  protected readonly activePlatformIndex = computed(() => platforms.findIndex((platform) => platform.id === this.activePlatform()));
  protected readonly activeCaption = computed(() => platforms[this.activePlatformIndex()].caption);
  protected readonly selectedProjects = [latestProject, ...projects.filter((project) => ['paxi-go', 'adele', 'quarto'].includes(project.id))];
  protected readonly services = services;
  protected readonly strengths = strengths;
  protected readonly phases = phases;
  protected readonly contactUrl = contactUrl;
  protected readonly whatsappContacts = whatsappContacts;

  private platformRotation?: ReturnType<typeof setInterval>;

  constructor() {
    afterNextRender(() => {
      if (this.hasSelectedPlatform()) return;

      this.platformRotation = setInterval(() => {
        const nextIndex = (this.activePlatformIndex() + 1) % this.platforms.length;
        this.activePlatform.set(this.platforms[nextIndex].id);
      }, 2000);
    });

    inject(DestroyRef).onDestroy(() => clearInterval(this.platformRotation));
  }

  protected selectPlatform(platform: Platform): void {
    clearInterval(this.platformRotation);
    this.hasSelectedPlatform.set(true);
    this.activePlatform.set(platform);
  }
}
