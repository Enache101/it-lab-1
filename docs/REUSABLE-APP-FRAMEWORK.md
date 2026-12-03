# Reusable application framework strategy
2026-12-03 — proposed architecture, not implemented.

Goal: reuse proven components and Development DNA across university, career, school and community applications.

## Shared core
Responsive navigation, themes, accessibility, learning modules, mind maps, flashcards, quizzes, media, installation, QR sharing, update lifecycle, contact approval, authentication, role permissions, privacy and deployment tests. Extract only verified, licensed components into a reusable starter repository after audit. Keep integrations optional.

## Application-specific configuration
Branding, language, audience, content, feature flags, domain, contact routing, roles and policies. Each application has isolated storage, credentials, deployment and permissions. Never copy personal data or secrets. Assess safeguarding and privacy for children and vulnerable users separately.

## Example variants
- University: modules, assignment support and revision.
- Career/community employment: CV writing, cover letters, job search, interviews and skills.
- School: age-appropriate lessons, quizzes and safeguarding.
- Community: local resources, digital skills and support referrals.

## Workflow
Read APP-DEVELOPMENT-BLUEPRINT.md and DEVELOPMENT-DNA.md; audit reusable code and licences; define audience and requirements; instantiate isolated starter; configure content and branding; test accessibility, security and deployment; record new lessons in DNA. Keep shared fixes versioned and test before propagating to other apps. Do not automatically share data between applications.

The reusable starter code is a future deliverable, not yet extracted or tested.