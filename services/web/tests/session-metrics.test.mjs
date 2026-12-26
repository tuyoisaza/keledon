import test from 'node:test';
import assert from 'node:assert/strict';
import { readSessionMetrics } from '../src/lib/session-metrics.ts';

const fallback = { duration: 0, confidence: 0, intent: 'unknown' };

test('missing, malformed, null and non-object metadata do not abort session lists', () => {
    for (const value of [undefined, null, '', 'malformed', 'null', '[]', '42', '"text"']) {
        assert.deepEqual(readSessionMetrics(value), fallback);
    }
});

test('valid metrics retain their numeric values and intent', () => {
    assert.deepEqual(readSessionMetrics('{"duration":75,"confidence":0.92,"intent":"returns"}'),
        { duration: 75, confidence: 0.92, intent: 'returns' });
});

test('invalid individual fields do not suppress valid fields', () => {
    assert.deepEqual(readSessionMetrics('{"duration":"75","confidence":0.5,"intent":{}}'),
        { duration: 0, confidence: 0.5, intent: 'unknown' });
    assert.deepEqual(readSessionMetrics('{"duration":-1,"confidence":1.1,"intent":"  "}'), fallback);
    assert.deepEqual(readSessionMetrics('{"duration":1e999,"confidence":-0.1,"intent":"returns"}'),
        { duration: 0, confidence: 0, intent: 'returns' });
});

test('prototype-like intent values remain literal text', () => {
    assert.equal(readSessionMetrics('{"intent":"__proto__"}').intent, '__proto__');
    assert.equal(readSessionMetrics('{"intent":"constructor"}').intent, 'constructor');
});
