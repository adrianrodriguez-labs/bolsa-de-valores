import type { RiskProfile } from '@bolsabo/shared';

export interface RiskQuestionnaire {
  /** Edad del usuario */
  age: number;
  /** Horizonte en años (1 = corto, 10+ = largo) */
  horizonYears: number;
  /** ¿Cuánto soportaría perder en un mal año? 5 | 10 | 20 | 30 (%) */
  lossTolerancePct: number;
  /** Experiencia en inversiones: 'ninguna' | 'poca' | 'media' | 'alta' */
  experience: 'ninguna' | 'poca' | 'media' | 'alta';
  /** % de ingresos que puede destinar a inversión */
  incomeToInvestPct: number;
}

const EXPERIENCE_WEIGHT: Record<RiskQuestionnaire['experience'], number> = {
  ninguna: 0,
  poca: 1,
  media: 2,
  alta: 3,
};

/**
 * Calcula perfil de riesgo con scoring simple.
 * Devuelve conservador / moderado / agresivo.
 */
export function scoreRiskProfile(q: RiskQuestionnaire): RiskProfile {
  if (q.age < 0 || q.age > 120) throw new Error('invalid age');
  if (q.horizonYears < 0) throw new Error('invalid horizon');

  let score = 0;

  // Horizonte: más años → más riesgo tolerable
  score += Math.min(q.horizonYears, 20) * 2;

  // Edad: más joven → más riesgo tolerable
  score += Math.max(0, 60 - q.age);

  // Tolerancia a pérdidas
  score += q.lossTolerancePct * 1.5;

  // Experiencia
  score += EXPERIENCE_WEIGHT[q.experience] * 10;

  // Porcentaje de ingreso invertible
  score += Math.min(q.incomeToInvestPct, 30);

  if (score < 60) return 'conservador';
  if (score < 110) return 'moderado';
  return 'agresivo';
}
