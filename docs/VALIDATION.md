# Validation — 11 December 2026

- **9 tests / 3 suites passed**.
- Production build passed.
- Repaired the dependency lockfile for clean installation, and mapped package exports for the existing CRA/Jest version. Existing duplicate-text assertions now identify the intended headings or accept multiple legitimate renderings.
- Captured desktop home, software case-study and mobile screenshots locally.

Content checks: software demo URLs point to deployments, source URLs remain separate, CRM architecture describes a sequential graph without a persistent checkpointer, and Product Catalog describes Pillow rather than an unimplemented OpenCV pipeline. Unsupported software accuracy, latency and productivity percentages were removed.

Decorative HUD values remain illustrative. Hardware case studies were not revalidated against firmware or research datasets during this software-repository review. Deployment links can lag behind PR revisions.

Run `npm ci`, `CI=true npm test -- --watchAll=false` and `npm run build`. No authenticated account is required to view the portfolio. CI was added for repeatable tests/builds; check its PR results after upload.
