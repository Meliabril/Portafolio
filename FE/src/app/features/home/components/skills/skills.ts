import { Component, ChangeDetectionStrategy } from '@angular/core';
import { skills } from '../../data/portfolio-data';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly skills = skills;
}
