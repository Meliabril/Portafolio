import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Header } from '../../components/header/header';
import { Sidebar } from '../../components/sidebar/sidebar';
import { About } from '../../components/about/about';
import { Skills } from '../../components/skills/skills';
import { Projects } from '../../components/projects/projects';
import { Education } from '../../components/education/education';
import { profile } from '../../data/portfolio-data';

@Component({
  selector: 'app-home-page',
  imports: [Header, Sidebar, About, Skills, Projects, Education],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly currentYear = new Date().getFullYear();
  protected readonly profileName = profile.name;
}
