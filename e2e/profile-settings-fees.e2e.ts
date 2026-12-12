// C21 (student): #30 Fees + #32 receipt, #33 Profile, #34 Edit profile, #35 Settings, #36 Change password,
// #37 Help and the biometric lock. Mock clock: Mon 16 Nov 2026. The receipt PDF, phone and mail links are
// recorded (stubExternal); the fingerprint prompt is stubbed (stubBiometrics), the real one is a phone check.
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
    .scroll(250, direction);
}

async function start(options: Parameters<typeof launch>[0] = {}) {
  await launch(options);
  await signIn(DEMO_LOGINS.student);
  await visible(HOME_READY);
}

describe('profile, settings, help and fees', () => {
  it('30 + 32 fees: balance, callout, invoices, receipt PDF', async () => {
    await start({ stubExternal: true });
    await openFromDrawer('fees');
    await visible('fees.hero');
    await expect(element(by.text('$1,770'))).toBeVisible();
    await visible('fees.managed');
    await scrollTo('fees.scroll', 'fees.row.fee-2');
    await element(by.id('fees.row.fee-2')).tap();
    await visible('receipt.details');
    await element(by.id('receipt.download')).tap();
    await waitFor(element(by.text('Receipt opened (PDF)')))
      .toBeVisible()
      .withTimeout(10000);
  });

  it('33 + 34 profile from Home, then the phone is edited in Settings', async () => {
    await start();
    await element(by.id('home.hero.identity')).tap();
    await visible('profile.hero');
    await scrollTo('profile.scroll', 'profile.contacts');
    await device.pressBack();
    await visible('settings.identity');
    await element(by.id('settings.identity')).tap();
    await visible('editProfile.phone');
    await element(by.id('editProfile.phone')).replaceText('12');
    await element(by.id('editProfile.save')).tap();
    await visible('editProfile.phone.error');
    await element(by.id('editProfile.phone')).replaceText('+961 70 555 111');
    await element(by.id('editProfile.save')).tap();
    await waitFor(element(by.text('Profile updated ✓')))
      .toBeVisible()
      .withTimeout(10000);
  });

  it('35 settings: a switch, dark appearance, biometric switch', async () => {
    await start({ stubBiometrics: 'ok' });
    await openFromDrawer('settings');
    await visible('settings.notify.push.switch');
    await element(by.id('settings.notify.push.switch')).tap();
    await waitFor(element(by.text('Push notifications off')))
      .toBeVisible()
      .withTimeout(10000);
    await scrollTo('settings.scroll', 'settings.preferences.appearance');
    await element(by.id('settings.preferences.appearance')).tap();
    await visible('settings.preferences.appearanceSheet.dark');
    await element(by.id('settings.preferences.appearanceSheet.dark')).tap();
    await waitFor(element(by.id('settings.preferences.appearanceSheet.dark')))
      .not.toBeVisible()
      .withTimeout(5000);
    // The "Appearance: Dark" toast sits over the bottom rows for 4 s and takes the tap: let it go first.
    await waitFor(element(by.id('toast.message')))
      .not.toBeVisible()
      .withTimeout(10000);
    await scrollTo('settings.scroll', 'settings.security.biometrics.switch');
    await element(by.id('settings.security.biometrics.switch')).tap();
    await waitFor(element(by.text('Fingerprint or face login on')))
      .toBeVisible()
      .withTimeout(10000);

    // Next start: locked until the scan is accepted.
    await launch({ resetDb: false, stubBiometrics: 'cancel' });
    await visible('lock.message', 60000);
    await expect(element(by.id(HOME_READY))).not.toExist();
    await launch({ resetDb: false, stubBiometrics: 'ok' });
    await visible(HOME_READY, 60000);
  });

  it('36 change password: back to sign-in with a notice', async () => {
    await start();
    await openFromDrawer('settings');
    await scrollTo('settings.scroll', 'settings.security.password');
    await element(by.id('settings.security.password')).tap();
    await visible('password.current');
    await element(by.id('password.current')).replaceText('secret123');
    await element(by.id('password.new')).replaceText('newpass123');
    await element(by.id('password.confirm')).replaceText('newpass123');
    await element(by.id('password.submit')).tap();
    await visible('signIn.passwordChanged');
    await signIn(DEMO_LOGINS.student, 'newpass123');
    await visible(HOME_READY);
  });

  it('37 help: contact card and FAQ', async () => {
    await start({ stubExternal: true });
    await openFromDrawer('help');
    await visible('help.school');
    await element(by.id('help.call')).tap();
    await scrollTo('help.scroll', 'help.faqs');
    const firstQuestion = element(by.id(/^help\.faq\.[^.]+$/)).atIndex(0);
    await waitFor(firstQuestion).toBeVisible().whileElement(by.id('help.scroll')).scroll(250, 'down');
    await firstQuestion.tap();
    await waitFor(element(by.id(/^help\.faq\.[^.]+\.answer$/))).toExist().withTimeout(5000);
  });

  it('errors: fees and help show their error; Settings keeps Log out', async () => {
    await start();
    // Same session, every GET fails. The drawer comes from the saved CMS config.
    await launch({ scenario: 'errors', resetDb: false });
    await openFromDrawer('fees');
    await visible('fees.error', 30000);
    await openFromDrawer('help', 'fees');
    await visible('help.error', 30000);
    await openFromDrawer('settings', 'help');
    await visible('settings.notifyError', 30000);
    await scrollTo('settings.scroll', 'settings.logout');
  });

  it('arabic rtl', async () => {
    await start({ language: 'ar' });
    await openFromDrawer('fees');
    await visible('fees.hero');
    await openFromDrawer('settings', 'fees');
    await visible('settings.identity');
    await scrollTo('settings.scroll', 'settings.logout');
    await openFromDrawer('help', 'settings');
    await visible('help.school');
  });
});
