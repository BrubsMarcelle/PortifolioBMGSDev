import { Injectable } from '@angular/core';
import {
  ASSISTANT_CONTACT,
  ASSISTANT_FALLBACK,
  ASSISTANT_TOPICS,
  AssistantTopic,
  TECH_SKILLS,
  TechSkill,
} from '../data/assistant.data';

/** Deixa o texto comparável: minúsculas, sem acento e com espaços simples. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9#.+\- ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Procura a palavra ou expressão inteira (não acha "java" dentro de "javascript"). */
function wordPattern(term: string): RegExp {
  return new RegExp(`(?<![a-z0-9#])${escapeRegExp(term)}(?![a-z0-9#])`, 'g');
}

function hasWord(text: string, term: string): boolean {
  return wordPattern(term).test(text);
}

interface SkillMatch {
  skill: TechSkill;
}

/**
 * Tecnologias citadas no texto. Os nomes mais longos são procurados primeiro e
 * apagados do texto, para "azure devops" não contar também como "azure".
 */
export function findSkills(normalizedText: string): TechSkill[] {
  const entries = TECH_SKILLS.flatMap((skill) =>
    skill.aliases.map((alias) => ({ skill, alias: normalize(alias) || alias })),
  ).sort((a, b) => b.alias.length - a.alias.length);

  let text = ` ${normalizedText} `;
  const found = new Map<string, SkillMatch>();
  for (const { skill, alias } of entries) {
    const pattern = wordPattern(alias);
    if (pattern.test(text)) {
      found.set(skill.label, { skill });
      text = text.replace(wordPattern(alias), ' ');
    }
  }
  // mantém a ordem do cadastro, que agrupa o que ela tem e o que não tem
  return TECH_SKILLS.filter((skill) => found.has(skill.label));
}

export function findTopic(normalizedText: string): AssistantTopic | null {
  let best: AssistantTopic | null = null;
  let bestScore = 0;
  for (const topic of ASSISTANT_TOPICS) {
    const score = topic.keywords
      .filter((keyword) => hasWord(normalizedText, keyword))
      .reduce((total, keyword) => total + keyword.length, 0);
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  return best;
}

const JOB_HINTS = [
  'vaga',
  'requisitos',
  'requisito',
  'serve para',
  'serve pra',
  'combina',
  'encaixa',
  'descricao',
  'responsabilidades',
  'diferencial',
  'diferenciais',
];

function looksLikeJob(text: string): boolean {
  return text.length > 160 || JOB_HINTS.some((hint) => hasWord(text, hint));
}

function jobNotes(text: string): string[] {
  const notes: string[] = [];

  if (['senior', 'sr', 'especialista', 'lead', 'tech lead'].some((w) => hasWord(text, w))) {
    notes.push(
      'A vaga é de nível sênior. Hoje ela é júnior, então provavelmente não é o encaixe ideal.',
    );
  } else if (['pleno', 'pl', 'mid', 'mid-level'].some((w) => hasWord(text, w))) {
    notes.push(
      'A vaga é de nível pleno, um passo acima do nível atual dela (júnior). Pelo que combina, pode valer a conversa.',
    );
  } else if (['junior', 'jr', 'estagio', 'estagiario', 'trainee'].some((w) => hasWord(text, w))) {
    notes.push('O nível júnior combina com o momento dela.');
  }

  const asksEnglish = hasWord(text, 'ingles') || hasWord(text, 'english');
  const highEnglish = [
    'avancado',
    'fluente',
    'fluencia',
    'fluent',
    'advanced',
    'intermediario',
    'intermediate',
    'conversacao',
  ].some((w) => hasWord(text, w));
  if (asksEnglish && highEnglish) {
    notes.push('A vaga pede inglês intermediário ou avançado. O inglês dela é básico, em estudo.');
  }

  if (['presencial', 'hibrido', 'hibrida', 'on-site', 'onsite'].some((w) => hasWord(text, w))) {
    notes.push(
      'A vaga cita trabalho presencial ou híbrido. Ela mora em São José dos Campos (SP) e prefere remoto.',
    );
  } else if (['remoto', 'remota', 'remote', 'home office'].some((w) => hasWord(text, w))) {
    notes.push('Trabalho remoto combina com a preferência dela.');
  }

  if (hasWord(text, 'pcd')) {
    notes.push('Ela é pessoa com TEA e pode concorrer a vagas PCD.');
  }
  return notes;
}

function missingLabel(skill: TechSkill): string {
  return skill.similar
    ? `${skill.label} (mais próximo que ela tem: ${skill.similar})`
    : skill.label;
}

function jobAnswer(skills: TechSkill[], notes: string[]): string {
  const has = skills.filter((s) => s.has).map((s) => s.label);
  const missing = skills.filter((s) => !s.has).map(missingLabel);
  const match = ['Dei uma farejada na vaga e comparei com o currículo da Bruna:'];
  if (has.length) match.push(`Tem: ${has.join(', ')}.`);
  if (missing.length) match.push(`Não aparece no currículo: ${missing.join('; ')}.`);
  if (!has.length && !missing.length) {
    match.push(
      'Não encontrei tecnologias conhecidas nesse texto. Ela trabalha principalmente com Angular, TypeScript, Python (FastAPI) e C#/.NET.',
    );
  }
  const blocks = [match.join('\n')];
  if (notes.length) blocks.push(notes.join('\n'));
  blocks.push(
    `Eu só comparo as palavras da vaga, então vale conversar com ela:\n${ASSISTANT_CONTACT}`,
  );
  return blocks.join('\n\n');
}

function skillAnswer(skills: TechSkill[]): string {
  return skills
    .map((s) => {
      if (s.has) return `Sim, ${s.label} está no currículo da Bruna${s.note ? `: ${s.note}` : '.'}`;
      const extra = [s.note, s.similar ? `O mais próximo que ela tem é ${s.similar}.` : '']
        .filter(Boolean)
        .join(' ');
      return `${s.label} não aparece no currículo da Bruna.${extra ? ` ${extra}` : ''}`;
    })
    .join('\n');
}

/** Assistente do portfólio sem IA: respostas prontas e comparação de vagas por palavras. */
@Injectable({ providedIn: 'root' })
export class AssistantService {
  reply(question: string): string {
    const text = normalize(question);
    if (!text) return ASSISTANT_FALLBACK;

    const skills = findSkills(text);
    if (looksLikeJob(text)) {
      const notes = jobNotes(text);
      if (skills.length || notes.length) return jobAnswer(skills, notes);
    }
    if (skills.length) return skillAnswer(skills);

    return findTopic(text)?.answer ?? ASSISTANT_FALLBACK;
  }
}
