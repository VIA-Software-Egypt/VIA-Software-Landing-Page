import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DeviceStage } from './device-stage/device-stage';
import { IndustryExplorer } from './industry-explorer/industry-explorer';
import { contactUrl, phases, platforms, services, strengths, whatsappContacts, type Platform } from './landing-content';
import { Locale } from './locale';
import { ProjectArt } from './project-art';
import { latestProject, projects } from './portfolio-content';
import { Motion } from './motion';
import { MotionTitle } from './motion-title';

@Component({
  selector: 'app-landing-page',
  imports: [DeviceStage, IndustryExplorer, ProjectArt, RouterLink, Motion, MotionTitle],
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.css', './hero-motion.css', './contact-section.css'],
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

  private readonly showcase = viewChild.required<ElementRef<HTMLElement>>('showcase');
  private platformRotation?: ReturnType<typeof setInterval>;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const showcase = this.showcase().nativeElement;
      const document = showcase.ownerDocument;
      const view = document.defaultView;
      if (!view) return;

      const reducedMotion = view.matchMedia('(prefers-reduced-motion: reduce)');
      let inView = typeof IntersectionObserver === 'undefined';
      const syncRotation = () => {
        if (!inView || document.hidden || reducedMotion.matches || this.hasSelectedPlatform()) {
          this.stopPlatformRotation();
        } else {
          this.platformRotation ??= setInterval(() => {
            const nextIndex = (this.activePlatformIndex() + 1) % this.platforms.length;
            this.activePlatform.set(this.platforms[nextIndex].id);
          }, 2000);
        }
      };
      const observer = inView ? undefined : new IntersectionObserver(([entry]) => {
        inView = entry.intersectionRatio >= .15;
        syncRotation();
      }, { threshold: .15 });
      observer?.observe(showcase);
      document.addEventListener('visibilitychange', syncRotation);
      reducedMotion.addEventListener('change', syncRotation);
      syncRotation();

      destroyRef.onDestroy(() => {
        observer?.disconnect();
        document.removeEventListener('visibilitychange', syncRotation);
        reducedMotion.removeEventListener('change', syncRotation);
        this.stopPlatformRotation();
      });
    });
  }

  protected selectPlatform(platform: Platform): void {
    this.hasSelectedPlatform.set(true);
    this.stopPlatformRotation();
    this.activePlatform.set(platform);
  }

  private stopPlatformRotation(): void {
    clearInterval(this.platformRotation);
    this.platformRotation = undefined;
  }
}
