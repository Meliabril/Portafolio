import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { profile } from '../../data/portfolio-data';

@Component({
  selector: 'app-header',
  imports: [ThemeToggle],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  protected readonly profile = profile;
}
