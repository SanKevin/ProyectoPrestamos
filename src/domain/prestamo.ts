import { Persona } from './types';

export function puedeAprobarPrestamo(persona: Persona): boolean {
  // Validaciones
  if (typeof persona.edad !== 'number' || persona.edad < 0 || isNaN(persona.edad)) {
    throw new Error('Edad inválida');
  }
  
  if (!persona.ocupacion || !['estudiante', 'empleado', 'retirado'].includes(persona.ocupacion)) {
    throw new Error('Ocupación inválida');
  }

  if (typeof persona.tieneDeudas !== 'boolean') {
    throw new Error('Debe indicar si tiene deudas');
  }

  switch (persona.ocupacion) {
    case 'estudiante':
      return false;
    case 'empleado':
      return true;
    case 'retirado':
      return !persona.tieneDeudas;
  }

  return false; // TypeScript requiere return
}
