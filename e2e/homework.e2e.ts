// C16 #12 Homework and #13 Homework sheet (student). Mock clock: Mon 16 Nov 2026, 09:41 Beirut.
// List: stats, Missing first, chips filter on the phone. Sheet: a marked homework (mark, feedback, the
// handed-in file, no Submit); the returned-for-redo worksheet (reason), "Attach your work first", then a
// hand-in of two files with the stubbed picker (launch arg `stubPicker`, no system UI) → toast and the Submitted section;
// reopening it shows no Submit (one hand-in only). Empty scenario: the homework empty state.
import { by, device, element, expect, waitFor } from 'detox';
import { DEMO_LOGINS, HOME_READY, launch, openDrawer, signIn, visible } from './helpers';

async function scrollTo(scrollId: string, id: string, by_ = 250) {
  await waitFor(element(by.id(id)))
    .toBeVisible()
    .whileElement(by.id(scrollId))
    .scroll(by_, 'down');
}

async function openHomework(ready = 'homework.stats') {
  await openDrawer('home');
  await waitFor(element(by.id('drawer.item.homework')))
    .toBeVisible()
    .whileElement(by.id('drawer.list'))
    .scroll(200, 'down');
  await element(by.id('drawer.item.homework')).tap();
  await visible(ready);
}

describe('homework', () => {
  it('#12 list and #13 marked sheet', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openHomework();
    await expect(element(by.id('homework.section.missing.header'))).toBeVisible();
    await expect(element(by.id('homework.card.hw-366'))).toBeVisible();
    console.log('SHOT', await device.takeScreenshot('homework-all'));

    await element(by.id('homework.chips.submitted')).tap();
    await visible('homework.nothingHere');
    // Small phones: the last chips sit past the right edge of the row.
    await waitFor(element(by.id('homework.chips.marked')))
      .toBeVisible()
      .whileElement(by.id('homework.chips'))
      .scroll(150, 'right');
    await new Promise(r => setTimeout(r, 600)); // let the row stop sliding, or the tap is lost
    await element(by.id('homework.chips.marked')).tap();
    await visible('homework.card.hw-371');
    await element(by.id('homework.card.hw-371')).tap();
    await visible('homeworkSheet.mark');
    await scrollTo('homeworkSheet', 'homeworkSheet.feedback');
    await scrollTo('homeworkSheet', 'homeworkSheet.file.fil-hw371');
    await expect(element(by.id('homeworkSheet.submit'))).not.toExist();
    console.log('SHOT', await device.takeScreenshot('homework-sheet-marked'));
    await element(by.id('homeworkSheet.closeButton')).tap();
  });

  it('#13 hand in the returned worksheet once', async () => {
    await launch({ stubPicker: true });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openHomework();
    await element(by.id('homework.chips.todo')).tap();
    await visible('homework.card.hw-412');
    await element(by.id('homework.card.hw-412')).tap();
    await visible('homeworkSheet.redo');
    await scrollTo('homeworkSheet', 'homeworkSheet.submit');
    await element(by.id('homeworkSheet.submit')).tap();
    await visible('homeworkSheet.dropzone.error');
    await scrollTo('homeworkSheet', 'homeworkSheet.dropzone.files', 150);
    // Two pages in one hand-in.
    await element(by.id('homeworkSheet.dropzone.files')).tap();
    await visible('homeworkSheet.dropzone.file.0');
    await scrollTo('homeworkSheet', 'homeworkSheet.dropzone.files', 150);
    await element(by.id('homeworkSheet.dropzone.files')).tap();
    await visible('homeworkSheet.dropzone.file.1');
    console.log('SHOT', await device.takeScreenshot('homework-sheet-attached'));
    await scrollTo('homeworkSheet', 'homeworkSheet.submit');
    await element(by.id('homeworkSheet.submit')).tap();
    await waitFor(element(by.text('Homework submitted ✓')))
      .toBeVisible()
      .withTimeout(15000);

    await element(by.id('homework.chips.submitted')).tap();
    await visible('homework.card.hw-412');
    await element(by.id('homework.card.hw-412')).tap();
    await visible('homeworkSheet.closeButton');
    await expect(element(by.id('homeworkSheet.submit'))).not.toExist();
    console.log('SHOT', await device.takeScreenshot('homework-sheet-submitted'));
  });

  it('empty scenario', async () => {
    await launch({ scenario: 'empty' });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openHomework('homework.empty');
  });
});
