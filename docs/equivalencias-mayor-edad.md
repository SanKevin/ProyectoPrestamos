# Clases de equivalencia — esMayorDeEdad

| Clase de equivalencia       | Entrada (`edad`) | Resultado esperado |
|-----------------------------|------------------|--------------------|
| Edad negativa               | `-5`             | ❌ Error: "Edad negativa no permitida" |
| Edad no numérica / NaN      | `NaN`            | ❌ Error: "Edad inválida" |
| Edad null                   | `null`           | ❌ Error: "Edad inválida" |
| Edad undefined              | `undefined`      | ❌ Error: "Edad inválida" |
| Edad string                 | `"18"`           | ❌ Error: "Edad inválida" |
| Menor de edad (0–17)        | `0`, `10`, `17`  | ➡️ `false` |
| Mayor o igual a 18          | `18`, `25`, `30` | ➡️ `true` |
