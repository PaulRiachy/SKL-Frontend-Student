// C46 tracker gaps (student). Mock clock: Mon 16 Nov 2026.
// P63 notification filter chips, P65 announcement detail from School news, P34 lesson detail from the materials list.
import { by, element, expect } from 'detox';
import { openFromDrawer, scrollTo, start, tapChip, visible } from './helpers';

describe('C46 tracker gaps', () => {
  it('P63 notification filters: Unread keeps unread rows only, back to All', async () => {
    await start();
    await openFromDrawer('notifications');
    await visible('notifications.row.ntf-1');
    await visible('notifications.filters');
    await tapChip('notifications.filters', 'unread');
    await visible('notifications.row.ntf-1');
    await tapChip('notifications.filters', 'all', 'left');
    await visible('notifications.row.ntf-1');
  });

  it('P65 a news card opens its detail, back returns to the list', async () => {
    await start();
    await openFromDrawer('news');
    await visible('news.card.ann-31');
    await element(by.id('news.card.ann-31.open')).tap();
    await visible('newsDetail.card');
    await expect(element(by.text('Radicals quiz results are in 📊'))).toBeVisible();
    await element(by.id('newsDetail.back')).tap();
    await visible('news.card.ann-31');
  });

  it('P34 a lesson card opens the lesson detail with its materials', async () => {
    await start();
    await openFromDrawer('materials');
    await scrollTo('materials.scroll', 'materials.lesson.les-62');
    await element(by.id('materials.lesson.les-62.open')).tap();
    await visible('lessonDetail.summary');
    await visible('lessonDetail.materials');
    await element(by.id('lessonDetail.back')).tap();
    await visible('materials.lesson.les-62');
  });
});
