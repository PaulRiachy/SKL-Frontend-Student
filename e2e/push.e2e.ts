// C39: a tapped push opens its screen once signed in; a screen the app doesn't know opens Notifications.
// `stubPush` stands in for the tap: Detox cannot send a real push on Android (real ones: PROGRESS, C39 log).
import { launch, DEMO_LOGINS, signIn, visible } from './helpers';

describe('push notifications', () => {
  it('opens the target after sign-in', async () => {
    await launch({ stubPush: { screen: 'Grades' } });
    await signIn(DEMO_LOGINS.student);
    await visible('grades.menu');
  });

  it('an unknown screen opens Notifications', async () => {
    await launch({ stubPush: { screen: 'Spaceship' } });
    await signIn(DEMO_LOGINS.student);
    await visible('notifications.menu');
  });
});
