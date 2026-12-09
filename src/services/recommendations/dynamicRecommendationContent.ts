import type { DetectionResult } from '@/services/detection'
import type { Recommendation } from './types'

export function enhanceRecommendation(
  recommendation: Recommendation,
  result: DetectionResult,
): Recommendation {
  if (!recommendation.dynamic) {
    return recommendation
  }

  if (recommendation.id === 'reduce-cookies') {
    return {
      ...recommendation,

      steps: getCookieSteps(result.browser),

      links: [getCookieLink(result.browser)],
    }
  }

  if (recommendation.id === 'enable-gpc') {
    return {
      ...recommendation,
      steps: getGpcSteps(result.browser),
    }
  }

  if (recommendation.id === 'use-adblock') {
    if (result.browser === 'brave') {
      return {
        ...recommendation,
        steps: [
          'Open Brave Shields for a site',
          'Check that Trackers & ads blocking is enabled',
          'Keep the default blocking level if it works for you',
        ],
      }
    }

    const extension = getContentBlocker(result)

    if (extension) {
      return {
        ...recommendation,
        steps: [`Install ${extension.label}`, ...recommendation.steps.slice(1)],
        links: [extension],
      }
    }
  }

  return recommendation
}

function getContentBlocker({ browser, deviceType, os }: DetectionResult) {
  if (browser === 'firefox' && os !== 'ios') {
    return {
      label: 'uBlock Origin',
      url: 'https://addons.mozilla.org/firefox/addon/ublock-origin/',
    }
  }

  if (browser === 'safari') {
    return {
      label: 'uBlock Origin Lite',
      url: 'https://apps.apple.com/app/ublock-origin-lite/id6745342698',
    }
  }

  const isDesktop = deviceType === 'desktop' || (
    deviceType === undefined && ['windows', 'macos', 'linux'].includes(os)
  )

  if (!isDesktop) return null

  if (browser === 'chrome') {
    return {
      label: 'uBlock Origin Lite',
      url: 'https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh',
    }
  }

  if (browser === 'edge') {
    return {
      label: 'uBlock Origin Lite',
      url: 'https://microsoftedge.microsoft.com/addons/detail/ublock-origin-lite/cimighlppcgcoapaliogpjjdehbnofhn',
    }
  }

  return null
}

function getCookieSteps(browser: string): string[] {
  if (browser.includes('firefox')) {
    return [
      'Open Firefox settings',
      'Navigate to Privacy & Security',
      'Set Enhanced Tracking Protection to Strict if the websites you use still work well',
      'Keep third-party cookie blocking enabled',
    ]
  }

  if (browser.includes('chrome')) {
    return [
      'Open Chrome settings',
      'Navigate to Privacy and security',
      'Open Third-party cookies',
      'Block third-party cookies',
    ]
  }

  if (browser.includes('edge')) {
    return [
      'Open Edge settings',
      'Navigate to Cookies and site permissions',
      'Block third-party cookies',
      'Review exceptions for sites you trust',
    ]
  }

  return ['Open your browser privacy settings', 'Review cookie and tracking settings']
}

function getCookieLink(browser: string) {
  if (browser.includes('firefox')) {
    return {
      label: 'Firefox cookie settings',
      url: 'https://support.mozilla.org/kb/third-party-cookies-firefox-tracking-protection',
    }
  }

  if (browser.includes('chrome')) {
    return {
      label: 'Chrome cookie settings',
      url: 'https://support.google.com/chrome/answer/95647',
    }
  }

  if (browser.includes('edge')) {
    return {
      label: 'Edge cookie settings',
      url: 'https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09',
    }
  }

  return {
    label: 'Browser cookie settings',
    url: 'https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies',
  }
}

function getGpcSteps(browser: string): string[] {
  if (browser === 'firefox') {
    return [
      'Open Firefox settings',
      'Go to Privacy & Security',
      'Enable Global Privacy Control',
      'Verify the signal on globalprivacycontrol.org',
    ]
  }

  if (browser === 'brave') {
    return [
      'Open Brave settings',
      'Go to Privacy and security',
      'Open Security or Shields settings',
      'Enable Global Privacy Control',
      'Verify the signal on globalprivacycontrol.org',
    ]
  }

  return [
    'Open your browser privacy settings',
    'Search for Global Privacy Control',
    'Enable the setting if your browser supports it',
    'Verify the signal on globalprivacycontrol.org',
  ]
}
