// C22: the `errors` scenario on every drawer screen. Sign in normally, then relaunch on the same session with
// every GET answering 500: the drawer comes from the saved CMS config, each screen shows its ErrorState with
// Try again and the reference, and the app stays usable. (Signing in under `errors`: auth.e2e.ts.)
import { by, element } from 'detox';
import { launch, openFromDrawer, start, visible } from './helpers';

/** Two retries with backoff come before the error. */
const ERROR_TIMEOUT = 30000;

/** Drawer key → testID prefix of its screen (they differ for the exam timetable). */
async function walk(keys: readonly (readonly [key: string, screen: string])[]) {
  await start();
  await launch({ scenario: 'errors', resetDb: false });
  let from = 'home';
  for (const [key, screen] of keys) {
    await openFromDrawer(key, from);
    await visible(`${screen}.error`, ERROR_TIMEOUT);
    await visible(`${screen}.error.retry`);
    from = screen;
  }
  return from;
}

describe('errors scenario', () => {
  it('Home keeps its hero and offers a retry', async () => {
    await start();
    await launch({ scenario: 'errors', resetDb: false });
    await visible('home.hero.menu', 60000);
    await visible('home.error', ERROR_TIMEOUT);
    await element(by.id('home.error.retry')).tap();
    await visible('home.error', ERROR_TIMEOUT);
  });

  it('learning screens', async () => {
    await walk([
      ['agenda', 'agenda'],
      ['materials', 'materials'],
      ['timetable', 'timetable'],
      ['homework', 'homework'],
      ['examTimetable', 'exams'],
      ['grades', 'grades'],
      ['reportCards', 'reportCards'],
    ]);
  });

  it('school life, account and Settings', async () => {
    const last = await walk([
      ['conduct', 'conduct'],
      ['attendance', 'attendance'],
      ['messages', 'messages'],
      ['notifications', 'notifications'],
      ['news', 'news'],
      ['library', 'library'],
      ['calendar', 'calendar'],
      ['fees', 'fees'],
      ['help', 'help'],
    ]);
    // Settings lives on the device: only the notification switches fail.
    await openFromDrawer('settings', last);
    await visible('settings.notifyError', ERROR_TIMEOUT);
  });
});
