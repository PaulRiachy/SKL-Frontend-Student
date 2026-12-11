// C18 #27 Class materials, #28 Material viewer, #29 Library (student). Mock clock: Mon 16 Nov 2026.
// Materials: the missed-class card (Fri 6 Nov), today's Thales lesson with 2 new; a missed lesson jumps to its
// card; Revision and Textbooks tabs; a subject chip. Viewer: the board photo, Next → the PDF, back: the new dot
// is gone. Save offline (stubDownload: a fake copy) turns the row "Saved offline". The link sheet
// (stubExternal). Library: a book opens in the viewer.
// Arabic: the screen in RTL (screenshot). Real PDF/video decoding is checked by eye on the phone.
import { by, device, element, expect, waitFor } from 'detox';
import { DEMO_LOGINS, HOME_READY, launch, openDrawer, signIn, visible } from './helpers';

async function scrollTo(screen: string, id: string, direction: 'down' | 'up' = 'down') {
  await waitFor(element(by.id(id)))
    .toBeVisible()
    .whileElement(by.id(`${screen}.scroll`))
    .scroll(250, direction);
}

async function openFromDrawer(key: string, from = 'home') {
  await openDrawer(from);
  await waitFor(element(by.id(`drawer.item.${key}`)))
    .toBeVisible()
    .whileElement(by.id('drawer.list'))
    .scroll(200, 'down');
  await element(by.id(`drawer.item.${key}`)).tap();
}

describe('class materials, viewer and library', () => {
  it('27 materials by lesson, missed class, tabs, subject', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('materials');
    await visible('materials.missed.2026-11-06');
    await visible('materials.lesson.les-82');
    await expect(element(by.id('materials.lesson.les-82.new'))).toBeVisible();
    console.log('SHOT', await device.takeScreenshot('materials-lessons'));
    await element(by.id('materials.missed.2026-11-06.lesson.0')).tap();
    await visible('materials.lesson.les-62');
    await expect(element(by.id('materials.lesson.les-62.absent'))).toBeVisible();

    await scrollTo('materials', 'materials.tabs', 'up');
    await element(by.id('materials.tabs.revision')).tap();
    await visible('materials.subject.sub-m');
    console.log('SHOT', await device.takeScreenshot('materials-revision'));
    await element(by.id('materials.tabs.textbooks')).tap();
    await visible('materials.textbooks');
    await element(by.id('materials.tabs.lessons')).tap();
    await element(by.id('materials.chips.sub-fr')).tap();
    await visible('materials.lesson.les-79');
    await expect(element(by.id('materials.lesson.les-82'))).not.toExist();
  });

  it('28 viewer photo next pdf, new dot, save offline, link sheet', async () => {
    await launch({ stubDownload: true, stubExternal: true });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('materials');
    await visible('materials.item.mat-501');
    await element(by.id('materials.item.mat-501')).tap();
    await visible('viewer.photo');
    await expect(element(by.id('viewer.subtitle'))).toHaveText('Board photo');
    console.log('SHOT', await device.takeScreenshot('viewer-board'));
    await element(by.id('viewer.photo.toolbar.in')).tap();
    await expect(element(by.id('viewer.photo.toolbar.value'))).toHaveText('\u2066150%\u2069');
    await element(by.id('viewer.next')).tap();
    await visible('viewer.pdf');
    await waitFor(element(by.id('viewer.subtitle'))).toHaveText('PDF · Page \u20661 / 2\u2069').withTimeout(15000);
    console.log('SHOT', await device.takeScreenshot('viewer-pdf'));
    await element(by.id('viewer.save')).tap();
    await waitFor(element(by.text('Saved offline'))).toBeVisible().withTimeout(10000);
    await element(by.id('viewer.close')).tap();
    await visible('materials.item.mat-501');
    await expect(element(by.id('materials.item.mat-501.new'))).not.toExist();
    await expect(element(by.id('materials.item.mat-502.saved'))).toBeVisible();

    await scrollTo('materials', 'materials.item.mat-520');
    await element(by.id('materials.item.mat-520')).tap();
    await visible('materials.link.url');
    console.log('SHOT', await device.takeScreenshot('materials-link'));
    await element(by.id('materials.link.open')).tap();
    await waitFor(element(by.id('materials.link.url'))).not.toBeVisible().withTimeout(5000);
  });

  it('29 library book opens in the viewer', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('library');
    await visible('library.book.bk-7');
    console.log('SHOT', await device.takeScreenshot('library'));
    await element(by.id('library.book.bk-7')).tap();
    await visible('viewer.pdf');
    await expect(element(by.id('viewer.title'))).toHaveText('Le Petit Prince');
    await element(by.id('viewer.close')).tap();
    await visible('library.book.bk-7');
  });

  it('arabic materials in RTL', async () => {
    await launch({ language: 'ar' });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('materials');
    await visible('materials.lesson.les-82');
    console.log('SHOT', await device.takeScreenshot('materials-ar'));
  });

  it('empty scenario keeps the tabs', async () => {
    await launch({ scenario: 'empty' });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('materials');
    await waitFor(element(by.id('materials.empty'))).toExist().withTimeout(15000);
    await expect(element(by.id('materials.tabs'))).toBeVisible();
  });
});
