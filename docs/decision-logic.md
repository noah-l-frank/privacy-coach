# Decision Logic

The system combines detected browser environment data with user answers to generate context-aware recommendations and a transparent privacy score.

## Available Detection Data

The current detection layer provides the following data:

- browser
- browserFamily
- os
- deviceType
- gpc and whether the browser exposes the setting
- cookiesEnabled
- https
- fingerprintingExposure
- fingerprintingProtection
- cookieSettings
  - thirdPartyCookieStatus

## Currently Used Inputs

### Recommendation Inputs

The recommendation engine currently uses:

- browser
- browserFamily
- gpc
- cookieSettings
- fingerprintingExposure
- fingerprintingProtection
- user answers from the follow-up question flow

### Scoring Inputs

- Browser-default weights for recognized browsers
- HTTPS on the current connection (local Vite development HTTP is ignored)
- Global Privacy Control when the browser exposes a boolean setting

Third-party cookies and fingerprinting are not scored. A top-level page cannot infer the actual cross-site cookie policy from its own cookie test. The browser-default cookie hint can trigger a settings review for a maximum-privacy profile. The availability of browser APIs can trigger fingerprinting guidance but does not measure uniqueness or establish whether tracking protection is active.

## Design Notes

- The decision system is rule-based for transparency and maintainability.
- Detection, question flow, scoring, and recommendation rules are separated so each part can evolve independently.
- New inputs can be integrated incrementally by extending the corresponding rules without changing the overall architecture.
- Firefox fingerprinting protection cannot be read directly from browser settings. The scan uses heuristic signals such as canvas readback noise and standardized hardware/screen values; Weak signals are inconclusive. The Firefox recommendation is suppressed when the canvas probe detects differing readbacks and otherwise remains eligible when enough signals are visible.
