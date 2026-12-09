# Security policy

## Reporting a vulnerability

Please report security issues privately, not in a public issue.

Preferred: GitHub's private vulnerability reporting on this repository (Security tab, then "Report a vulnerability").

Fallback if that is unavailable: email support@flashflowstudy.com with "Security" at the start of the subject line.

Please include what you found, the steps to reproduce it, the impact you think it has, and any proof of concept. If you found exposed personal data, stop there and tell us what you saw rather than collecting more.

## What to expect

- We aim to acknowledge within 48 hours and to give you a realistic timeline after triage.
- We will tell you when a fix is deployed, and credit you in the release note if you would like to be named.
- This is a free, independently run project with no bug bounty. There is no payment for reports, and we would rather say that plainly than imply otherwise.

## Safe harbour

We will not pursue or support legal action against researchers who:

- act in good faith and stay within the scope below
- avoid privacy violations, data destruction and service disruption
- only interact with accounts they own or have explicit permission to test
- report promptly and give us reasonable time to fix before public disclosure

## In scope

- This application: authentication and session handling, authorisation and access rules on notebooks, sources, notes, messages and generated artifacts
- Server functions in `base44/functions/`, including source ingestion, generation and citation handling
- Anything that exposes one user's notebooks, sources or generated content to another user
- Injection, prompt-injection paths that could leak another user's data, or ways to bypass rate limits and cost guards
- Cross-site scripting, open redirects, and unsafe handling of uploaded or fetched content

## Out of scope

- The Base44 platform itself, including its hosting, database and authentication infrastructure. Report those to Base44.
- Vulnerabilities in third-party dependencies with no exploitable path in this app, though we still want to know
- Denial of service, volumetric or resource-exhaustion testing, and automated scanning that degrades the service
- Social engineering, phishing simulations, or physical attacks
- Reports that only show a missing security header or a scanner output with no demonstrated impact
- The deliberate design of separate accounts for NoteMaster and FlashFlow

## Handling of your data

If your testing creates notebooks or uploads, use your own account and tell us the account email so we can remove the data afterwards. Please do not test against real users' content.

## Disclosure

We prefer coordinated disclosure. We will agree a date with you, normally within 90 days of the report, and publish a short note when the fix is live. If a fix is going to take longer, we will say so rather than going quiet.
