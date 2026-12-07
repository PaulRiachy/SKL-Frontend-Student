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
PowerShell: use `npm.cmd`. Always start Metro yourself first (the run scripts pass `--no-packager`, see the Scaffold recipe).
| What | Command |
|---|---|
| Metro (terminal 1) | `npm.cmd start` · after a metro/babel/alias change: `npm.cmd run start:reset` |
| Build + run, mock env (terminal 2) | `npm.cmd run android:mock -- --device emulator-5554` (or `--device RRCWA00ENVP` for the phone) |
| Build + run, hybrid env | `npm.cmd run android:hybrid -- --device <serial>` (phone: `adb reverse tcp:5000 tcp:5000`) |
| Phone needs Metro | `adb -s <serial> reverse tcp:8081 tcp:8081` |
| Type-check (app + shared) | `npm.cmd run typecheck` |
| Lint (app + shared src) | `npm.cmd run lint` · fix: `npm.cmd run lint -- --fix` |
| Unit tests (app + shared) | `npm.cmd test` |
| Shared peers installed? | `npm.cmd run check:peers` |
| Postman collection + environments (→ shared `postman/`) | `npm.cmd run postman:export` |
| Bump the shared submodule | `npm.cmd run shared:sync` (shared must be committed and pushed) |
| e2e / storybook | _added in C09_ |

`prestart`, `pretypecheck`, `prelint`, `pretest` and `postinstall` run `scripts/link-shared.js` (see recipe step 6).

## Scaffold recipe
Base recipe: `../SKL-Frontend-Shared/docs/ANDROID-SETUP.md` Part B. It already contains the corrected snippets, and its top box lists all 12 C03 deviations.
C23 (Parent) and C29 (Teacher) repeat this exactly, with the names from §B9:

1. **Generate** in `%TEMP%\skl-init` with `npx.cmd --yes @react-native-community/cli@latest init Skl<Role> --version 0.88.2 --package-name lb.edu.alarz.skl.<role> --skip-git-init --skip-install --pm npm`.
   `--title` is ignored.
2. **Copy** with `robocopy <tmp>\Skl<Role> <repo> /E /XD node_modules .git /XF README.md` (exit code < 8 = OK), then `npm.cmd install`.
3. **Fix what init gets wrong:**
   - move `android/app/src/main/java/com/lb.edu.alarz.skl.<role>/*` (one folder with dots in its name) to `java/lb/edu/alarz/skl/<role>/`, then delete `java/com`
   - `strings.xml` `app_name` and `app.json` `displayName` = "Al-Arz <Role>" (keep `app.json` `name`)
   - `package.json` `name` = `skl-frontend-<role>`
4. **Android:**
   - `android/gradle/gradle-daemon-jvm.properties` = `toolchainVersion=17` (JAVA_HOME stays 25)
   - `android/local.properties` = sdk.dir + `cmake.dir=…/cmake/3.31.6`
   - jvmargs = `-Xmx3072m -XX:MaxMetaspaceSize=768m`
   - the `dotenv.gradle` line after `apply plugin: "com.facebook.react"`
   - the SKL lines in `.gitignore`
5. **Copy from this repo:**
   - `shared-path.js`, `metro.config.js`, `babel.config.js`, `tsconfig.json`, `jest.config.js`, `jest.setup.js`, `.eslintrc.js`
   - `scripts/` (`link-shared`, `lint`, `check-peers`, `shared-sync`, `postman-export`), `.env.*` (change `APP_ROLE`), `src/config.ts`, `__tests__/App.test.tsx`
   - the package.json `scripts` block
6. **Install** `babel-plugin-module-resolver@5.0.3`, `semver@7.8.6` and `tsx` (dev), then the core native libs with `--save-exact` at the ADR-004 versions, which include `react-native-nitro-modules`.
   Uninstall `@react-native/new-app-screen`. `postinstall` creates the `../SKL-Frontend-Shared/node_modules` junction.
7. **Run:**
   - `npm.cmd start` (Metro first: the CLI's own Metro check fails on paths with spaces, so the scripts pass `--no-packager`)
   - `npm.cmd run android:mock -- --device <serial>`
   - for the phone, first `adb -s <serial> reverse tcp:8081 tcp:8081`
8. **Verify:** typecheck, lint, test and check:peers are green; the theme gallery shows the role's accent; editing `../SKL-Frontend-Shared/src/dev/ThemeGallery.tsx` hot-reloads. Fonts: copy `react-native.config.js` and run `npx.cmd react-native-asset`.

**Student-specific facts:**
- App id `lb.edu.alarz.skl.student`. Registered component `SklStudent`.
- Emulator serial `emulator-5554`. The user's phone serial is `RRCWA00ENVP`.
- Build times: the first build took 26 min (downloads); the rebuild with all native libs took 15m 42s on the emulator; the first phone build (arm64) took 7m 24s.
- The phone runs in dark mode (the gallery's `system` appearance follows it).
