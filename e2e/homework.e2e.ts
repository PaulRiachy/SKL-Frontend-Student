// C16 #12 Homework and #13 Homework sheet (student). Mock clock: Mon 16 Nov 2026, 09:41 Beirut.
// List: stats, Missing first, chips filter on the phone. Sheet: a marked homework (mark, feedback, the
// handed-in file, no Submit); the returned-for-redo worksheet (reason), "Attach your work first", then a
// hand-in of two files with the stubbed picker (launch arg `stubPicker`, no system UI) → toast and the Submitted section;
// reopening it shows no Submit (one hand-in only). Empty scenario: the homework empty state.
import { by, device, element, expect, waitFor } from 'detox';
import { openFromDrawer, scrollTo, start, tapChip, visible } from './helpers';

async function openHomework(ready = 'homework.stats') {
  await openFromDrawer('homework');
  await visible(ready);
}

describe('homework', () => {
  it('#12 list and #13 marked sheet', async () => {
    await start();
    await openHomework();
    await expect(element(by.id('homework.section.missing.header'))).toBeVisible();
    await expect(element(by.id('homework.card.hw-366'))).toBeVisible();
    console.log('SHOT', await device.takeScreenshot('homework-all'));

    await tapChip('homework.chips', 'submitted');
    await visible('homework.nothingHere');
    await tapChip('homework.chips', 'marked');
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
    await start({ stubPicker: true });
    await openHomework();
    await tapChip('homework.chips', 'todo');
    await visible('homework.card.hw-412');
    await element(by.id('homework.card.hw-412')).tap();
    await visible('homeworkSheet.redo');
    await scrollTo('homeworkSheet', 'homeworkSheet.submit');
    await element(by.id('homeworkSheet.submit')).tap();
    await visible('homeworkSheet.dropzone.error');
    await scrollTo('homeworkSheet', 'homeworkSheet.dropzone.files', 'down', 150);
    // Two pages in one hand-in.
    await element(by.id('homeworkSheet.dropzone.files')).tap();
    await visible('homeworkSheet.dropzone.file.0');
    await scrollTo('homeworkSheet', 'homeworkSheet.dropzone.files', 'down', 150);
    await element(by.id('homeworkSheet.dropzone.files')).tap();
    await visible('homeworkSheet.dropzone.file.1');
    console.log('SHOT', await device.takeScreenshot('homework-sheet-attached'));
    await scrollTo('homeworkSheet', 'homeworkSheet.submit');
    await element(by.id('homeworkSheet.submit')).tap();
    await waitFor(element(by.text('Homework submitted ✓')))
      .toBeVisible()
      .withTimeout(15000);

    await tapChip('homework.chips', 'submitted');
    await visible('homework.card.hw-412');
    await element(by.id('homework.card.hw-412')).tap();
    await visible('homeworkSheet.closeButton');
    await expect(element(by.id('homeworkSheet.submit'))).not.toExist();
    console.log('SHOT', await device.takeScreenshot('homework-sheet-submitted'));
  });

  it('empty scenario', async () => {
    await start({ scenario: 'empty' });
    await openHomework('homework.empty');
  });
});
