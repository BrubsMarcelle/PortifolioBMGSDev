import { Component, signal } from '@angular/core';
import { PORTFOLIO_DATA, ProjectsData } from '../../data/portfolio.data';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  readonly projects = signal<ProjectsData>(PORTFOLIO_DATA.projects);
}
