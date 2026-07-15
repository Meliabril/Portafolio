import { Component, ChangeDetectionStrategy } from '@angular/core';
import { projects } from '../../data/portfolio-data';
import { Project } from '../../models/portfolio.models';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly projects: Project[] = projects;
}
