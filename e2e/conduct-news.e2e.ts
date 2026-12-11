// C19 #20 Conduct notes and #10 School news (student). Mock clock: Mon 16 Nov 2026.
// Conduct: the grade hero ("Very good"), the counts, the 4 prototype notes; the Concerns chip keeps 2 notes,
// Warnings shows "No notes here". News: the prototype cards, a highlighted storm alert, an attachment opens in
// the viewer (stubDownload), the list loads its second page at the end. Arabic: both screens in RTL (screenshots).
import { by, device, element, expect, waitFor } from 'detox';
import { DEMO_LOGINS, HOME_READY, launch, openDrawer, signIn, visible } from './helpers';

async function openFromDrawer(key: string, from = 'home') {
  await openDrawer(from);
  await waitFor(element(by.id(`drawer.item.${key}`)))
    .toBeVisible()
    .whileElement(by.id('drawer.list'))
    .scroll(200, 'down');
  await element(by.id(`drawer.item.${key}`)).tap();
}

async function scrollTo(list: string, id: string, direction: 'down' | 'up' = 'down') {
  await waitFor(element(by.id(id)))
    .toBeVisible()
    .whileElement(by.id(list))
    .scroll(300, direction);
}

describe('conduct notes and school news', () => {
  it('20 conduct grade, counts, chips', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('conduct');
    await visible('conduct.hero');
    await expect(element(by.text('Very good'))).toBeVisible();
    await visible('conduct.summary');
    console.log('SHOT', await device.takeScreenshot('conduct'));
    await scrollTo('conduct.scroll', 'conduct.chips.concern');
    await element(by.id('conduct.chips.concern')).tap();
    await visible('conduct.note.cn-803');
    await expect(element(by.id('conduct.note.cn-805'))).not.toExist();
    await element(by.id('conduct.chips.warning')).tap();
    await visible('conduct.noMatch');
    await element(by.id('conduct.chips.all')).tap();
    await scrollTo('conduct.scroll', 'conduct.footer');
  });

  it('10 news cards, attachment in the viewer, next page', async () => {
    await launch({ stubDownload: true });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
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
    await launch({ language: 'ar' });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openFromDrawer('conduct');
    await visible('conduct.hero');
    console.log('SHOT', await device.takeScreenshot('conduct-ar'));
    await openFromDrawer('news', 'conduct');
    await visible('news.card.ann-31');
    console.log('SHOT', await device.takeScreenshot('news-ar'));
  });
});
