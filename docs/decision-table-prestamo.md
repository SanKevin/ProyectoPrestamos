# Tabla de decisiones — puedeAprobarPrestamo

Factores:  
- Ocupación = {estudiante, empleado, retirado, inválida, ausente}  
- Tiene deudas = {true, false}  

| Ocupación   | Tiene deudas | Resultado esperado |
|-------------|--------------|--------------------|
| Estudiante  | true         | ❌ `false` |
| Estudiante  | false        | ❌ `false` |
| Empleado    | true         | ✅ `true` |
| Empleado    | false        | ✅ `true` |
| Retirado    | true         | ❌ `false` |
| Retirado    | false        | ✅ `true` |
| Inválida    | true         | ❌ Error: "Ocupación inválida" |
| Inválida    | false        | ❌ Error: "Ocupación inválida" |
| Ocupación undefined | cualquier | ❌ Error: "Ocupación inválida" |
| Persona sin campo `ocupacion` | cualquier | ❌ Error: "Estado de persona no válido" |
