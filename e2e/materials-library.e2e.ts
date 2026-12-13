// C18 #27 Class materials, #28 Material viewer, #29 Library (student). Mock clock: Mon 16 Nov 2026.
// Materials: the missed-class card (Fri 6 Nov), today's Thales lesson with 2 new; a missed lesson jumps to its
// card; Revision and Textbooks tabs; a subject chip. Viewer: the board photo, Next → the PDF, back: the new dot
// is gone. Save offline (stubDownload: a fake copy) turns the row "Saved offline". The link sheet
// (stubExternal). Library: a book opens in the viewer.
// Arabic: the screen in RTL (screenshot). Real PDF/video decoding is checked by eye on the phone.
import { by, device, element, expect, waitFor } from 'detox';
import { openDrawer, openFromDrawer, scrollTo, start, tapChip, visible } from './helpers';

describe('class materials, viewer and library', () => {
  it('27 materials by lesson, missed class, tabs, subject', async () => {
    await start();
    await openFromDrawer('materials');
    await visible('materials.missed.2026-11-06');
    // At large text the lessons start below the missed-class card.
    await scrollTo('materials.scroll', 'materials.lesson.les-82.new');
    console.log('SHOT', await device.takeScreenshot('materials-lessons'));
    await scrollTo('materials.scroll', 'materials.missed.2026-11-06.lesson.0', 'up', 250, 100);
    await element(by.id('materials.missed.2026-11-06.lesson.0')).tap();
    await visible('materials.lesson.les-62');
    await expect(element(by.id('materials.lesson.les-62.absent'))).toBeVisible();

    await scrollTo('materials.scroll', 'materials.tabs', 'up');
    await element(by.id('materials.tabs.revision')).tap();
    // A whole subject or textbook card can be taller than the screen at large text: look at its first part.
    await visible('materials.revisionIntro');
    await expect(element(by.id('materials.subject.sub-m'))).toExist();
    console.log('SHOT', await device.takeScreenshot('materials-revision'));
    await element(by.id('materials.tabs.textbooks')).tap();
    await visible('materials.item.mat-bk-m');
    await element(by.id('materials.tabs.lessons')).tap();
    await tapChip('materials.chips', 'sub-fr');
    await visible('materials.lesson.les-79');
    await expect(element(by.id('materials.lesson.les-82'))).not.toExist();
  });

  it('27 jump from the Agenda to a lesson', async () => {
    await start();
    await openFromDrawer('materials');
    await visible('materials.missed.2026-11-06');
    // The drawer list is still scrolled down to Class materials: Agenda is above.
    await openDrawer('materials');
    await scrollTo('drawer.list', 'drawer.item.agenda', 'up', 200, 100);
    await element(by.id('drawer.item.agenda')).tap();
    await visible('agenda.week');
    await element(by.id('agenda.week.prev')).tap();
    await visible('agenda.week.2026-11-10');
    await element(by.id('agenda.week.2026-11-10')).tap();
    await scrollTo('agenda.scroll', 'agenda.day.period.2', 'down', 250, 100);
    await element(by.id('agenda.day.period.2')).tap();
    await visible('materials.item.mat-510');
    await expect(element(by.id('materials.lesson.les-82'))).not.toBeVisible();
  });

  it('28 viewer photo next pdf, new dot, save offline, link sheet', async () => {
    await start({ stubDownload: true, stubExternal: true });
    await openFromDrawer('materials');
    await visible('materials.tabs');
    await scrollTo('materials.scroll', 'materials.item.mat-501');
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

    await scrollTo('materials.scroll', 'materials.item.mat-520');
    await element(by.id('materials.item.mat-520')).tap();
    await visible('materials.link.url');
    console.log('SHOT', await device.takeScreenshot('materials-link'));
    await element(by.id('materials.link.open')).tap();
    await waitFor(element(by.id('materials.link.url'))).not.toBeVisible().withTimeout(5000);
  });

  it('29 library book opens in the viewer', async () => {
    await start();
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
    await start({ language: 'ar' });
    await openFromDrawer('materials');
    await visible('materials.tabs');
    await scrollTo('materials.scroll', 'materials.lesson.les-82');
    console.log('SHOT', await device.takeScreenshot('materials-ar'));
  });

  it('empty scenario keeps the tabs', async () => {
    await start({ scenario: 'empty' });
    await openFromDrawer('materials');
    await waitFor(element(by.id('materials.empty'))).toExist().withTimeout(15000);
    await expect(element(by.id('materials.tabs'))).toBeVisible();
  });
});
