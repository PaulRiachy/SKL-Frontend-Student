// C14 #06 Timetable and #07 Calendar (student). Mock clock: Mon 16 Nov 2026, 09:41 Beirut.
// Timetable: today selected, P3 English is Now, the online P4 has Join, Tuesday follows the prototype order,
// the header calendar button opens #07. Calendar: tapping 18 Nov filters to its two events, Show all clears
// it, next month shows December.
import { by, device, element, expect, waitFor } from 'detox';
import { DEMO_LOGINS, HOME_READY, launch, openDrawer, signIn, visible } from './helpers';

async function scrollTo(screen: string, id: string) {
  await waitFor(element(by.id(id)))
    .toBeVisible()
    .whileElement(by.id(`${screen}.scroll`))
    .scroll(250, 'down');
}

async function openFromDrawer(key: string) {
  await openDrawer('home');
  // Lower rows (School life → Calendar) sit below the fold on a phone.
  await waitFor(element(by.id(`drawer.item.${key}`)))
    .toBeVisible()
    .whileElement(by.id('drawer.list'))
    .scroll(200, 'down');
  await element(by.id(`drawer.item.${key}`)).tap();
}

describe('timetable and calendar', () => {
  it('#06: today, Now, Join, another day, then the calendar', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('timetable');
    await visible('timetable.days');
    await expect(element(by.id('timetable.today'))).toBeVisible();
    await scrollTo('timetable', 'timetable.row.P3.now');
    console.log('SHOT', await device.takeScreenshot('timetable-today'));
    await scrollTo('timetable', 'timetable.row.P4.join');

    await waitFor(element(by.id('timetable.days')))
      .toBeVisible()
      .whileElement(by.id('timetable.scroll'))
      .scroll(400, 'up');
    await element(by.id('timetable.days.2026-11-17')).tap();
    await expect(element(by.id('timetable.today'))).not.toExist();
    await expect(element(by.id('timetable.row.P1'))).toBeVisible();
    await expect(element(by.text('Physics & Chemistry')).atIndex(0)).toExist();
    console.log('SHOT', await device.takeScreenshot('timetable-tuesday'));

    await element(by.id('timetable.calendar')).tap();
    await visible('calendar.grid');
  });

  it('#07: filter a day, show all, next month', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('calendar');
    await visible('calendar.grid.day.2026-11-18');
    await expect(element(by.id('calendar.grid.dots.2026-11-18'))).toExist();
    console.log('SHOT', await device.takeScreenshot('calendar-november'));

    await element(by.id('calendar.grid.day.2026-11-18')).tap();
    await scrollTo('calendar', 'calendar.showAll');
    await expect(element(by.id('calendar.item.2026-11-18.1'))).toExist();
    await expect(element(by.id('calendar.item.2026-11-20.0'))).not.toExist();
    await element(by.id('calendar.showAll')).tap();
    await waitFor(element(by.id('calendar.item.2026-11-26.5'))).toExist().withTimeout(5000);

    await waitFor(element(by.id('calendar.grid.next')))
      .toBeVisible()
      .whileElement(by.id('calendar.scroll'))
      .scroll(400, 'up');
    await element(by.id('calendar.grid.next')).tap();
    await waitFor(element(by.text('December 2026'))).toBeVisible().withTimeout(5000);
    await waitFor(element(by.id('calendar.item.2026-12-04.0'))).toExist().withTimeout(5000);
    console.log('SHOT', await device.takeScreenshot('calendar-december'));
  });
});
