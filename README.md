# Proyecto Préstamos (Node.js + TypeScript + Jest)

##  Descripción
Este proyecto implementa dos funciones principales en **Node.js con TypeScript** y las prueba con **Jest**:

1. **`esMayorDeEdad(edad: number): boolean`**  
   Determina si una persona es mayor de edad.  
   - `true` si edad >= 18.  
   - `false` si 0 <= edad < 18.  
   - Lanza error si la entrada es inválida (edad negativa, NaN, null, undefined o no numérico).

2. **`puedeAprobarPrestamo(persona: Persona): boolean`**  
   Evalúa si se aprueba un préstamo según reglas de negocio:  
   - Estudiante → **NO** se aprueba.  
   - Empleado → **SÍ** se aprueba (aunque tenga deudas).  
   - Retirado → **SÍ** si no tiene deudas, **NO** si tiene deudas.  
   - Ocupación inválida o ausente → lanza error.

---

# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>

# Entrar a la carpeta del proyecto
cd ProyectoPrestamos

# Instalar dependencias
npm install
