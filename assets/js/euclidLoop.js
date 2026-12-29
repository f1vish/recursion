function getDividerLoop(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Аргументи не є числами');
  }

  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new RangeError('Аргументи мають бути цілими числами');
  }

  if (a < 0 || b < 0) {
    throw new RangeError('Числа не повинні бути негативними');
  }

  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }

  return a;
}

try {
  console.log(getDividerLoop(45, 15));
  console.log(getDividerLoop(24, 15));
  console.log(getDividerLoop(24, 23));
} catch (err) {
  console.error(`${err.name}: ${err.message}`);
}