import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { LanguageService } from '../../../../core/language.service';
import { portfolioData } from '../../data/portfolio-data';

@Component({
  selector: 'app-education',
  templateUrl: './education.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Education {
  private readonly langService = inject(LanguageService);

  protected readonly t = this.langService.t;
  protected readonly isEn = this.langService.isEn;
  protected readonly education = computed(() => portfolioData[this.langService.currentLang()].education);
  protected readonly achievements = computed(() => portfolioData[this.langService.currentLang()].achievements);
}
