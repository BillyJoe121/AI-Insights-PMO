# Reglas de Desarrollo

Este documento define reglas obligatorias para mantener el proyecto sostenible, testeable y alineado con buenas practicas durante la implementacion de las historias de usuario.

## 1. Limite de tamano por archivo

Cualquier archivo de codigo que supere las 450 lineas y sobre el cual se vaya a trabajar debera ser subdividido antes de realizar cambios funcionales relevantes.

La subdivision debe hacerse sin omitir, degradar ni eliminar funcionalidades existentes.

Objetivos de esta regla:

- Reducir complejidad por archivo.
- Facilitar lectura, mantenimiento y revision.
- Separar responsabilidades entre componentes, hooks, utilidades, tipos, datos y reglas de dominio.
- Evitar que nuevas funcionalidades sigan creciendo dentro de archivos monoliticos.

Criterios de aplicacion:

- Si el archivo ya supera 450 lineas antes de intervenirlo, primero se debe planear su division.
- La division debe conservar el comportamiento actual.
- Despues de subdividir, cada archivo resultante debe quedar por debajo de 450 lineas siempre que sea razonablemente posible.
- No se debe usar la subdivision como excusa para hacer refactors amplios no relacionados con la HU en curso.
- Si por alguna razon tecnica un archivo no puede quedar por debajo del limite, se debe registrar la justificacion como deuda tecnica en `Ruta de Desarrollo.md`.

## 2. Pruebas unitarias por HU finalizada

Al finalizar la implementacion de una historia de usuario, se deberan crear o actualizar pruebas unitarias que validen el comportamiento desarrollado.

La cobertura minima esperada para la HU trabajada sera del 85%.

Objetivos de esta regla:

- Validar que la HU cumple sus criterios de aceptacion.
- Reducir regresiones en flujos criticos.
- Asegurar que reglas de negocio, validaciones y transformaciones de datos sean comprobables.
- Permitir evolucionar el producto con confianza.

Criterios de aplicacion:

- Cada HU finalizada debe tener pruebas unitarias asociadas.
- Las pruebas deben cubrir casos exitosos, errores esperados y bordes relevantes.
- Las reglas de negocio deben probarse preferiblemente fuera de la UI, en funciones puras o servicios reutilizables.
- Si la HU afecta componentes visuales, se deben probar estados relevantes como loading, error, empty, success y datos invalidos cuando aplique.
- Si no es posible alcanzar el 85% por una limitacion tecnica temporal, se debe registrar la excepcion y la deuda tecnica correspondiente en `Ruta de Desarrollo.md`.

## 3. Priorizacion de componentes reutilizables

Se debe priorizar la creacion de componentes reutilizables para evitar repeticion constante de codigo.

Objetivos de esta regla:

- Mantener consistencia visual y funcional.
- Disminuir duplicacion.
- Facilitar cambios futuros en un solo lugar.
- Acelerar la implementacion de nuevas pantallas y flujos.

Criterios de aplicacion:

- Antes de crear una nueva pieza de UI, se debe revisar si ya existe un componente reutilizable aplicable.
- Si se detectan patrones repetidos, se debe extraer un componente comun.
- Los componentes reutilizables deben recibir datos por props y evitar depender innecesariamente de mocks globales.
- La logica de negocio no debe quedar acoplada a componentes visuales cuando pueda vivir en utilidades, hooks o servicios.
- Se deben favorecer componentes pequenos, claros y con una responsabilidad principal.

## 4. Registro de excepciones y deuda tecnica

Cuando una regla no pueda cumplirse completamente durante una HU, se debera registrar al final de `Ruta de Desarrollo.md`:

- HU afectada.
- Regla no cumplida.
- Motivo de la excepcion.
- Riesgo que genera.
- Plan recomendado para resolverla.

Estas excepciones no deben eliminarse de la ruta hasta que la deuda haya sido resuelta o reemplazada por una decision tecnica aprobada.

## 5. Registro de assets, aclaraciones e insumos

Al final de cada modificacion funcional o tecnica se debera revisar `Assets a Solicitar.md`.

Criterios de aplicacion:

- Si durante la HU queda pendiente algun dato, plantilla, criterio de aceptacion, prompt, guia, definicion funcional o decision de negocio, se debe agregar una entrada.
- Si la modificacion resuelve una solicitud ya registrada, se debe actualizar solo esa entrada.
- No se deben reescribir secciones no relacionadas.
- Si no hay nuevos assets o aclaraciones pendientes, se debe dejar constancia breve en el cierre de la tarea o en la ruta correspondiente.

## 6. Registro de esquema de base de datos

Al final de cada modificacion que agregue o cambie entidades, atributos, relaciones, estados, validaciones persistibles o necesidades de consulta, se debera actualizar `Definición del Esquema.md`.

Criterios de aplicacion:

- Registrar tablas nuevas, atributos, tipos sugeridos, relaciones, indices y consideraciones de Supabase.
- Modificar solamente aquello que cambio o surgio durante la HU trabajada.
- No duplicar definiciones existentes si solo se requiere ajustar un campo o una consideracion.
- Si una HU no impacta datos persistibles, se debe indicar que no hubo cambios de esquema en el cierre de la tarea.

## 7. Registro de Edge Functions

Al final de cada modificacion que implique backend, procesamiento seguro, IA, archivos, validaciones, calculos, historicos o integracion con Supabase, se debera actualizar `Guia Edge functions.md`.

Criterios de aplicacion:

- Registrar la Edge Function necesaria, su objetivo, HU cubiertas, input, output, validaciones, errores esperados y tablas afectadas.
- Actualizar solo la informacion relacionada con la modificacion realizada.
- Mantener los contratos alineados con el codigo frontend y la capa de dominio vigente.
- Si una HU no requiere Edge Function nueva ni cambios a las existentes, se debe indicar en el cierre de la tarea.
