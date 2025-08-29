export function esMayorDeEdad(edad: number): boolean {
  if (typeof edad !== 'number' || isNaN(edad)) {
    throw new Error('Edad inválida');
  }
  if (edad < 0) {
    throw new Error('Edad negativa no permitida');
  }
  return edad >= 18;
}
