# Compliance & PDPA Checklist — หอมดี มีเรื่องเล่า (Homdee Stories)

Every page, MDX article, metadata block, and interactive flow must pass this checklist before release.

## 1. Zero Commercial / Product Display (Public Frontend)

- [ ] No photos of essential oil bottles, branded packaging, or third-party product logos.
- [ ] No product prices, discounts, promotions, or shopping cart UI.
- [ ] No hard-sell buttons (e.g., "สั่งซื้อเลย", "ซื้อทันที").
- [ ] All CTAs are educational and invitational (LINE OA consultation, Scent Quiz, "Discover Your Scent" Workshop).

## 2. Zero Medical or Therapeutic Claims

- [ ] No claims of curing, treating, preventing, or diagnosing any medical condition (e.g., migraine, insomnia, allergies, depression, hypertension).
- [ ] All scent descriptions focus strictly on sensory impressions, home atmosphere, and daily rituals.
- [ ] SEO `<title>`, `<meta name="description">`, OpenGraph, and JSON-LD are audited for prohibited medical keywords.
- [ ] Educational articles include a calm, clear disclaimer clarifying that content is for general aroma education only, not medical advice.

## 3. Transparent Independent Advisor Disclosure

- [ ] Footer displays a clear, readable Independent Advisor Disclosure on every page.
- [ ] `/about` page transparently explains the mission of Homdee Stories and the independent advisor role.

## 4. Thailand PDPA Guardrails

- [ ] Dedicated `/privacy` page outlines data collected, purpose, retention, and user rights.
- [ ] Workshop registration and contact forms separate **essential registration consent** from **optional marketing/newsletter consent**.
- [ ] No consent checkbox is ever pre-checked (`defaultChecked={false}`).
- [ ] Attribution tracking uses `sessionStorage` without third-party advertising cookies or PII storage.
