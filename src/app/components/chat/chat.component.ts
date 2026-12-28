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
import { ASSISTANT_GREETING, ASSISTANT_SUGGESTIONS } from '../../data/assistant.data';
import { AssistantService } from '../../services/assistant.service';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
  host: { '(document:keydown.escape)': 'close()' },
})
export class ChatComponent {
  private readonly assistant = inject(AssistantService);
  private readonly injector = inject(Injector);

  protected readonly greeting = ASSISTANT_GREETING;
  protected readonly suggestions = ASSISTANT_SUGGESTIONS;
  protected readonly isOpen = signal(false);
  protected readonly messages = signal<ChatMessage[]>([]);
  protected readonly draft = signal('');
  protected readonly canSend = computed(() => this.draft().trim().length > 0);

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
      this.submit();
    }
  }

  protected ask(question: string): void {
    this.draft.set(question);
    this.submit();
  }

  protected submit(): void {
    const text = this.draft().trim();
    if (!text) return;

    const reply = this.assistant.reply(text);
    this.messages.update((list) => [
      ...list,
      { role: 'user', content: text },
      { role: 'assistant', content: reply },
    ]);
    this.draft.set('');
    this.scrollToEnd();
  }

  /** Rola até o começo da última pergunta, para a resposta ser lida do início. */
  private scrollToEnd(): void {
    afterNextRender(
      () => {
        const log = this.log()?.nativeElement;
        if (!log) return;
        const questions = log.querySelectorAll<HTMLElement>('.msg--user');
        const last = questions[questions.length - 1];
        log.scrollTop = last ? last.offsetTop - log.offsetTop - 8 : log.scrollHeight;
      },
      { injector: this.injector },
    );
  }
}
