import { TestBed } from '@angular/core/testing';
import { ChatComponent } from './chat.component';

describe('ChatComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatComponent],
    }).compileComponents();
  });

  async function open() {
    const fixture = TestBed.createComponent(ChatComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector<HTMLButtonElement>('.launcher')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    return { fixture, el };
  }

  it('starts closed and opens the dialog from the launcher', async () => {
    const fixture = TestBed.createComponent(ChatComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('[role="dialog"]')).toBeNull();
    expect(el.querySelector('.launcher')?.getAttribute('aria-expanded')).toBe('false');

    const opened = await open();
    expect(opened.el.querySelector('[role="dialog"]')).toBeTruthy();
    expect(opened.el.querySelectorAll('.suggestion').length).toBe(7);
    expect(opened.el.querySelector('.msg--assistant')?.textContent).toContain('Eu sou a Layka');
  });

  it('answers a suggestion locally, without calling any API', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const { fixture, el } = await open();

    el.querySelector<HTMLButtonElement>('.suggestion')!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const texts = Array.from(el.querySelectorAll('.msg')).map((m) => m.textContent?.trim() ?? '');
    expect(texts.at(-2)).toContain('Quais tecnologias ela usa no dia a dia?');
    expect(texts.at(-1)).toContain('Angular');
    const remaining = Array.from(el.querySelectorAll('.suggestion')).map((b) =>
      b.textContent?.trim(),
    );
    expect(remaining.length).toBe(6);
    expect(remaining).not.toContain('Quais tecnologias ela usa no dia a dia?');
    expect(el.querySelector('.panel__more')).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it('answers a typed question with Enter and clears the field', async () => {
    const { fixture, el } = await open();
    const textarea = el.querySelector<HTMLTextAreaElement>('textarea')!;
    textarea.value = 'Ela sabe Java?';
    textarea.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    await fixture.whenStable();

    const last = Array.from(el.querySelectorAll('.msg--assistant')).at(-1)?.textContent ?? '';
    expect(last).toContain('Java não aparece no currículo da Bruna');
    expect(textarea.value).toBe('');
  });

  it('removes each answered suggestion and hides the menu when all were asked', async () => {
    const { fixture, el } = await open();
    for (let i = 0; i < 7; i++) {
      el.querySelector<HTMLButtonElement>('.suggestion')!.click();
      fixture.detectChanges();
      await fixture.whenStable();
      expect(el.querySelectorAll('.suggestion').length).toBe(6 - i);
    }
    expect(el.querySelector('.panel__more')).toBeNull();
  });
});
