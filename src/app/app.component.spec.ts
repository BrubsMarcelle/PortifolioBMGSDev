import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { PORTFOLIO_DATA } from './data/portfolio.data';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the portfolio app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all sections, headings hierarchy (h1 -> h2 -> h3), chips and accessible SVG landmarks', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const normalize = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();

    expect(normalize(el.querySelector('header .site-header__logo')?.textContent)).toBe('BMGS.dev');
    expect(el.querySelector('nav[aria-label="Seções"]')?.querySelectorAll('a').length).toBe(5);

    const headings = Array.from(el.querySelectorAll('h1, h2, h3')).map(
      (h) => `${h.tagName}:${normalize(h.textContent)}`,
    );
    expect(headings).toEqual([
      'H1:BrunaMarcelle.',
      'H2:Do atendimento ao código, sempre perto de quem usa.',
      'H2:Cada estrela, uma ferramenta que eu uso.',
      'H3:Front-end',
      'H3:Back-end e integrações',
      'H3:Dados e cloud',
      'H3:Qualidade e times',
      'H3:IA e automação',
      'H2:Minha órbita na DM.',
      'H3:Desenvolvedora de Software I',
      'H3:Assistente de Desenvolvimento I',
      'H3:Consultora de Atendimento I e II (SAC)',
      'H2:Missões lançadas.',
      'H3:Squad Atendimentos — Treinamento Cognitivo',
      'H3:Cognitivo Treinamento Frontend',
      'H3:design-system-bmgsdev',
      'H3:API de estudos para neurodivergentes',
      'H2:Modo firestarter: ligado.',
      'H2:Bora construir algo que brilhe?',
    ]);

    expect(el.querySelector('#inicio svg[role="img"]')?.getAttribute('aria-label')).toBe(
      'Galáxia espiral com nebulosa, estrelas e um sistema planetário com planeta de anéis em tons de dourado, coral, lavanda e aurora',
    );
    expect(el.querySelector('section[aria-labelledby="fora"]')).toBeTruthy();
    expect(el.querySelectorAll('.chip').length).toBe(50);
    expect(normalize(el.querySelector('.footer__note')?.textContent)).toBe(
      'Feito com Angular, café e poeira de estrelas · São José dos Campos, SP',
    );
  });

  it('should add target="_blank" and rel="noopener noreferrer" to external links and keep mailto internal', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const externalAnchors = Array.from(el.querySelectorAll('a')).filter((a) =>
      a.getAttribute('href')?.startsWith('https://'),
    );
    expect(externalAnchors.length).toBe(7);
    for (const repo of [
      'squad-atendimentos-treinamento-cognitivo',
      'cognitivo-treinamento-frontend',
      'design-system-bmgsdev',
      'api-estudos-neurodivergentes-programacao',
    ]) {
      expect(el.querySelector(`a[href="https://github.com/BrubsMarcelle/${repo}"]`)).toBeTruthy();
    }
    for (const anchor of externalAnchors) {
      expect(anchor.getAttribute('target')).toBe('_blank');
      expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
    }

    const mailtoAnchor = el.querySelector('a[href^="mailto:"]');
    expect(mailtoAnchor).toBeTruthy();
    expect(mailtoAnchor?.hasAttribute('target')).toBe(false);
  });

  it('should show availability and offer the resume download in the hero and in contact', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.hero__status')?.textContent?.trim()).toBe(
      'Disponível para novas oportunidades',
    );
    const downloads = el.querySelectorAll('a[href="curriculo-bruna-marcelle.pdf"]');
    expect(downloads.length).toBe(2);
    for (const a of Array.from(downloads)) {
      expect(a.getAttribute('download')).toBe('Curriculo-Bruna-Marcelle.pdf');
    }
  });

  it('should keep unique SVG defs IDs across the page', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const requiredIds = ['heroNebula', 'heroCore', 'heroBlur', 'fsSky', 'fsGlow', 'fsFloor'];
    for (const id of requiredIds) {
      expect(el.querySelectorAll(`#${id}`).length).toBe(1);
    }
  });
});

describe('ProjectsComponent', () => {
  it('should render an <img> with object-fit cover class when project.image is provided and placeholder text otherwise', async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.componentInstance.projects.set({
      ...PORTFOLIO_DATA.projects,
      items: [
        {
          ...PORTFOLIO_DATA.projects.items[0],
          image: 'assets/planner.png',
        },
        PORTFOLIO_DATA.projects.items[1],
      ],
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const slots = (fixture.nativeElement as HTMLElement).querySelectorAll('[data-picture-slot]');
    const firstImg = slots[0].querySelector('img');
    expect(firstImg).toBeTruthy();
    expect(firstImg?.getAttribute('src')).toBe('assets/planner.png');
    expect(firstImg?.classList.contains('projects__img')).toBe(true);
    expect(slots[1].querySelector('img')).toBeNull();
    expect(slots[1].textContent?.trim()).toBe('Print do Cognitivo Treinamento');
  });
});
