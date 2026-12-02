const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { createServer } = require('../server');

async function get(server) {
    await new Promise((resolve) => server.listen(0, resolve));
    try {
        const { port } = server.address();
        const res = await fetch(`http://127.0.0.1:${port}/`);
        return { status: res.status, type: res.headers.get('content-type'), body: await res.text() };
    } finally {
        await new Promise((resolve) => server.close(resolve));
    }
}

test('GET / serves index.html', async () => {
    const res = await get(createServer());
    assert.strictEqual(res.status, 200);
    assert.match(res.type, /text\/html/);
    assert.match(res.body, /<title>Hello, world!<\/title>/);
});

test('missing index.html returns 404 without crashing', async () => {
    const server = createServer(path.join(__dirname, 'does-not-exist.html'));
    const res = await get(server);
    assert.strictEqual(res.status, 404);
    assert.match(res.body, /File not found/);
});
