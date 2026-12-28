import { TestBed } from '@angular/core/testing';
import { ChatComponent } from './chat.component';
import { ChatService } from '../../services/chat.service';

describe('ChatComponent', () => {
  let send: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    send = vi.fn();
    await TestBed.configureTestingModule({
      imports: [ChatComponent],
      providers: [{ provide: ChatService, useValue: { send } }],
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
    expect(opened.el.querySelectorAll('.suggestion').length).toBe(4);
  });

  it('sends a suggestion and shows the reply', async () => {
    send.mockResolvedValue('Ela usa Angular, .NET e Python.');
    const { fixture, el } = await open();

    el.querySelector<HTMLButtonElement>('.suggestion')!.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(send).toHaveBeenCalledWith([
      { role: 'user', content: 'Quais tecnologias ela usa no dia a dia?' },
    ]);
    const texts = Array.from(el.querySelectorAll('.msg')).map((m) => m.textContent?.trim());
    expect(texts.at(-1)).toContain('Ela usa Angular, .NET e Python.');
    expect(el.querySelectorAll('.suggestion').length).toBe(0);
  });

  it('shows the error and keeps the question to retry', async () => {
    send.mockRejectedValue(new Error('Muitas perguntas seguidas.'));
    const { fixture, el } = await open();

    el.querySelector<HTMLButtonElement>('.suggestion')!.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(el.querySelector('[role="alert"]')?.textContent).toContain('Muitas perguntas seguidas.');
    expect(el.querySelector<HTMLTextAreaElement>('textarea')!.value).toBe(
      'Quais tecnologias ela usa no dia a dia?',
    );
    expect(el.querySelectorAll('.msg--user').length).toBe(0);
  });
});
