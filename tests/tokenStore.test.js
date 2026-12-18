import test from 'node:test';
import assert from 'node:assert/strict';
import { rememberToken, readToken, forgetToken, clearTokens } from '../src/tokenStore.js';

test('copies are scoped to owner and token, including revoke and logout', () => {
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    setItem(key, value) { this[key] = value; },
    getItem(key) { return this[key] ?? null; },
    removeItem(key) { delete this[key]; },
  } });
  try {
    assert.equal(rememberToken('a', '1', 'first'), true);
    rememberToken('a', '2', 'second');
    rememberToken('b', '1', 'other');
    forgetToken('a', '1');
    assert.equal(readToken('a', '1'), null);
    assert.equal(readToken('a', '2'), 'second');
    clearTokens('a');
    assert.equal(readToken('a', '2'), null);
    assert.equal(readToken('b', '1'), 'other');
  } finally {
    delete globalThis.localStorage;
  }
});

test('disabled storage reports failure without breaking creation', () => {
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('disabled'); } });
  assert.equal(rememberToken('a', '1', 'secret'), false);
  assert.equal(readToken('a', '1'), null);
  clearTokens('a');
  delete globalThis.localStorage;
});
