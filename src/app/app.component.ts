import { Component } from '@angular/core';
import { StarfieldComponent } from './components/starfield/starfield.component';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { TimelineComponent } from './components/timeline/timeline.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { OfflineComponent } from './components/offline/offline.component';
import { FooterComponent } from './components/footer/footer.component';
import { ChatComponent } from './components/chat/chat.component';

@Component({
  selector: 'app-root',
  imports: [
    StarfieldComponent,
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    TimelineComponent,
    ProjectsComponent,
    OfflineComponent,
    FooterComponent,
    ChatComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}

export { AppComponent as App };
