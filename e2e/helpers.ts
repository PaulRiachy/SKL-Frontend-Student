// Detox helpers (C09). Every flow starts from a fresh install state through launch args
// (shared dev/launchArgs.ts): `resetDb` wipes the mock db, the Keychain session and the device prefs.
import { by, device, element, expect, waitFor } from 'detox';
import en from '@skl/shared/i18n/en.json';
import type { MockScenario } from '@skl/shared/utils/env';
import { DEMO_LOGINS } from '@skl/shared/mocks/seed/people';

export { DEMO_LOGINS };

/** Mock latency is 200–600 ms; the first boot from Metro is slower. */
const TIMEOUT = 15000;

export interface LaunchOptions {
  scenario?: MockScenario;
  language?: 'en' | 'ar' | 'fr';
  /** Default true: start signed out on a fresh mock db. */
  resetDb?: boolean;
}

export async function launch({ scenario = 'default', language, resetDb = true }: LaunchOptions = {}): Promise<void> {
  const launchArgs: Record<string, string | boolean> = { mockScenario: scenario, resetDb };
  if (language) {
    launchArgs.language = language;
  }
  for (let attempt = 1; ; attempt++) {
    try {
      await device.launchApp({ newInstance: true, launchArgs });
      return;
    } catch (e) {
      // A direction change (to or from Arabic) restarts the app at boot (rtl.ts), which Detox sees as a
      // disconnect. The direction is stored by then, so the same launch comes up on a later attempt.
      if (!String(e).includes('disconnected') || attempt >= 3) {
        throw e;
      }
      console.log(`launch: app restarted for its layout direction (attempt ${attempt}), relaunching`);
    }
  }
}

export async function visible(testID: string, timeout = TIMEOUT): Promise<void> {
  await waitFor(element(by.id(testID)))
    .toBeVisible()
    .withTimeout(timeout);
}

export async function signIn(email: string, password = 'secret123'): Promise<void> {
  await visible('signIn.email', 60000); // the first launch waits for Metro's bundle
  await element(by.id('signIn.email')).replaceText(email);
  await element(by.id('signIn.password')).replaceText(password);
  await element(by.id('signIn.submit')).tap();
}

/**
 * Opens the drawer from the header menu button of the current drawer screen. Waits until the previous
 * close has finished (a tap during it is lost) and retries the tap once.
 */
export async function openDrawer(routeKey: string): Promise<void> {
  await waitFor(element(by.id('drawer.logout')))
    .not.toBeVisible()
    .withTimeout(TIMEOUT);
  await visible(`${routeKey}.menu`);
  for (let attempt = 0; ; attempt++) {
    await element(by.id(`${routeKey}.menu`)).tap();
    try {
      await visible('drawer.logout', 5000);
      return;
    } catch (e) {
      if (attempt >= 1) {
        throw e;
      }
    }
  }
}

/** Drawer → Log out → confirm in the native alert. */
export async function logout(): Promise<void> {
  await element(by.id('drawer.logout')).tap();
  await expect(element(by.text(en.drawer.logoutTitle))).toBeVisible();
  // The alert is its own window, so the drawer row with the same label isn't matched.
  await element(by.text(en.drawer.logout)).tap();
  await visible('signIn.email');
}
