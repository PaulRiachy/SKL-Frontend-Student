// C22: the `empty` scenario for the modules whose own flow has no empty case: every list comes back empty and
// the screen says so. Home, notifications, agenda, attendance, exams, homework, grades, report cards and
// materials have theirs in their module's flow.
import { by, element, expect } from 'detox';
import { openFromDrawer, scrollTo, start, visible } from './helpers';

describe('empty scenario', () => {
  it('school life and communication', async () => {
    await start({ scenario: 'empty' });
    await openFromDrawer('timetable');
    await visible('timetable.empty');
    await openFromDrawer('calendar', 'timetable');
    await scrollTo('calendar.scroll', 'calendar.empty');
    await expect(element(by.id('calendar.grid'))).toExist();
    await openFromDrawer('conduct', 'calendar');
    await visible('conduct.empty');
    await openFromDrawer('news', 'conduct');
    await visible('news.empty');
  });

  it('messages, library, fees and help', async () => {
    await start({ scenario: 'empty' });
    await openFromDrawer('messages');
    await visible('messages.empty');
    await expect(element(by.id('messages.new'))).toBeVisible();
    await openFromDrawer('library', 'messages');
    await visible('library.empty');
    await openFromDrawer('fees', 'library');
    await visible('fees.empty');
    // Help keeps the school's contact card; only the questions are missing.
    await openFromDrawer('help', 'fees');
    await visible('help.school');
    await scrollTo('help.scroll', 'help.noFaqs');
  });
});
