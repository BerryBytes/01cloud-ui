// Retries failed requests. This replaces the deprecated axios-retry package
// and keeps the behaviour this app had with axios 0.19 + axios-retry 3:
//
// - any request that timed out (ECONNABORTED) is retried;
// - idempotent requests (GET, HEAD, OPTIONS, PUT, DELETE) are retried when
//   there was no response or the server answered 5xx;
// - non-idempotent requests (POST, PATCH) are NOT retried on network errors.
//   axios 1.x labels those ERR_NETWORK; axios 0.19 gave them no code, so
//   axios-retry never retried them, and retrying could duplicate writes;
// - cancelled requests are never retried.
//
// Up to MAX_RETRIES retries, waiting retryCount * 1000 ms before each.

import axios from 'axios';

export const MAX_RETRIES = 3;
const IDEMPOTENT_METHODS = ['get', 'head', 'options', 'put', 'delete'];

export function shouldRetry(error) {
  if (!error || !error.config || axios.isCancel(error) || error.code === 'ERR_CANCELED') {
    return false;
  }
  if (error.code === 'ECONNABORTED') {
    return true;
  }
  const method = (error.config.method || 'get').toLowerCase();
  if (!IDEMPOTENT_METHODS.includes(method)) {
    return false;
  }
  if (!error.response) {
    return true;
  }
  const { status } = error.response;
  return status >= 500 && status <= 599;
}

export const retryDelay = (retryCount) => retryCount * 1000;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Registers the retry interceptor on an axios instance. Register it before
// any other response interceptor so the order matches axios-retry's.
export default function attachRetry(instance) {
  instance.interceptors.response.use(undefined, async (error) => {
    if (!shouldRetry(error)) {
      throw error;
    }
    const { config } = error;
    const retryCount = (config.__retryCount || 0) + 1;
    if (retryCount > MAX_RETRIES) {
      throw error;
    }
    config.__retryCount = retryCount;
    await wait(retryDelay(retryCount));
    return instance(config);
  });
}
