// C13 #04 Home (student): hero and KPIs, "Now" from the timetable, cards and quick access opening their
// screens, the bell opening notifications; the `empty` scenario keeps the hero and shows no cards.
import { by, device, element, expect, waitFor } from 'detox';
import { DEMO_LOGINS, HOME_READY, launch, signIn, visible } from './helpers';

async function scrollTo(id: string) {
  await waitFor(element(by.id(id)))
    .toBeVisible()
    .whileElement(by.id('home.scroll'))
    .scroll(250, 'down');
}

describe('home', () => {
  it('shows the hero, the KPIs and what is on now', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await visible('home.hero.kpi.0');
    await expect(element(by.id('home.mini.header'))).not.toExist();
    console.log('SHOT', await device.takeScreenshot('home-top'));
    await expect(element(by.id('home.hero.kpi.1'))).toBeVisible();
    await scrollTo('home.now');
    await expect(element(by.id('home.now.tag'))).toExist();
    await scrollTo('home.rest.P7');
    // Scrolled past the hero: the compact bar stays pinned under an opaque status bar (prototype minihead).
    await visible('home.mini.header');
    await expect(element(by.id('home.mini.bell'))).toBeVisible();
    console.log('SHOT', await device.takeScreenshot('home-collapsed'));
  });

  it('a quick-access tile opens its screen', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible('home.quick.tile.timetable');
    await element(by.id('home.quick.tile.timetable')).tap();
    await visible('timetable.placeholder');
  });

  it('a card opens its module, the bell opens notifications', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await scrollTo('home.card.attendance');
    await element(by.id('home.card.attendance')).tap();
    await visible('attendance.placeholder');

    await launch({ resetDb: false });
    await visible('home.hero.bell');
    await element(by.id('home.hero.bell')).tap();
    await visible('notifications.list');
  });

  it('empty scenario: the hero stays, no cards and no lessons', async () => {
    await launch({ scenario: 'empty' });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await scrollTo('home.rest.none');
    await expect(element(by.id('home.card.agenda'))).not.toExist();
  });
});
