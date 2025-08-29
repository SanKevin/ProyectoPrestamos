import { puedeAprobarPrestamo } from '../src/domain/prestamo';
import { Persona } from '../src/domain/types';

describe('puedeAprobarPrestamo', () => {
  test('estudiante → no aprueba', () => {
    const p: Persona = { edad: 20, ocupacion: 'estudiante', tieneDeudas: false };
    expect(puedeAprobarPrestamo(p)).toBe(false);
  });

  test('empleado sin deudas → aprueba', () => {
    const p: Persona = { edad: 25, ocupacion: 'empleado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(p)).toBe(true);
  });

  test('empleado con deudas → aprueba', () => {
    const p: Persona = { edad: 25, ocupacion: 'empleado', tieneDeudas: true };
    expect(puedeAprobarPrestamo(p)).toBe(true);
  });

  test('retirado sin deudas → aprueba', () => {
    const p: Persona = { edad: 65, ocupacion: 'retirado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(p)).toBe(true);
  });

  test('retirado con deudas → no aprueba', () => {
    const p: Persona = { edad: 65, ocupacion: 'retirado', tieneDeudas: true };
    expect(puedeAprobarPrestamo(p)).toBe(false);
  });

  test('ocupación inválida → error', () => {
    const p = { edad: 40, ocupacion: 'desconocido', tieneDeudas: false } as any;
    expect(() => puedeAprobarPrestamo(p)).toThrow('Ocupación inválida');
  });

  test('ocupación undefined → error', () => {
    const p = { edad: 40, ocupacion: undefined, tieneDeudas: false } as any;
    expect(() => puedeAprobarPrestamo(p)).toThrow('Ocupación inválida');
  });

  test('persona sin campo ocupacion → error', () => {
    const p = { edad: 50 } as any;
    expect(() => puedeAprobarPrestamo(p)).toThrow('Ocupación inválida');
  });
});
