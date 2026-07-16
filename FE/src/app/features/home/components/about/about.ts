import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { LanguageService } from '../../../../core/language.service';
import { portfolioData } from '../../data/portfolio-data';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  private readonly langService = inject(LanguageService);

  protected readonly t = this.langService.t;
  protected readonly profile = computed(() => portfolioData[this.langService.currentLang()].profile);
}
