// C11 screen shell: the accent ScreenHeader drives the drawer, and the OfflineBanner shows under it
// in the mock `offline` scenario while the restored session keeps the app usable.
import { by, device, element, expect } from 'detox';
import { launch, logout, openDrawer, start, visible } from './helpers';

describe('screen shell', () => {
  it('the ScreenHeader shows the title and opens the drawer', async () => {
    await start();
    await expect(element(by.id('home.offline'))).not.toExist();
    await openDrawer('home');
    await element(by.id('drawer.item.grades')).tap();
    await visible('grades.header');
    await openDrawer('grades');
    await visible('drawer.logout');
  });

  it('the drawer (C12) shows the header, the active item and the CMS badges', async () => {
    await start();
    await openDrawer('home');
    await visible('drawer.header');
    await expect(element(by.id('drawer.header.name'))).toHaveText('Omar Haddad');
    await expect(element(by.id('drawer.item.home'))).toBeVisible();
    // Student seed: agenda 1 (GET /badges), shown as given.
    await expect(element(by.id('drawer.badge.agenda'))).toExist();
    await device.takeScreenshot('drawer-c12');
  });

  it('opening the drawer puts the sign-in toast away, so Log out can be tapped (C22)', async () => {
    await start();
    await visible('toast.message');
    await openDrawer('home');
    await expect(element(by.id('toast.message'))).not.toExist();
    await logout();
  });

  it('offline scenario: the banner shows under the header, the session stays', async () => {
    await start();

    // Relaunch on the same session with the network "down" (mock transport throws like fetch offline).
    await launch({ scenario: 'offline', resetDb: false });
    await visible('home.hero.greeting');
    await visible('home.offline');
  });
});
