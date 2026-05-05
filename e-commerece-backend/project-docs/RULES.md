# Development Rules & Standards - OXIDUR

## 1. UI/UX Integrity
- ALL UI must follow the **Premium Industrial** theme.
- Colors: Dark Slate, Safety Orange (Primary), Industrial White.
- Fonts: Sans-serif, bold, uppercase tracking for labels.

## 2. Security
- NEVER save plain text passwords.
- Secret keys MUST be stored in `.env`.
- Admin routes must be protected by Role-Based Access (RBAC).

## 3. Data Integrity
- Transactional consistency for Order/Stock updates.
- Centralized error handling for API responses.

## 4. Documentation
- Keep these docs updated with every major backend change.
- No other scratch files or redundant docs allowed in `project-docs`.
