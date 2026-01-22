function getIncrements(table) {
  if (
    !Array.isArray(table) ||
    table.length !== 3 ||
    !table.every((row) => Array.isArray(row) && row.length === 3)
  ) {
    return [-1];
  }

  const A = table[0][0];
  const B = table[0][2];
  const C = table[2][0];
  const D = table[2][2];

  if (
    table[0][1] !== A + B ||
    table[1][0] !== A + C ||
    table[1][2] !== B + D ||
    table[2][1] !== C + D ||
    table[1][1] !== A + B + C + D
  ) {
    return [-1];
  }

  if ([A, B, C, D].some((x) => x < 0)) {
    return [-1];
  }

  return [A, B, C, D];
}

console.log(
  getIncrements([
    [1, 2, 1],
    [2, 4, 2],
    [1, 2, 1],
  ])
);

console.log(
  getIncrements([
    [3, 7, 4],
    [5, 16, 11],
    [2, 9, 7],
  ])
);
