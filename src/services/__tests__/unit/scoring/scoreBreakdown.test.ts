import { describe, expect, it } from 'vitest'
import {
  getScoreDeductions,
  getSkippedScoreFactors,
} from '../../../scoring'
import type { DetectionResult } from '../../../detection'

function createDetectionResult(overrides: Partial<DetectionResult> = {}): DetectionResult {
  return {
    browserFamily: 'firefox',
    browser: 'firefox',
    os: 'linux',
    gpc: true,
    cookiesEnabled: false,
    https: true,
    fingerprintingExposure: {
      deviceMemory: false,
      hardwareConcurrency: false,
      webGl: false,
      canvas: false,
      audioContext: false,
      screen: false,
      timezone: false,
      languages: false,
      platform: false,
      touchSupport: false,
      ...overrides.fingerprintingExposure,
    },
    cookieSettings: {
      cookiesEnabled: false,
      firstPartyCookieWritable: false,
      sessionCookieWritable: false,
      persistentCookieWritable: false,
      ...overrides.cookieSettings,
    },
    ...overrides,
  }
}

describe('score breakdown', () => {
  it('returns deductions with user-facing explanations', () => {
    const deductions = getScoreDeductions(createDetectionResult({
      browser: 'chrome',
      browserFamily: 'chromium',
      gpc: false,
      gpcAvailable: true,
    }))

    expect(deductions).toEqual([
      expect.objectContaining({ id: 'google-chrome', penalty: 15 }),
      expect.objectContaining({ id: 'gpc-disabled', penalty: 10 }),
    ])
  })

  it('explains which settings could not be verified and leaves them out of deductions', () => {
    const result = createDetectionResult({ gpc: false, gpcAvailable: false })

    expect(getSkippedScoreFactors(result).map(({ id }) => id)).toEqual([
      'no-https',
      'gpc-unavailable',
      'third-party-cookie-setting',
      'fingerprinting-protection',
    ])
    expect(getScoreDeductions(result)).toEqual([])
  })

  it('does not list a known GPC signal as unavailable', () => {
    for (const gpc of [true, false]) {
      const factors = getSkippedScoreFactors(createDetectionResult({ gpc, gpcAvailable: true }))

      expect(factors.map(({ id }) => id)).not.toContain('gpc-unavailable')
    }
  })

  it('explains why HTTP development builds do not incur the HTTPS penalty', () => {
    expect(getSkippedScoreFactors(createDetectionResult({ https: false }), {
      isDevelopmentServer: true,
    })).toContainEqual(expect.objectContaining({ id: 'no-https' }))
  })
})
