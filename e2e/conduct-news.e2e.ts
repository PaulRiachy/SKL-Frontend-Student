// C19 #20 Conduct notes and #10 School news (student). Mock clock: Mon 16 Nov 2026.
// Conduct: the grade hero ("Very good"), the counts, the 4 prototype notes; the Concerns chip keeps 2 notes,
// Warnings shows "No notes here". News: the prototype cards, a highlighted storm alert, an attachment opens in
// the viewer (stubDownload), the list loads its second page at the end. Arabic: both screens in RTL (screenshots).
import { by, device, element, expect } from 'detox';
import { openFromDrawer, scrollTo, start, tapChip, visible } from './helpers';

describe('conduct notes and school news', () => {
  it('20 conduct grade, counts, chips', async () => {
    await start();
    await openFromDrawer('conduct');
    await visible('conduct.hero');
    await expect(element(by.text('Very good'))).toBeVisible();
    await visible('conduct.summary');
    console.log('SHOT', await device.takeScreenshot('conduct'));
    await scrollTo('conduct.scroll', 'conduct.chips.concern');
    await tapChip('conduct.chips', 'concern');
    await visible('conduct.note.cn-803');
    await expect(element(by.id('conduct.note.cn-805'))).not.toExist();
    await tapChip('conduct.chips', 'warning');
    await visible('conduct.noMatch');
    await tapChip('conduct.chips', 'all', 'left');
    await scrollTo('conduct.scroll', 'conduct.footer');
  });

  it('10 news cards, attachment in the viewer, next page', async () => {
    await start({ stubDownload: true });
    await openFromDrawer('news');
    await visible('news.card.ann-31');
    await visible('news.card.ann-30.cta');
    console.log('SHOT', await device.takeScreenshot('news'));
    await scrollTo('news.list', 'news.card.ann-28.attachment.0');
    await element(by.id('news.card.ann-28.attachment.0')).tap();
    await visible('viewer.pdf');
    await expect(element(by.id('viewer.title'))).toHaveText('Lab safety rules.pdf');
    await element(by.id('viewer.close')).tap();
    await visible('news.card.ann-28');
    await scrollTo('news.list', 'news.card.ann-18');
  });

  it('arabic rtl', async () => {
    await start({ language: 'ar' });
    await openFromDrawer('conduct');
    await visible('conduct.hero');
    console.log('SHOT', await device.takeScreenshot('conduct-ar'));
    await openFromDrawer('news', 'conduct');
    await visible('news.card.ann-31');
    console.log('SHOT', await device.takeScreenshot('news-ar'));
  });
});
