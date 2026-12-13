// C15 #22 Agenda, #25 Attendance, #19 Exam timetable (student). Mock clock: Mon 16 Nov 2026, 09:41 Beirut.
// Agenda: today unsigned with "Later today", the previous week's Tuesday signed by Fadi Haddad. Attendance:
// 97 % and the counts. Exams: French next, the sheet's Remind me toast, the Completed tab. Empty scenario: the
// three screens' empty states. "Add to calendar" is not tapped here (system permission dialog); Jest covers it.
import { by, device, element, expect, waitFor } from 'detox';
import { openFromDrawer, scrollTo, start, visible } from './helpers';

describe('agenda, attendance and exams', () => {
  it('#22: today, then a signed day of the previous week', async () => {
    await start();
    await openFromDrawer('agenda');
    await visible('agenda.week');
    await expect(element(by.id('agenda.dayStatus'))).toBeVisible();
    await scrollTo('agenda.scroll', 'agenda.day.laterToday');
    await scrollTo('agenda.scroll', 'agenda.signature.unsigned');
    console.log('SHOT', await device.takeScreenshot('agenda-today'));

    await waitFor(element(by.id('agenda.week.prev')))
      .toBeVisible()
      .whileElement(by.id('agenda.scroll'))
      .scroll(600, 'up');
    await element(by.id('agenda.week.prev')).tap();
    await visible('agenda.week.2026-11-10');
    await element(by.id('agenda.week.2026-11-10')).tap();
    await scrollTo('agenda.scroll', 'agenda.signature.signedBy');
    await expect(element(by.id('agenda.signature.note'))).not.toExist();
    console.log('SHOT', await device.takeScreenshot('agenda-signed'));
  });

  it('#25: rate and counts', async () => {
    await start();
    await openFromDrawer('attendance');
    await visible('attendance.hero');
    await expect(element(by.text('97%'))).toBeVisible();
    await expect(element(by.id('attendance.counts.present'))).toBeVisible();
    await scrollTo('attendance.scroll', 'attendance.day.2026-11-12');
    console.log('SHOT', await device.takeScreenshot('attendance'));
  });

  it('#19: next exam, the sheet and Remind me, completed', async () => {
    await start();
    await openFromDrawer('examTimetable');
    await visible('exams.next');
    console.log('SHOT', await device.takeScreenshot('exams'));
    await scrollTo('exams.scroll', 'exams.item.ex-freb9.card');
    await element(by.id('exams.item.ex-freb9.card')).tap();
    await visible('examSheet.remind');
    await expect(element(by.text('B-14'))).toBeVisible();
    console.log('SHOT', await device.takeScreenshot('exam-sheet'));
    await element(by.id('examSheet.remind')).tap();
    await waitFor(element(by.text('Revision reminder set 🔔'))).toBeVisible().withTimeout(5000);

    await scrollTo('exams.scroll', 'exams.tabs');
    await element(by.text('Completed')).tap();
    await visible('exams.completed');
  });

  it('empty scenario: the three empty states', async () => {
    await start({ scenario: 'empty' });
    let from = 'home';
    for (const [key, screen, id] of [
      ['agenda', 'agenda', 'agenda.nothingYet'],
      ['attendance', 'attendance', 'attendance.empty'],
      ['examTimetable', 'exams', 'exams.empty'],
    ]) {
      await openFromDrawer(key, from);
      from = screen;
      await waitFor(element(by.id(id))).toExist().withTimeout(15000);
      console.log('SHOT', await device.takeScreenshot(`empty-${key}`));
    }
  });
});
