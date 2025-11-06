function suma(a, b) {
  return a + b;
}
function resta(a, b) {
  return a - b;
}

function divide(a, b) {
  if (b === 0) throw new Error("División por cero");
  return a / b;
}
function multiplica(a, b) {
  return a * b;
}
module.exports = { suma, resta, divide, multiplica };

