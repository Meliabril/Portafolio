import { Component, ChangeDetectionStrategy } from '@angular/core';
import { profile } from '../../data/portfolio-data';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly profile = profile;
}
