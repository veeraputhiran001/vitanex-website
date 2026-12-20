---
trigger: always_on
---

# VITANEX Healthcare — Brand, Architecture & Compliance Guardrails

1. **Distributor-Only Positioning (Strict Compliance)**:
   - VITANEX Healthcare is a healthcare product distribution business, NOT a manufacturer.
   - Never claim ownership of manufacturing facilities.
   - Never claim third-party lab testing, certifications, or regulatory approvals without verified evidence.
   - Never advertise sterile products unless appropriately authorised (Cotton Roller Bandages are non-sterile, subject to product verification).
   - Never invent customer counts, production capacity, years of operation, or delivery statistics.
   - Never display product prices initially.
   - Do not expose unconfirmed future product categories (gauze swabs, gauze rolls, absorbent cotton, crepe bandages) as currently available products.

2. **Brand Design System Tokens**:
   - Navy Blue: `#142B45` (primary brand, headings)
   - Teal Green: `#5B9B8C` (CTA and highlights)
   - Ice Blue: `#EAF4F8` (soft backgrounds)
   - Sky Blue: `#BFDEEB` (secondary accents)
   - Cool Grey: `#687985` (muted text)
   - White: `#FFFFFF` (main background)
   - Typography: `Inter` primary (`Manrope` alternative), weights 400, 500, 600, 700.
   - Radii: `12px–16px` rounded corners; consistent `8px` spacing scale; generous whitespace; subtle shadows; GPU-composited motion (`transform`, `opacity`) respecting `prefers-reduced-motion`.

3. **Code Quality & Data Rules**:
   - Use strict TypeScript — never use `any`.
   - Maintain central configuration for business details (`src/config/business.ts`) and data-driven products (`src/types/` + services).
   - Never use Lorem Ipsum placeholder copy.
   - Never expose backend secrets or Supabase service-role keys in frontend code; never store sensitive customer data in `localStorage`.
   - Keep UI, business logic, backend services, and types cleanly separated.

4. **Phase Execution Discipline**:
   - Work strictly phase by phase as defined in `Context.md` Section 19.
   - At the end of each phase, report implemented work, file list, required configuration, test/build results, and open issues, then wait for explicit user approval before starting the next phase.
