import test from 'node:test';
import assert from 'node:assert/strict';
import { panelOptions, planPanels } from '../src/panel-plan.mjs';

test('標準のコマ数を先頭に、人数に応じた候補を返す', () => {
  assert.deepEqual(panelOptions(2), [4, 6]);
  assert.deepEqual(panelOptions(3), [6, 3]);
  assert.deepEqual(panelOptions(4), [4]);
});

const seats = ['C', 'A', 'D', 'B'];
for (const [players, panels, count] of [
  [2, 4, 2], [2, 6, 3], [3, 6, 2], [3, 3, 1], [4, 4, 1]
]) {
  test(`${players}人・${panels}コマでは各自${count}コマを席順に担当する`, () => {
    const ids = Object.freeze(seats.slice(0, players));
    const plan = planPanels(ids, panels);
    assert.equal(plan.playerCount, players);
    assert.equal(plan.panelCount, panels);
    assert.equal(plan.roundCount, count);
    assert.equal(plan.rounds.length, count);
    for (const round of plan.rounds) {
      assert.deepEqual(round.map(p => p.seatId), ids);
    }
    const numbers = plan.rounds.flat().map(p => p.panelNumber);
    assert.deepEqual(numbers, Array.from({ length: panels }, (_, i) => i + 1));
  });
}

test('人数・コマ数が不正または未決定のままでは割り当てない', () => {
  for (const n of [0, 1, 5, 2.5, '3', undefined]) {
    assert.throws(() => panelOptions(n), RangeError);
  }
  assert.throws(() => planPanels(['A'], 4), RangeError);
  assert.throws(() => planPanels([...seats, 'E'], 4), RangeError);
  for (const [n, panels] of [[2, 2], [2, 3], [3, 4], [4, 6], [4, 8], [2, '4']]) {
    assert.throws(() => planPanels(seats.slice(0, n), panels), RangeError);
  }
  for (const n of [2, 3, 4]) {
    assert.throws(() => planPanels(seats.slice(0, n)), RangeError);
  }
});

test('空席、無効な座席ID、同一座席の重複を拒否する', () => {
  for (const ids of [null, 'AB', ['A', ''], ['A', '  '], ['A', 1], Array(2)]) {
    assert.throws(() => planPanels(ids, 4), TypeError);
  }
  assert.throws(() => planPanels(['A', 'A'], 4), RangeError);
});

test('席順の変更や返却値への変更が別のラウンドや次の作品に波及しない', () => {
  panelOptions(2).reverse();
  assert.deepEqual(panelOptions(2), [4, 6]);
  const ids = ['A', 'B'];
  const first = planPanels(ids, 4);
  const second = planPanels(ids, 4);
  ids.reverse();
  first.rounds[0][0].seatId = 'C';
  assert.deepEqual(first.rounds[1][0], { panelNumber: 3, seatId: 'A' });
  assert.deepEqual(second.rounds[0][0], { panelNumber: 1, seatId: 'A' });
});
