// C13 #05 Notifications: a tap marks the row read and opens its target; mark all read; empty state.
import { by, element, expect } from 'detox';
import { DEMO_LOGINS, HOME_READY, launch, openFromDrawer, signIn, start, visible } from './helpers';

async function openFeed() {
  await signIn(DEMO_LOGINS.student);
  await visible(HOME_READY);
  await element(by.id('home.hero.bell')).tap();
  await visible('notifications.row.ntf-1');
}

describe('notifications', () => {
  it('tapping an unread row opens its target and leaves it read', async () => {
    await launch();
    await openFeed();
    await expect(element(by.id('notifications.row.ntf-1.unread'))).toExist();
    await element(by.id('notifications.row.ntf-1')).tap();
    await visible('grades.header'); // C17: a real screen now

    // Back to the feed in the same session (the mock db lives in memory): the row is read now.
    await openFromDrawer('notifications', 'grades');
    await visible('notifications.row.ntf-1');
    await expect(element(by.id('notifications.row.ntf-1.unread'))).not.toExist();
    await expect(element(by.id('notifications.row.ntf-2.unread'))).toExist();

    // A notification about one homework opens that homework (C22).
    await element(by.id('notifications.row.ntf-2')).tap();
    await visible('homeworkSheet.title');
    await expect(element(by.id('homeworkSheet.title'))).toHaveText("Map exercise — Lebanon's regions");
  });

  it('mark all as read clears every unread dot', async () => {
    await launch();
    await openFeed();
    await element(by.id('notifications.markAll')).tap();
    await expect(element(by.id('notifications.row.ntf-1.unread'))).not.toExist();
    await expect(element(by.id('notifications.row.ntf-2.unread'))).not.toExist();
  });

  it('empty scenario shows the empty state', async () => {
    await start({ scenario: 'empty' });
    await element(by.id('home.hero.bell')).tap();
    await visible('notifications.empty');
  });
});
