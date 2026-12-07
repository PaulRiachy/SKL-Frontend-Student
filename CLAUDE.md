# SKL-Frontend-Student — Claude instructions

**Role:** `student` · **Accent:** #0F9D8F (teal) · **App id:** `lb.edu.alarz.skl.student` · **Display name:** Al-Arz Student
**Demo user (mock):** Omar Haddad, EB9 B, `ARZ-S-1041`.
**Prototype:** `../al-arz-school/student-app.html`. Built first, in Phase 3 (cards C03, C08, C09, C13–C22).

## Rules
- **Shared code:** edit in `../SKL-Frontend-Shared`, **never** in `./shared`. `./shared` is the pinned submodule that CI and fresh clones use.
  Locally the app resolves `@skl/shared` from the sibling folder (link mode, see shared `docs/ARCHITECTURE.md §2`).
- Only student-only features live here (currently: `features/library`). Everything used by 2+ apps goes to shared.
- Login accepts only users with the `student` role (ADR-001).
- Planning docs: `../SKL-Frontend-Shared/docs/` (PLAN, PROGRESS, ARCHITECTURE, API-LAYER, CONVENTIONS).

## Commands
_To be filled in C03/C09 once the app is scaffolded: run, mock/hybrid env, typecheck, lint, test, e2e, storybook, shared:sync._

## Scaffold recipe
Base recipe: `../SKL-Frontend-Shared/docs/ANDROID-SETUP.md` Part B. _Record any deviations found in C03 here, so that C23 (Parent) and C29 (Teacher) can repeat it exactly._
