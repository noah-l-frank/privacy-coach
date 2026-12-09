import type { DetectionResult } from '@/services/detection'

export type ScoringRule = {
  id: string
  title: string
  description: string
  penalty: number
  applies: (result: DetectionResult, context?: ScoringContext) => boolean
  skippedDescription?: (result: DetectionResult, context?: ScoringContext) => string | null
}

export type ScoringContext = {
  isDevelopmentServer?: boolean
}

function isDevelopmentServer(context?: ScoringContext): boolean {
  return context?.isDevelopmentServer === true
}

export const scoringRules: ScoringRule[] = [
  {
    id: 'google-chrome',
    title: 'Google Chrome detected',
    description:
      'Chrome is widely compatible, but its default ecosystem and tracking model are less privacy-focused than dedicated privacy browsers.',
    penalty: 15,
    applies: (result) => result.browser === 'chrome',
  },

  {
    id: 'opera',
    title: 'Opera detected',
    description:
      'Opera is Chromium-based and does not provide the same privacy defaults as stronger privacy-focused browsers.',
    penalty: 12,
    applies: (result) => result.browser === 'opera',
  },

  {
    id: 'microsoft-edge',
    title: 'Microsoft Edge detected',
    description:
      'Edge is Chromium-based and includes Microsoft account and service integrations that can increase data exposure.',
    penalty: 10,
    applies: (result) => result.browser === 'edge',
  },

  {
    id: 'brave',
    title: 'Brave detected',
    description:
      'Brave has stronger privacy defaults than most Chromium browsers, but it still exposes some Chromium-based browser signals.',
    penalty: 5,
    applies: (result) => result.browser === 'brave',
  },

  {
    id: 'no-https',
    title: 'Connection is not HTTPS',
    description:
      'Without HTTPS, pages can be easier to inspect or manipulate on the network path.',
    penalty: 25,
    applies: (result, context) => !result.https && !isDevelopmentServer(context),
    skippedDescription: (result, context) => {
      if (result.https) return 'This connection already uses HTTPS.'
      if (isDevelopmentServer(context)) {
        return 'Local development HTTP is ignored so it does not distort the production score.'
      }

      return null
    },
  },

  {
    id: 'gpc-disabled',
    title: 'Global Privacy Control is disabled',
    description:
      'GPC sends a privacy preference signal to websites that support or legally recognize it.',
    penalty: 10,
    applies: (result) => result.gpcAvailable === true && !result.gpc,
  },

]
