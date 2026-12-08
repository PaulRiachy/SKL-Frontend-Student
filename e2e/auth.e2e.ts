// First Detox flow (C09): sign in → home → drawer → another screen → log out, plus the role gate and
// the `errors` scenario (auth is exempt, so sign-in still works and the CMS menu shows its retry).
import { by, device, element, expect } from 'detox';
import { DEMO_LOGINS, launch, logout, openDrawer, signIn, visible } from './helpers';

describe('auth shell', () => {
  it('signs in, moves through the drawer and logs out', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible('home.placeholder');

    await openDrawer('home');
    await element(by.id('drawer.item.grades')).tap();
    await visible('grades.placeholder');

    await openDrawer('grades');
    await logout();
    await expect(element(by.id('signIn.submit'))).toBeVisible();
  });

  it('keeps the session across an app restart', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible('home.placeholder');

    await launch({ resetDb: false });
    await visible('home.placeholder');
  });

  it('refuses a parent account in the student app', async () => {
    await launch();
    await signIn(DEMO_LOGINS.parent);
    await visible('signIn.error');
    await expect(element(by.id('home.placeholder'))).not.toExist();
  });

  it('Arabic: the shell runs in RTL and the drawer opens', async () => {
    // The language arg restarts the app once into RTL (rtl.ts), before the sign-in screen.
    await launch({ language: 'ar' });
    await signIn(DEMO_LOGINS.student);
    await visible('home.placeholder');
    await device.takeScreenshot('ar-home');
    await openDrawer('home');
    await device.takeScreenshot('ar-drawer');
  });

  it('errors scenario: sign-in works, the menu offers a retry', async () => {
    await launch({ scenario: 'errors' });
    await signIn(DEMO_LOGINS.student);
    await visible('home.menu');
    await element(by.id('home.menu')).tap();
    await visible('drawer.retry');
  });
});
