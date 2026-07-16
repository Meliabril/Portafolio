import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { LanguageService } from '../../../../core/language.service';
import { portfolioData } from '../../data/portfolio-data';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  private readonly langService = inject(LanguageService);

  protected readonly t = this.langService.t;
  protected readonly isEn = this.langService.isEn;
  protected readonly skills = computed(() => portfolioData[this.langService.currentLang()].skills);
}
