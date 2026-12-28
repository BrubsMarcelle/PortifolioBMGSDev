import { Injectable } from '@angular/core';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const ENDPOINT = '/api/chat';
const ERRO_PADRAO = 'Não consegui responder agora. Tente de novo em instantes.';

@Injectable({ providedIn: 'root' })
export class ChatService {
  async send(messages: ChatMessage[]): Promise<string> {
    let response: Response;
    try {
      response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages }),
      });
    } catch {
      throw new Error('Sem conexão com o assistente. Verifique sua internet.');
    }

    const body = await response.json().catch(() => null);
    if (!response.ok) {
      const detail = typeof body?.detail === 'string' ? body.detail : ERRO_PADRAO;
      throw new Error(detail);
    }
    if (typeof body?.reply !== 'string') {
      throw new Error(ERRO_PADRAO);
    }
    return body.reply;
  }
}
