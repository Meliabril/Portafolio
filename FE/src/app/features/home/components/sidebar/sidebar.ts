import { Component, ChangeDetectionStrategy } from '@angular/core';
import { personalInfo, techStack, languages, interests, profile } from '../../data/portfolio-data';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  protected readonly personalInfo = personalInfo;
  protected readonly techStack = techStack;
  protected readonly languages = languages;
  protected readonly interests = interests;
  protected readonly profile = profile;
}
