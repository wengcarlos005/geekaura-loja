import { describe, expect, it } from 'vitest';
import { emCampanhaDeNatal } from '../src/lib/natal';

describe('campanha de Natal', () => {
  it('vai de 1º de novembro até 25 de dezembro, no horário de Brasília', () => {
    expect(emCampanhaDeNatal(Date.parse('2026-10-31T12:00:00Z'))).toBe(false);
    expect(emCampanhaDeNatal(Date.parse('2026-11-01T04:00:00Z'))).toBe(true);
    expect(emCampanhaDeNatal(Date.parse('2026-12-25T23:00:00Z'))).toBe(true);
    expect(emCampanhaDeNatal(Date.parse('2026-12-26T04:00:00Z'))).toBe(false);
    expect(emCampanhaDeNatal(Date.parse('2026-12-26T02:00:00Z'))).toBe(true);
  });
});
