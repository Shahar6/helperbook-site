# helperbook-site

Public website for the HelperBook iPhone app, served by GitHub Pages from the `main` branch root.
Plain HTML and one stylesheet, no build step. No cookies, analytics, trackers or third-party
scripts. The only JavaScript is our own, for the calculators: it runs in the visitor's browser,
sends nothing and stores nothing (the privacy policy says so; keep it that way).

| Page | Path | Status |
|---|---|---|
| Home | `/` | Live |
| Privacy Policy (linked from the app's paywall and App Store Connect) | `/privacy/` | Live |
| Support (App Store "Support URL"; email, FAQ, cancelling, backups) | `/support/` | Live |
| Terms of Use (Apple's standard EULA, subscription terms, disclaimer) | `/terms/` | Live |
| Free tools: rest-day pay, salary due date, printable salary record | `/tools/` | Live |
| Guides: paying and records, rest days since 2023, dates to remember | `/guides/` | Live |

Each page lives in its own folder as `index.html`, so URLs end in `/` and never need `.html`.
`.nojekyll` tells GitHub Pages to serve the files as they are.

When the privacy policy changes, update its "Last updated" date. If the change is important, also
mention it in the app's update notes.

## Calculators and the app's rules

`calc.js` holds the maths and a copy of the rule values from the app's `src/rules/sg-mdw.ts` (MOM
sources are linked on each page). The app's test `src/rules/__tests__/websiteCalc.test.ts` loads
this file from `C:\Dev\helperbook-site` and checks it gives exactly the app's answers, so when a
rule changes, change it here too and run the app's tests. Update "Rules last checked" on the tool
and guide pages at the same time.

## At launch: switch on "Get the app"

The home page, tools and guides say "Coming soon to the App Store" until the app is live. When
HelperBook is on the App Store:

1. The app's Apple ID is **6841073567** (App Store Connect → the app → App Information → Apple ID;
   App Store page https://apps.apple.com/app/id6841073567, live only once the app is released).
2. In `app-link.js`, set `var APP_STORE_ID = '6841073567';`
3. Commit and push. Every page now shows "Get HelperBook on the App Store", linking to
   `https://apps.apple.com/app/id<digits>`.
