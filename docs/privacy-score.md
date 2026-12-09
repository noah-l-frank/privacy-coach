# Privacy Score Calculation

## Overview

The privacy score summarizes a limited set of checks and the model's browser-default weights. It does not estimate a person's overall privacy or the uniqueness of their browser.

The score starts at **100 points**. A higher value means fewer deductions in this model. The selected privacy profile changes the recommendations.

---

## Scoring Model

The score is calculated using a rule-based approach:

score = max(0, min(100, 100 - sum(penalties)))

The final score is clamped between **0 and 100**.

---

## Factors and Weights

| Factor | Condition | Penalty |
| ------------------ | --------------------- | ------- |
| Browser (Chrome) | browser === 'chrome' | -15 |
| Browser (Opera) | browser === 'opera' | -12 |
| Browser (Edge) | browser === 'edge' | -10 |
| Browser (Brave) | browser === 'brave' | -5 |
| Browser (Firefox) | browser === 'firefox' | 0 |
| HTTPS | https === false and the app is not running on the development server | -25 |
| Global Privacy Control | The browser exposes `globalPrivacyControl` and its value is `false` | -10 |

---

## Design Rationale

- HTTPS (-25): highest impact because secure transport is fundamental. This is skipped on the local development server because Vite is intentionally served over HTTP.
- Browser penalties (0 to -15): browser defaults differ in privacy behavior, so penalties are browser-specific.
- Global Privacy Control (-10): the browser explicitly reports the preference is off. An unavailable reading, including an older restored result without availability information, is left out of the score.
- Third-party cookie settings and fingerprinting protection are shown under **Checks outside the score**. Browser defaults and available APIs can guide a recommendation, but they do not establish the visitor's cookie policy or how recognizable their browser is.
- Unrecognized browsers carry no browser-default deduction.
