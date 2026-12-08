// C11 screen shell: the accent ScreenHeader drives the drawer, and the OfflineBanner shows under it
// in the mock `offline` scenario while the restored session keeps the app usable.
import { by, element, expect } from 'detox';
import { DEMO_LOGINS, launch, openDrawer, signIn, visible } from './helpers';

describe('screen shell', () => {
  it('the ScreenHeader shows the title and opens the drawer', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible('home.placeholder');
    await expect(element(by.id('home.header'))).toBeVisible();
    await expect(element(by.id('home.offline'))).not.toExist();
    await openDrawer('home');
    await element(by.id('drawer.item.grades')).tap();
    await visible('grades.header');
  });

  it('offline scenario: the banner shows under the header, the session stays', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible('home.placeholder');

    // Relaunch on the same session with the network "down" (mock transport throws like fetch offline).
    await launch({ scenario: 'offline', resetDb: false });
    await visible('home.placeholder');
    await visible('home.offline');
  });
});
