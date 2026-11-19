# contractpower.ai — reference findings (2026-11-19)

Source: research agent read the live site (single-page Vite app; real routes `/`, `/compare`, `/resources`,
`/privacy-policy`, `/terms-of-use`). Facts below are the client's own published content.

## Messaging
- Brand spelled **ContractPower** (one word); legal entity ContractPower, Inc.
- H1 "Your analyst for renewable energy contracts"; AI for PPAs, LGIAs, ISO filings; clause-level answers
  with citations; weeks → minutes.
- Hero stats: 78% faster review (customer feedback) · 10K+ contracts analyzed · Major US ISO/RTO coverage · SOC 2 Type II.
- Tone: confident, insider, founder-led ("Built from one brutal project": 482 MW, 9 PPAs, 14,000+ pages).
- Values: industry specificity > general intelligence; data never the product; speed for the energy
  transition; AI augments teams.
- Final CTA: "See it on a real PPA" — 30-minute session on the visitor's own contract.

## Product
Due Diligence Risk Matrix (new) · ClauseSense Tracker (obligations: rights, restrictions, notices,
deadlines; items/tasks/calendar; reminders; COD/Effective/Takeover anchors) · File Manager · Diligence
Module (up to 100 PDFs) · PowerReg ISO Search · Pre-Made Agents · Executive Compliance Dashboard (new) ·
Amendment Management (roadmap).

## Pricing (homepage, billed annually, "save 20%")
| Tier | Price | Limits | CTA |
|---|---|---|---|
| Lite | $500/mo | 210 contracts, 1–3 editor seats | Get Started |
| Base (Most Popular) | $2,200/mo | 600 contracts, 8 seats | Start Free Trial |
| Enterprise | $4,400/mo | unlimited contracts + seats, SSO, API, CSM, 99.9% SLA | Talk to Sales |
Add-ons: +25 contracts $49/mo · Priority Processing $99/mo · M&A Due Diligence $299/project.
Trial: 14-day Base, no credit card, 10 contracts. No seat fees for view-only users.
(/compare page disagrees on Enterprise/Lite limits — homepage is treated as canonical.)

## Clients / proof
Logos: EDF Power Solutions, MN8 Energy, Atlas Renewable, Catalyze, Madison Energy, CAMs, Envision,
Clean Energy Counsel. Testimonial: Jerome Le Hir (EDF Power Solutions). Partner: Isotrol (Bluence).

## Security / integrations
SOC 2 Type II, GDPR, AES-256 at rest/in transit, zero training on customer data, RBAC, audit logs, org
isolation, SSO/SAML (Enterprise). Integrations: Outlook/Exchange, Google Drive, SharePoint, Box, SSO/SAML,
REST API; coming soon Slack, Procore.

## Their visual brand
Dark only (#03070F bg, blue #1E6FFF, green #00D084, amber #FFB020); Barlow Condensed + DM Sans; no
photography (recreated product screenshots); CSS fadeUp/marquee/pulse animations.
Weak spots: very long single page, placeholder footer links, emoji icons in mockups, one testimonial.
