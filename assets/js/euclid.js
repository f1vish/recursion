function getDivider(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Аргументи не є числами');
  }

  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new RangeError('Аргументи мають бути цілими числами');
  }

  if (a < 0 || b < 0) {
    throw new RangeError('Числа не повинні бути негативними');
  }

  if (b === 0) {
    return a;
  }

  return getDivider(b, a % b);
}


try {
  console.log(getDivider(45, 15));
  console.log(getDivider(24, 15));
  console.log(getDivider(24, 23));
} catch (err) {
  console.error(`${err.name}: ${err.message}`);
}