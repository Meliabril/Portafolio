import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { LanguageService } from '../../../../core/language.service';
import { portfolioData } from '../../data/portfolio-data';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  private readonly langService = inject(LanguageService);

  protected readonly t = this.langService.t;
  protected readonly profile = computed(() => portfolioData[this.langService.currentLang()].profile);
  protected readonly personalInfo = computed(() => portfolioData[this.langService.currentLang()].personalInfo);
  protected readonly techStack = computed(() => portfolioData[this.langService.currentLang()].techStack);
  protected readonly languages = computed(() => portfolioData[this.langService.currentLang()].languages);
  protected readonly interests = computed(() => portfolioData[this.langService.currentLang()].interests);
}
