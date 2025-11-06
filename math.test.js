const { suma, resta, divide, multiplicanpm } = require('./math');

test('suma de 2 + 3 debe ser 5', () => {
  expect(suma(2, 3)).toBe(5);
});

test('resta de 5 - 2 debe ser 3', () => {
  expect(resta(5, 2)).toBe(3);
});

test('división de 10 / 2 debe ser 5', () => {
  expect(divide(10, 2)).toBe(5);
});
test('multiplica 2 * 3 debe ser 6', () => {
  expect(multiplica(2, 3)).toBe(6);
});
