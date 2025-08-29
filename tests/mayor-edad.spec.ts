import { esMayorDeEdad } from '../src/domain/mayor-edad';

describe('esMayorDeEdad', () => {
  test('edad >= 18 → true', () => {
    expect(esMayorDeEdad(18)).toBe(true);
    expect(esMayorDeEdad(30)).toBe(true);
  });

  test('edad < 18 → false', () => {
    expect(esMayorDeEdad(0)).toBe(false);
    expect(esMayorDeEdad(17)).toBe(false);
  });

  test('edad negativa → error', () => {
    expect(() => esMayorDeEdad(-5)).toThrow('Edad negativa no permitida');
  });

  test('NaN → error', () => {
    expect(() => esMayorDeEdad(NaN)).toThrow('Edad inválida');
  });

  test('edad null → error', () => {
    expect(() => esMayorDeEdad(null as any)).toThrow('Edad inválida');
  });

  test('edad undefined → error', () => {
    expect(() => esMayorDeEdad(undefined as any)).toThrow('Edad inválida');
  });

  test('edad string → error', () => {
    expect(() => esMayorDeEdad("18" as any)).toThrow('Edad inválida');
  });
});
