import test from 'node:test';
import assert from 'node:assert/strict';
import { makeFormats, dayLabel } from './formats.js';
import { pickSoonest, firstSlotByDay, slotsOn, isLastPage } from './slots.js';

const f = makeFormats('UTC');
const slots = ['2026-12-07T15:00:00Z', '2026-12-07T16:00:00Z', '2026-12-08T15:00:00Z', '2026-12-09T15:00:00Z', '2026-12-09T16:00:00Z'];

test('pickSoonest takes one slot per day first, then tops up', () => {
  assert.deepEqual(pickSoonest(slots, f, 3), [slots[0], slots[2], slots[3]]);
  assert.deepEqual(pickSoonest(slots, f, 4), [slots[0], slots[1], slots[2], slots[3]]);
  assert.deepEqual(pickSoonest(slots.slice(0, 2), f, 4), slots.slice(0, 2));
});

test('slots group by local day', () => {
  assert.deepEqual([...firstSlotByDay(slots, f).keys()], ['2026-12-07', '2026-12-08', '2026-12-09']);
  assert.equal(slotsOn(slots, '2026-12-09', f).length, 2);
});

test('dayLabel names today, tomorrow, a weekday, then a date', () => {
  const now = Date.parse('2026-12-07T09:00:00Z');
  assert.equal(dayLabel(new Date(slots[0]), f, now), 'Today');
  assert.equal(dayLabel(new Date(slots[2]), f, now), 'Tomorrow');
  assert.equal(dayLabel(new Date('2026-12-10T15:00:00Z'), f, now), 'Thursday');
  assert.equal(dayLabel(new Date('2026-12-20T15:00:00Z'), f, now), 'Sun, Dec 20');
});

test('isLastPage', () => {
  const now = Date.parse('2026-12-07T09:00:00Z');
  assert.equal(isLastPage('', '', now), true);
  assert.equal(isLastPage('2026-12-30T00:00:00Z', '', now), false);
  assert.equal(isLastPage('2026-12-09T00:00:00Z', '', now), true);
});
