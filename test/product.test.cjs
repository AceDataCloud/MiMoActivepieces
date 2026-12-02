const assert = require('node:assert/strict');
const test = require('node:test');
const { httpClient } = require('../dist/src/lib/secure-http.js');
const { completeTextAction } = require('../dist/src/lib/actions/complete-text.js');
const { cases } = require('../scripts/ce-fixture-cases.json');
const auth = { secret_text: 'fixture-key' };
const actions = { complete_text: completeTextAction };

for (const fixture of cases) {
  test(fixture.name, async () => {
    const original = httpClient.sendRequest;
    const requests = [];
    httpClient.sendRequest = async (request) => {
      requests.push(request);
      assert.ok(fixture.response);
      if (fixture.response.status >= 400)
        throw new Error(`Ace Data Cloud HTTP ${fixture.response.status}.`);
      return fixture.response;
    };
    try {
      const action = actions[fixture.action];
      const run = action.run({ auth, propsValue: fixture.input });
      if (fixture.error) await assert.rejects(run, new RegExp(fixture.error));
      else assert.deepEqual(await run, fixture.expected);
      assert.equal(requests.length, fixture.request ? 1 : 0);
      if (!fixture.request) return;
      const [request] = requests;
      assert.equal(request.url, `https://api.acedata.cloud${fixture.route}`);
      assert.equal(request.method, 'POST');
      assert.equal(request.headers.Authorization, 'Bearer fixture-key');
      assert.deepEqual(request.body, fixture.request);
    } finally {
      httpClient.sendRequest = original;
    }
  });
}
