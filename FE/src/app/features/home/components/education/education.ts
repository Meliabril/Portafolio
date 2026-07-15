import { Component, ChangeDetectionStrategy } from '@angular/core';
import { education, achievements } from '../../data/portfolio-data';

@Component({
  selector: 'app-education',
  templateUrl: './education.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Education {
  protected readonly education = education;
  protected readonly achievements = achievements;
}
