import type { DetectionResult } from '@/services/detection'
import type { FollowUpQuestion } from './types'
import { questionContent } from './questionContent'
import { questionFlow } from './questionFlow'

export function getNextFollowUpQuestion(
  result: DetectionResult,
  answers: Record<string, string>,
): FollowUpQuestion | null {
  const nextQuestionRule = questionFlow.find((rule) => rule.shouldAsk({ result, answers }))

  if (!nextQuestionRule) return null

  return questionContent[nextQuestionRule.id]
}

export function countAnsweredQuestions(answers: Record<string, string>): number {
  return Object.values(questionContent).filter((question) =>
    'items' in question
      ? question.items.every(({ id }) => Boolean(answers[id]))
      : Boolean(answers[question.id]),
  ).length
}
