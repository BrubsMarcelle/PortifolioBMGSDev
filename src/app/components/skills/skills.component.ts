import { Component, signal } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  protected readonly skills = signal(PORTFOLIO_DATA.skills);
}
