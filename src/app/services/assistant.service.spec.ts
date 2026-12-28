import { AssistantService, findSkills, normalize } from './assistant.service';
import { ASSISTANT_FALLBACK } from '../data/assistant.data';

describe('AssistantService', () => {
  const assistant = new AssistantService();

  it('normalizes accents, case and punctuation', () => {
    expect(normalize('  Ela fala INGLÊS?! ')).toBe('ela fala ingles');
  });

  it('answers topics by keyword', () => {
    expect(assistant.reply('Qual a formação dela?')).toContain('Ciência da Computação');
    expect(assistant.reply('Ela trabalha remoto?')).toContain('prefere trabalho remoto');
    expect(assistant.reply('Como falo com ela?')).toContain('WhatsApp');
    expect(assistant.reply('Ela pode concorrer a vaga PCD?')).toContain('PCD');
    expect(assistant.reply('Qual o nível de inglês?')).toContain('inglês básico');
  });

  it('answers about a single technology honestly', () => {
    expect(assistant.reply('Ela sabe Python?')).toContain('Sim, Python');
    const java = assistant.reply('E Java?');
    expect(java).toContain('Java não aparece no currículo da Bruna');
    expect(java).toContain('C#/.NET');
  });

  it('does not confuse similar names', () => {
    const labels = (q: string) => findSkills(normalize(q)).map((s) => s.label);
    expect(labels('javascript')).toEqual(['JavaScript']);
    expect(labels('Azure DevOps')).toEqual(['Azure DevOps']);
    expect(labels('React Native')).toEqual(['React Native']);
    expect(labels('SQL Server')).toEqual(['SQL Server']);
    expect(labels('C# e .NET')).toEqual(['C#', '.NET']);
  });

  it('compares a pasted job description', () => {
    const vaga =
      'Vaga: Desenvolvedor(a) Full Stack Sênior. Requisitos: Angular, TypeScript, Java com Spring Boot, ' +
      'Docker e AWS. Inglês avançado. Modelo híbrido em São Paulo.';
    const reply = assistant.reply(vaga);
    expect(reply).toContain('Tem: Angular, TypeScript, Docker.');
    expect(reply).toContain('Java (mais próximo que ela tem: C#/.NET)');
    expect(reply).toContain('AWS');
    expect(reply).toContain('nível sênior');
    expect(reply).toContain('inglês intermediário ou avançado');
    expect(reply).toContain('prefere remoto');
  });

  it('handles the "Angular pleno" suggestion as a job question', () => {
    const reply = assistant.reply('Ela serve para uma vaga de Angular pleno?');
    expect(reply).toContain('Tem: Angular.');
    expect(reply).toContain('nível pleno');
  });

  it('speaks as Layka', () => {
    expect(assistant.reply('Quem é você?')).toContain('Eu sou a Layka');
    expect(assistant.reply('Qual projeto ela mais se orgulha?')).toContain('backoffice');
    expect(assistant.reply('Ela serve para uma vaga de Angular pleno?')).toContain('farejada');
  });

  it('falls back to contact info when it does not know', () => {
    expect(assistant.reply('Qual a comida favorita dela?')).toBe(ASSISTANT_FALLBACK);
    expect(assistant.reply('   ')).toBe(ASSISTANT_FALLBACK);
  });
});
