const base = 'http://127.0.0.1:9222';
const newPageResp = await fetch(`${base}/json/new?${encodeURIComponent('http://localhost:5173/')}`, { method: 'PUT' });
const target = await newPageResp.json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
const events = [];
let nextId = 1;
const pending = new Map();

function send(method, params = {}) {
  const id = nextId++;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  if (message.id) {
    const task = pending.get(message.id);
    if (task) {
      pending.delete(message.id);
      if (message.error) task.reject(message.error);
      else task.resolve(message.result);
    }
    return;
  }

  if (message.method === 'Runtime.exceptionThrown') {
    events.push({ type: 'exception', details: message.params.exceptionDetails });
  }
  if (message.method === 'Runtime.consoleAPICalled') {
    events.push({ type: 'console', details: { type: message.params.type, args: message.params.args.map((arg) => arg.value ?? arg.description) } });
  }
  if (message.method === 'Network.loadingFailed') {
    events.push({ type: 'networkFailed', details: message.params });
  }
  if (message.method === 'Log.entryAdded') {
    events.push({ type: 'log', details: message.params.entry });
  }
});

await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});

await send('Runtime.enable');
await send('Page.enable');
await send('Network.enable');
await send('Log.enable');
await send('Page.navigate', { url: 'http://localhost:5173/' });
await new Promise((resolve) => setTimeout(resolve, 7000));

const textResult = await send('Runtime.evaluate', {
  expression: `JSON.stringify({
    href: location.href,
    title: document.title,
    bodyText: document.body.innerText,
    rootHtml: document.getElementById('root')?.innerHTML ?? null
  })`,
  returnByValue: true,
});

console.log('===PAGE_STATE===');
console.log(textResult.result.value);
console.log('===EVENTS===');
console.log(JSON.stringify(events, null, 2));

ws.close();
await fetch(`${base}/json/close/${target.id}`);
