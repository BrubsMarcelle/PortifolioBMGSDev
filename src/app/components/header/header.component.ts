import { Component, signal } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly header = signal(PORTFOLIO_DATA.header);
}
