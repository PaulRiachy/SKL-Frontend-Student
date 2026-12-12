// C20 #08 Messages and #09 Chat (student). Mock clock: Mon 16 Nov 2026 09:41.
// Messages: Ms. Khoury (1 unread) and Mr. Daccache. Chat: open the Khoury thread, send, the bubble is sent,
// the teacher's fake reply arrives over the mock hub (~2 s). New thread: + → Mr. Itani → first message.
// Arabic: both screens in RTL (screenshots). Error states: states.e2e.ts (the errors scenario also fails the drawer).
import { by, device, element, expect, waitFor } from 'detox';
import { DEMO_LOGINS, HOME_READY, launch, openDrawer, signIn, visible } from './helpers';

async function openMessages(from = 'home') {
  await openDrawer(from);
  await waitFor(element(by.id('drawer.item.messages')))
    .toBeVisible()
    .whileElement(by.id('drawer.list'))
    .scroll(200, 'down');
  await element(by.id('drawer.item.messages')).tap();
}

describe('messaging', () => {
  it('08 list → 09 thread, send, fake reply', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openMessages();
    await visible('messages.row.cnv-88');
    await visible('messages.row.cnv-88.unread');
    console.log('SHOT', await device.takeScreenshot('messages'));
    await element(by.id('messages.row.cnv-88')).tap();
    await visible('chat.message.msg-3');
    await element(by.id('chat.composer.input')).replaceText('See you Monday');
    await element(by.id('chat.composer.send')).tap();
    await waitFor(element(by.text('See you Monday'))).toBeVisible().withTimeout(5000);
    await waitFor(element(by.text('Thanks for your message, I’ll get back to you after class.')))
      .toBeVisible()
      .withTimeout(8000);
    console.log('SHOT', await device.takeScreenshot('chat'));
    await device.pressBack();
    await visible('messages.row.cnv-88');
  });

  it('new thread from the + sheet', async () => {
    await launch();
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openMessages();
    await visible('messages.row.cnv-88');
    await element(by.id('messages.new')).tap();
    await visible('messages.startSheet.u-302');
    await element(by.id('messages.startSheet.u-302')).tap();
    await visible('chat.newThreadHint');
    await element(by.id('chat.composer.input')).replaceText('Bonjour Mr. Itani');
    await element(by.id('chat.composer.send')).tap();
    await waitFor(element(by.text('Bonjour Mr. Itani'))).toBeVisible().withTimeout(5000);
    await expect(element(by.id('chat.newThreadHint'))).not.toExist();
  });

  it('arabic rtl', async () => {
    await launch({ language: 'ar' });
    await signIn(DEMO_LOGINS.student);
    await visible(HOME_READY);
    await openMessages();
    await visible('messages.row.cnv-88');
    console.log('SHOT', await device.takeScreenshot('messages-ar'));
    await element(by.id('messages.row.cnv-88')).tap();
    await visible('chat.message.msg-3');
    console.log('SHOT', await device.takeScreenshot('chat-ar'));
  });
});
