import { Component, ChangeDetectionStrategy, HostListener, ElementRef, inject, signal, computed } from '@angular/core';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { LanguageService } from '../../../../core/language.service';
import { portfolioData } from '../../data/portfolio-data';

@Component({
  selector: 'app-header',
  imports: [ThemeToggle],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly elementRef = inject(ElementRef);
  private readonly langService = inject(LanguageService);

  protected readonly currentLang = this.langService.currentLang;
  protected readonly t = this.langService.t;
  protected readonly profile = computed(() => portfolioData[this.langService.currentLang()].profile);

  readonly isDropdownOpen = signal(false);

  toggleDropdown(event: Event) {
    event.stopPropagation();
    this.isDropdownOpen.update((open) => !open);
  }

  closeDropdown() {
    this.isDropdownOpen.set(false);
  }

  toggleLanguage() {
    this.langService.toggleLanguage();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isDropdownOpen.set(false);
    }
  }
}
