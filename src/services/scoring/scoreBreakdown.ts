import type { DetectionResult } from '@/services/detection'
import { scoringRules, type ScoringContext } from './scoringRules'

export type ScoreDeduction = {
  id: string
  title: string
  description: string
  penalty: number
}

export type SkippedScoreFactor = {
  id: string
  title: string
  description: string
}

export function getScoreDeductions(
  result: DetectionResult,
  context?: ScoringContext,
): ScoreDeduction[] {
  return scoringRules
    .filter((rule) => rule.applies(result, context))
    .map((rule) => ({
      id: rule.id,
      title: rule.title,
      description: rule.description,
      penalty: rule.penalty,
    }))
}

export function getSkippedScoreFactors(
  result: DetectionResult,
  context?: ScoringContext,
): SkippedScoreFactor[] {
  const factors = scoringRules
    .filter((rule) => !rule.applies(result, context))
    .map((rule) => ({
      id: rule.id,
      title: rule.title,
      description: rule.skippedDescription?.(result, context),
    }))
    .filter((factor): factor is SkippedScoreFactor => Boolean(factor.description))

  if (!result.gpc && result.gpcAvailable !== true) {
    factors.push({
      id: 'gpc-unavailable',
      title: 'Global Privacy Control could not be checked',
      description: 'This browser did not expose its GPC setting to the scan.',
    })
  }

  factors.push({
    id: 'third-party-cookie-setting',
    title: 'Third-party cookie setting could not be checked',
    description: 'Review your browser settings to see whether it blocks third-party cookies.',
  }, {
    id: 'fingerprinting-protection',
    title: 'Fingerprinting protection could not be verified',
    description: 'The available browser signals cannot establish how easily sites can recognize this setup.',
  })

  return factors
}
