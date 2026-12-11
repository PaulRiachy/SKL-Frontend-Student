// C17 #14 Grades, #15 Subject marks sheet, #16 Report cards, #17 Report card (student). Mock clock: Mon 16 Nov
// 2026. Grades: 15.6 with no rank (setting off), the progress chart, Mathematics opens its published marks.
// Report cards: the 1st term locked 25 days before release, Notify me (local reminder, toast), EB8 T3 opens
// the snapshot and Download PDF fetches the signed link (stubExternal: recorded, the app stays in front).
// Empty scenario: both empty states.
import { by, device, element, expect, waitFor } from 'detox';
import { DEMO_LOGINS, HOME_READY, launch, openDrawer, signIn, visible } from './helpers';

async function scrollTo(screen: string, id: string) {
  await waitFor(element(by.id(id)))
    .toBeVisible()
    .whileElement(by.id(`${screen}.scroll`))
    .scroll(250, 'down');
}

/** `from`: the drawer screen we are on (its header menu opens the drawer). */
async function openFromDrawer(key: string, from = 'home') {
  await openDrawer(from);
  await waitFor(element(by.id(`drawer.item.${key}`)))
    .toBeVisible()
    .whileElement(by.id('drawer.list'))
    .scroll(200, 'down');
  await element(by.id(`drawer.item.${key}`)).tap();
}

describe('grades and report cards', () => {
  it('#14 grades, then #15 the Mathematics marks', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('grades');
    await visible('grades.ring');
    await expect(element(by.id('grades.ring.value'))).toHaveText('15.6');
    await expect(element(by.id('grades.ring.rank'))).not.toExist();
    await scrollTo('grades', 'grades.chart');
    console.log('SHOT', await device.takeScreenshot('grades'));
    await scrollTo('grades', 'grades.subject.sub-m');
    await element(by.id('grades.subject.sub-m')).tap();
    await visible('subjectSheet.count');
    await expect(element(by.id('subjectSheet.item.asm-88'))).toBeVisible();
    console.log('SHOT', await device.takeScreenshot('subject-marks'));
    await element(by.id('subjectSheet.closeButton')).tap();
    await waitFor(element(by.id('subjectSheet.count'))).not.toBeVisible().withTimeout(5000);
  });

  it('#16 locked term and Notify me, then #17 EB8 T3 and its PDF', async () => {
    await launch({ stubExternal: true });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('reportCards');
    await visible('reportCards.locked');
    await expect(element(by.id('reportCards.locked.days'))).toHaveText('25');
    await element(by.id('reportCards.locked.notify')).tap();
    await waitFor(element(by.id('toast.message'))).toBeVisible().withTimeout(5000);
    console.log('SHOT', await device.takeScreenshot('report-cards'));

    await scrollTo('reportCards', 'reportCards.item.rc-1041-eb8-t3');
    await element(by.id('reportCards.item.rc-1041-eb8-t3')).tap();
    // Small phones: the subjects card runs past the fold, so wait for it to exist, not to be 75% visible.
    await waitFor(element(by.id('reportCard.subjects'))).toExist().withTimeout(15000);
    console.log('SHOT', await device.takeScreenshot('report-card-top'));
    await scrollTo('reportCard', 'reportCard.pdf');
    console.log('SHOT', await device.takeScreenshot('report-card-end'));
    await element(by.id('reportCard.pdf')).tap();
    await waitFor(element(by.text('Report card opened (PDF)'))).toBeVisible().withTimeout(10000);
    await element(by.id('reportCard.back')).tap();
    await visible('reportCards.locked');
  });

  it('empty scenario: both empty states', async () => {
    await launch({ scenario: 'empty' });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    let from = 'home';
    for (const [key, screen, id] of [
      ['grades', 'grades', 'grades.empty'],
      ['reportCards', 'reportCards', 'reportCards.empty'],
    ]) {
      await openFromDrawer(key, from);
      from = screen;
      await waitFor(element(by.id(id))).toExist().withTimeout(15000);
      console.log('SHOT', await device.takeScreenshot(`empty-${key}`));
    }
  });
});
