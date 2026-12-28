import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { ChatMessage, ChatService } from '../../services/chat.service';

const SUGESTOES = [
  'Quais tecnologias ela usa no dia a dia?',
  'Conta sobre o sistema de check-in gamificado.',
  'Ela serve para uma vaga de Angular pleno?',
  'Como posso falar com ela?',
];

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
  host: { '(document:keydown.escape)': 'close()' },
})
export class ChatComponent {
  private readonly chat = inject(ChatService);
  private readonly injector = inject(Injector);

  protected readonly suggestions = SUGESTOES;
  protected readonly isOpen = signal(false);
  protected readonly messages = signal<ChatMessage[]>([]);
  protected readonly draft = signal('');
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly canSend = computed(() => !this.loading() && this.draft().trim().length > 0);

  private readonly input = viewChild<ElementRef<HTMLTextAreaElement>>('input');
  private readonly log = viewChild<ElementRef<HTMLElement>>('log');
  private readonly toggleButton = viewChild<ElementRef<HTMLButtonElement>>('launcher');

  protected toggle(): void {
    if (this.isOpen()) {
      this.close();
    } else {
      this.isOpen.set(true);
      afterNextRender(() => this.input()?.nativeElement.focus(), { injector: this.injector });
    }
  }

  protected close(): void {
    if (!this.isOpen()) return;
    this.isOpen.set(false);
    this.toggleButton()?.nativeElement.focus();
  }

  protected onInput(event: Event): void {
    this.draft.set((event.target as HTMLTextAreaElement).value);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void this.submit();
    }
  }

  protected ask(question: string): void {
    this.draft.set(question);
    void this.submit();
  }

  protected async submit(): Promise<void> {
    const text = this.draft().trim();
    if (!text || this.loading()) return;

    const history: ChatMessage[] = [...this.messages(), { role: 'user', content: text }];
    this.messages.set(history);
    this.draft.set('');
    this.error.set(null);
    this.loading.set(true);
    this.scrollToEnd();

    try {
      const reply = await this.chat.send(history);
      this.messages.update((list) => [...list, { role: 'assistant', content: reply }]);
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Algo deu errado.');
      // devolve a pergunta para a pessoa tentar de novo
      this.messages.set(history.slice(0, -1));
      this.draft.set(text);
    } finally {
      this.loading.set(false);
      this.scrollToEnd();
    }
  }

  private scrollToEnd(): void {
    afterNextRender(
      () => {
        const el = this.log()?.nativeElement;
        if (el) el.scrollTop = el.scrollHeight;
      },
      { injector: this.injector },
    );
  }
}
