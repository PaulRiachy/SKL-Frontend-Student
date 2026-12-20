// C51: chat through the real hub on the local backend (hybrid build). The teacher side is a direct REST call.
// `$env:SKL_LIVE_PASSWORD` = DEVELOPMENT_SEED_PASSWORD of Apex-School-Backend/.env (never in the repo).
import { execSync } from 'node:child_process';
import { by, device, element, waitFor } from 'detox';
import { openFromDrawer, visible } from './helpers';

const BASE = 'http://localhost:5000';
const PASSWORD = process.env.SKL_LIVE_PASSWORD ?? '';

async function token(email: string): Promise<string> {
  const r = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password: PASSWORD, device: { platform: 'android', locale: 'en' } }),
  });
  const j = (await r.json()) as { accessToken: string };
  return j.accessToken;
}

async function teacherSends(text: string): Promise<void> {
  const t = await token('teacher@skl.test');
  const s = await token('student@skl.test');
  const list = await (await fetch(`${BASE}/conversations`, { headers: { authorization: `Bearer ${s}` } })).json();
  const id = (list as { items: { conversationId: string }[] }).items[0].conversationId;
  const r = await fetch(`${BASE}/conversations/${id}/messages`, {
    method: 'POST',
    headers: { authorization: `Bearer ${t}`, 'content-type': 'application/json', 'idempotency-key': `${Date.now()}-${Math.random()}` },
    body: JSON.stringify({ text }),
  });
  if (r.status !== 201) {
    throw new Error(`teacher send ${r.status}`);
  }
}

const seen = (text: string, ms = 15000) => waitFor(element(by.text(text))).toBeVisible().withTimeout(ms);

describe('student chat on the local backend', () => {
  beforeAll(async () => {
    if (!PASSWORD) {
      throw new Error('Set SKL_LIVE_PASSWORD');
    }
    await device.launchApp({ newInstance: true, launchArgs: { resetDb: true } });
    await visible('signIn.email', 60000);
    await element(by.id('signIn.email')).replaceText('student@skl.test');
    await element(by.id('signIn.password')).replaceText(PASSWORD);
    await element(by.id('signIn.submit')).tap();
    await visible('home.hero.menu', 60000);
    await openFromDrawer('messages');
  });

  it('a teacher message arrives in the open thread over the hub', async () => {
    await visible('messages.list', 30000);
    await element(by.text('Test Teacher')).atIndex(0).tap();
    await visible('chat.composer.input', 30000);
    const text = `hub live ${Date.now()}`;
    await teacherSends(text);
    await seen(text);
  });

  it('a message sent while the app is in the background is there after resume', async () => {
    await device.sendToHome();
    const text = `background ${Date.now()}`;
    await teacherSends(text);
    await device.launchApp({ newInstance: false });
    await seen(text, 20000);
  });

  it('after the gateway drops the socket, the hub reconnects, rejoins the thread and catches up', async () => {
    // Restarting the gateway container cuts every WebSocket (no code or config change). The client reconnects by itself.
    execSync('docker restart apex-school-backend-gateway-1', { stdio: 'ignore' });
    const text = `after restart ${Date.now()}`;
    await new Promise(r => setTimeout(r, 45000));
    await teacherSends(text);
    await seen(text, 60000);
    const live = `live again ${Date.now()}`;
    await teacherSends(live);
    await seen(live, 20000);
  });

  // The local backend signs links on local-storage.invalid: the signed link is fetched (200) but cannot be opened, so
  // the viewer must end in its error state with Try again, not hang. (Real PDF decoding: on the phone.)
  it('a material whose file cannot be reached shows the viewer error with Try again', async () => {
    await device.pressBack();
    await openFromDrawer('materials', 'messages');
    await visible('materials.tabs', 30000);
    await element(by.id('materials.tabs.textbooks')).tap();
    await visible('materials.item.8f000000-0000-4000-8000-0000000000b0', 30000);
    await element(by.id('materials.item.8f000000-0000-4000-8000-0000000000b0')).tap();
    await visible('viewer.title', 30000);
    await visible('viewer.error', 60000);
    await visible('viewer.retry');
  });
});
