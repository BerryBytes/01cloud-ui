import axios from 'axios';
import attachRetry, { shouldRetry, MAX_RETRIES } from '../../services/retryRequest';

// Builds an axios instance whose adapter replays the given outcomes in order.
// An outcome is { status, data } for a response, or { code } for an error
// without a response (network error, timeout).
function createClient(outcomes) {
  const calls = [];
  const adapter = (config) => {
    calls.push(config);
    const outcome = outcomes[Math.min(calls.length - 1, outcomes.length - 1)];
    if (outcome.code) {
      const error = new axios.AxiosError('failed', outcome.code, config);
      return Promise.reject(error);
    }
    const response = { data: outcome.data, status: outcome.status, statusText: '', headers: {}, config };
    if (outcome.status >= 400) {
      return Promise.reject(
        new axios.AxiosError('bad status', axios.AxiosError.ERR_BAD_RESPONSE, config, null, response)
      );
    }
    return Promise.resolve(response);
  };
  const client = axios.create({ adapter });
  attachRetry(client);
  // Same unwrapping the app's own response interceptor does.
  client.interceptors.response.use((response) =>
    response.data && typeof response.data.success !== 'undefined'
      ? { ...response, data: response.data.data }
      : response
  );
  return { client, calls };
}

async function settle(promise) {
  const result = promise.then(
    (value) => ({ value }),
    (error) => ({ error })
  );
  await jest.runAllTimersAsync();
  return result;
}

describe('retryRequest', () => {
  beforeEach(() => {
    jest.useFakeTimers({ legacyFakeTimers: false });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('does not retry a POST that failed with a network error', async () => {
    const { client, calls } = createClient([{ code: 'ERR_NETWORK' }]);
    const { error } = await settle(client.post('/items', { a: 1 }));
    expect(error.code).toBe('ERR_NETWORK');
    expect(calls).toHaveLength(1);
  });

  it('retries a POST that timed out', async () => {
    const { client, calls } = createClient([{ code: 'ECONNABORTED' }, { status: 200, data: { ok: true } }]);
    const { value } = await settle(client.post('/items', { a: 1 }));
    expect(value.data).toEqual({ ok: true });
    expect(calls).toHaveLength(2);
  });

  it('retries a GET on 503 up to the limit, then rejects', async () => {
    const { client, calls } = createClient([{ status: 503, data: {} }]);
    const { error } = await settle(client.get('/items'));
    expect(error.response.status).toBe(503);
    expect(calls).toHaveLength(MAX_RETRIES + 1);
  });

  it('retries a GET that failed with a network error', async () => {
    const { client, calls } = createClient([{ code: 'ERR_NETWORK' }, { status: 200, data: { ok: true } }]);
    const { value } = await settle(client.get('/items'));
    expect(value.data).toEqual({ ok: true });
    expect(calls).toHaveLength(2);
  });

  it('does not retry a GET that failed with 404', async () => {
    const { client, calls } = createClient([{ status: 404, data: {} }]);
    const { error } = await settle(client.get('/items'));
    expect(error.response.status).toBe(404);
    expect(calls).toHaveLength(1);
  });

  it('does not retry a cancelled request', () => {
    const cancel = new axios.CanceledError('cancelled', 'ERR_CANCELED', { method: 'get' });
    expect(shouldRetry(cancel)).toBe(false);
  });

  it('unwraps the response data once when a retried GET succeeds', async () => {
    const payload = { success: 1, message: 'ok', data: { id: 7 } };
    const { client, calls } = createClient([{ status: 502, data: {} }, { status: 200, data: payload }]);
    const { value } = await settle(client.get('/items/7'));
    expect(calls).toHaveLength(2);
    expect(value.data).toEqual({ id: 7 });
  });
});
