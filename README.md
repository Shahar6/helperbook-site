# helperbook-site

Public website for the HelperBook iPhone app, served by GitHub Pages from the `main` branch root.
Plain HTML and one stylesheet: no build step, scripts, cookies or trackers.

| Page | Path | Status |
|---|---|---|
| Home | `/` | Live |
| Privacy Policy (linked from the app's paywall and App Store Connect) | `/privacy/` | Live |
| Support (App Store "Support URL"; email, FAQ, how to cancel) | `/support/` | Phase 4 |
| Terms of Use (until then: Apple's standard EULA) | `/terms/` | Later |
| Calculators and guides (pre-launch audience) | `/tools/` | Phase 4 |

Each page lives in its own folder as `index.html`, so URLs end in `/` and never need `.html`.
`.nojekyll` tells GitHub Pages to serve the files as they are.

When the privacy policy changes, update its "Last updated" date. If the change is important, also
mention it in the app's update notes.
