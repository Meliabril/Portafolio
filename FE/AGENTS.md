# Instrucciones para agentes de frontend

Alcance: `FE/**`.

## Lectura

- El proyecto ya tiene una arquitectura base creada. Respetar la estructura y las reglas del repositorio.
- No renombrar paquetes, carpetas, componentes ni archivos existentes.
- No mover código existente salvo que sea estrictamente necesario para cumplir la consigna.
- Antes de realizar cambios funcionales de frontend, leer:
  - `FE/.ai/rules/frontend-angular.md`
- Para preguntas simples, diagnósticos o navegación sin modificar código, leer únicamente este archivo y los archivos directamente relacionados con la consulta.
- Revisar la implementación existente antes de crear nuevos componentes, servicios, modelos, guards, interceptores o utilidades.

## Estructura existente

- Usar las carpetas ya creadas, como `components`, `pages`, `services`, `models`, `guards`, `interceptors`, `shared` y `core`.
- No crear una arquitectura paralela.
- Reutilizar componentes, servicios, modelos y estilos existentes antes de agregar otros.
- Mantener las convenciones de nombres, idioma, organización e imports del proyecto.
- Separar componentes de página de componentes reutilizables según la estructura existente.
- Mantener la lógica de presentación en componentes y la comunicación HTTP o lógica reutilizable en servicios.

## Reglas críticas

- Usar Angular 21.
- Mantener componentes standalone.
- Usar Tailwind CSS para la interfaz y respetar su configuración existente.
- No agregar dependencias ni actualizar versiones salvo que el enunciado lo exija.
- Usar control de flujo nativo: `@if`, `@for`, `@empty` y `@switch`.
- En `@for`, usar un `track` estable y único siempre que sea posible.
- Usar Reactive Forms tipados; no crear formularios template-driven.
- Preferir `FormBuilder.nonNullable`.
- Usar `inject()` para inyección de dependencias en código nuevo.
- Usar `signal()` para estado local y `computed()` para valores derivados.
- Preferir `input()`, `input.required()` y `output()` en componentes nuevos cuando sean compatibles con el proyecto.
- Usar `takeUntilDestroyed()` desde `@angular/core/rxjs-interop` para suscripciones de larga duración.
- No realizar `subscribe()` dentro de otro `subscribe()`.
- Usar `ChangeDetectionStrategy.OnPush` en componentes nuevos.
- Tipar modelos, formularios, eventos, requests, responses y observables.
- No usar `any` salvo que sea inevitable y esté justificado.
- No realizar peticiones HTTP directamente desde componentes.
- No manipular directamente el DOM.
- No usar `window.location` para navegación interna de la SPA.

## Tailwind CSS

- Preferir clases utilitarias antes que CSS o SCSS personalizado.
- Mantener el diseño responsive usando variantes como `sm:`, `md:`, `lg:` y `xl:`.
- Reutilizar la paleta, tipografías, espaciados y componentes visuales existentes.
- No introducir colores arbitrarios si el proyecto ya tiene una identidad visual.
- No duplicar estilos que Tailwind pueda resolver claramente.
- No construir clases dinámicas incompletas que Tailwind no pueda detectar.
- Mantener estados `hover`, `focus-visible`, `disabled` y `dark` cuando correspondan.
- Usar CSS local solo para animaciones, selectores complejos o casos que Tailwind no resuelva de forma clara.
- No agregar estilos globales para resolver un problema exclusivamente local.

## Calidad y alcance

- Implementar únicamente lo solicitado por el enunciado.
- No modificar contratos del backend.
- No agregar autenticación, interceptores, guards o manejo global de errores si no son necesarios.
- Evitar sobreingeniería y abstracciones que no aporten al caso actual.
- Mantener métodos pequeños y responsabilidades claras.
- Evitar ternarios anidados, valores mágicos y lógica compleja en templates.
- Eliminar imports, variables y código sin uso.
- No dejar `console.log`, código comentado, datos simulados ni marcadores pendientes innecesarios.
- No corregir ni refactorizar áreas ajenas a la consigna.
- Preservar los cambios existentes del usuario y de otros integrantes.

## Estados y accesibilidad

- Contemplar estados de carga, éxito, vacío y error cuando correspondan.
- Evitar envíos o acciones duplicadas mientras una operación esté en progreso.
- Usar HTML semántico, labels asociados, texto alternativo y navegación por teclado.
- Mantener foco visible y contraste legible.
- No usar un `div` como botón.

## Verificación

Antes de finalizar una modificación:

1. Comprobar que el frontend compile.
2. Revisar errores de TypeScript y templates.
3. Ejecutar los tests existentes relacionados con el cambio, si están disponibles.
4. Verificar formularios, validaciones, estados asíncronos y manejo de errores.
5. Comprobar el diseño en pantallas pequeñas y grandes.
6. Confirmar que se utilizó Tailwind de acuerdo con la configuración existente.
7. Confirmar que no se alteró innecesariamente la estructura del proyecto.
8. Informar los archivos modificados, las decisiones relevantes y las verificaciones realizadas.
