
import { spawn } from 'node:child_process';
import fs from 'node:fs';
// A Chromium browser to drive. Set BROWSER to use another one.
const EDGE = process.env.BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function launch({ port = 9333, profile, downloads, extraArgs = [] }) {
  const proc = spawn(EDGE, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + profile, '--no-first-run', '--disable-gpu', '--window-size=1280,900', ...extraArgs, 'about:blank'], { stdio: 'ignore' });
  let target;
  for (let i = 0; i < 50; i++) {
    try { const list = await (await fetch('http://127.0.0.1:' + port + '/json')).json(); target = list.find((t) => t.type === 'page'); if (target) break; } catch (e) {}
    await sleep(200);
  }
  if (!target) throw new Error('browser did not start');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(); const problems = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id); msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result); return; }
    if (msg.method === 'Runtime.exceptionThrown') problems.push('exception: ' + (msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text));
    if (msg.method === 'Log.entryAdded' && ['error', 'warning'].includes(msg.params.entry.level)) problems.push(msg.params.entry.level + ': ' + msg.params.entry.text + ' ' + (msg.params.entry.url || ''));
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') problems.push('console.error: ' + msg.params.args.map((a) => a.value || a.description).join(' '));
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable'); await send('DOM.enable');
  if (downloads) await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: downloads.replaceAll('/', '\\') }).catch(async () => send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: downloads.replaceAll('/', '\\') }));
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error('eval failed: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r.result.value;
  };
  const page = {
    problems, send, evaluate,
    goto: async (url) => { await send('Page.navigate', { url }); await sleep(800); },
    waitFor: async (expression, timeout = 15000, label = expression) => { const end = Date.now() + timeout; while (Date.now() < end) { try { const v = await evaluate(expression); if (v) return v; } catch (e) {} await sleep(250); } throw new Error('timed out waiting for: ' + label); },
    text: (sel) => evaluate('(document.querySelector(' + JSON.stringify(sel) + ')||{}).innerText || null'),
    fill: (sel, value) => evaluate('(() => { const el = document.querySelector(' + JSON.stringify(sel) + '); if (!el) throw new Error("no element ' + sel.replaceAll('"', "'") + '"); const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : el.tagName === "SELECT" ? HTMLSelectElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, "value").set.call(el, ' + JSON.stringify(value) + '); el.dispatchEvent(new Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true })); return true; })()'),
    click: (sel) => evaluate('(() => { const el = document.querySelector(' + JSON.stringify(sel) + '); if (!el) throw new Error("no element ' + sel.replaceAll('"', "'") + '"); el.click(); return true; })()'),
    clickText: (text, tag = 'button') => evaluate('(() => { const el = [...document.querySelectorAll(' + JSON.stringify(tag) + ')].find((b) => b.innerText.trim() === ' + JSON.stringify(text) + '); if (!el) throw new Error("no ' + tag + ' with text ' + text + '"); if (el.disabled) throw new Error("' + text + ' is disabled"); el.click(); return true; })()'),
    setFile: async (sel, path) => { const doc = await send('DOM.getDocument'); const node = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: sel }); if (!node.nodeId) throw new Error('no file input ' + sel); await send('DOM.setFileInputFiles', { nodeId: node.nodeId, files: [path.replaceAll('/', '\\')] }); },
    shot: async (path) => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path, Buffer.from(r.data, 'base64')); },
    close: async () => { try { await send('Browser.close'); } catch (e) {} proc.kill(); },
  };
  return page;
}
