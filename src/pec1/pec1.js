/**
 * ex1
 *
 * Devuelve true si la temperatura value está entre 0 y el valor de max.
 *
 * @param {*} value
 * @param {*} max
 * @returns True si 0 <= value <= max
 */
function ex1(value, max) {
  return value >= 0 && value <= max;
}

/**
 * ex2
 *
 * Ley de Ohm. Devuelve el valor del voltaje.
 *
 * V = I * R
 *
 * @param {*} I
 * @param {*} R
 * @returns V
 */
function ex2(I, R) {
  return I * R;
}

export { ex1, ex2 };
