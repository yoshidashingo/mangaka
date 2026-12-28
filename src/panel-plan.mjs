// GAME-01: 標準のコマ数を先頭に返す。選択方法は呼び出し側に委ねる。
export function panelOptions(playerCount) {
  if (playerCount === 2) return [4, 6];
  if (playerCount === 3) return [6, 3];
  if (playerCount === 4) return [4];
  throw new RangeError('参加人数は2〜4人です。');
}

// GAME-06: 開始時に確定した参加者の席順を全ラウンドで維持する。
export function planPanels(seatIds, panelCount) {
  if (!Array.isArray(seatIds)) throw new TypeError('座席IDの配列が必要です。');
  const playerCount = seatIds.length;
  if (!panelOptions(playerCount).includes(panelCount)) {
    throw new RangeError('参加人数に対応するコマ数を指定してください。');
  }
  for (const id of seatIds) {
    if (typeof id !== 'string' || !id.trim()) {
      throw new TypeError('座席IDは空でない文字列が必要です。');
    }
  }
  if (new Set(seatIds).size !== playerCount) {
    throw new RangeError('座席IDが重複しています。');
  }

  const roundCount = panelCount / playerCount;
  const rounds = Array.from({ length: roundCount }, (_, round) =>
    seatIds.map((seatId, seat) => ({
      panelNumber: round * playerCount + seat + 1,
      seatId
    }))
  );
  return { playerCount, panelCount, roundCount, rounds };
}
