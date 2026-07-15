# Reglas de frontend — Angular 21

Alcance: `FE/**`.

## Lectura y estructura

- El proyecto ya tiene una arquitectura base creada. Respetarla.
- Antes de modificar código, inspeccionar la estructura y reutilizar lo existente.
- No renombrar ni mover carpetas, componentes, servicios o archivos salvo que sea imprescindible para cumplir la consigna.
- Usar las carpetas ya creadas, por ejemplo: `components`, `pages`, `services`, `models`, `guards`, `interceptors`, `shared` y `core`.
- No crear estructuras paralelas, archivos duplicados ni nuevas capas innecesarias.
- No agregar dependencias, librerías o frameworks salvo que el enunciado lo exija.
- Realizar únicamente los cambios necesarios para cumplir la consigna.
- Mantener las convenciones de nombres, idioma y organización existentes.

## Angular 21

- Usar Angular 21 y sus APIs modernas.
- Mantener componentes standalone.
- No crear `NgModule` salvo que la estructura existente lo requiera.
- Importar en cada componente únicamente lo que utiliza.
- Usar `ChangeDetectionStrategy.OnPush` en componentes nuevos.
- Evitar APIs obsoletas cuando exista una alternativa moderna.

## Templates modernos

- Usar el control de flujo nativo `@if`, `@for` y `@switch`.
- No usar `*ngIf`, `*ngFor` o `*ngSwitch` en código nuevo.
- En `@for`, usar una expresión `track` estable y única.
- No usar `$index` como identidad si los elementos tienen un identificador único.
- Usar `@empty` cuando sea necesario representar listas sin resultados.
- Evitar lógica compleja dentro del HTML.
- Delegar cálculos y transformaciones al componente, signals, métodos simples o pipes.

```html
@if (loading()) {
  <p>Cargando...</p>
} @else if (items().length > 0) {
  @for (item of items(); track item.id) {
    <app-item [item]="item" />
  } @empty {
    <p>No hay resultados.</p>
  }
} @else {
  <p>No hay elementos.</p>
}

@switch (status()) {
  @case ('success') {
    <p>Operación completada.</p>
  }
  @case ('error') {
    <p>Ocurrió un error.</p>
  }
  @default {
    <p>Esperando una acción.</p>
  }
}
```

## Tailwind CSS

- Usar Tailwind CSS para estilos y diseño visual.
- Respetar la versión y configuración de Tailwind ya instalada en el proyecto.
- No instalar ni actualizar Tailwind salvo que el enunciado lo exija.
- Preferir clases utilitarias de Tailwind antes que crear CSS personalizado.
- No duplicar en CSS estilos que puedan expresarse claramente con Tailwind.
- Mantener el diseño responsive usando variantes como `sm:`, `md:`, `lg:` y `xl:`.
- Diseñar primero para pantallas pequeñas y ampliar progresivamente.
- Usar variantes como `hover:`, `focus:`, `focus-visible:`, `disabled:` y `dark:` cuando correspondan.
- Mantener estados de foco visibles y contraste suficiente.
- Reutilizar la paleta, espaciados, tipografías, sombras y componentes visuales existentes.
- No introducir colores arbitrarios si el proyecto ya tiene una identidad visual definida.
- Evitar valores arbitrarios como `w-[347px]` cuando exista una utilidad estándar adecuada.
- Usar valores arbitrarios únicamente cuando el diseño realmente lo necesite.
- No construir nombres de clases dinámicamente de forma que Tailwind no pueda detectarlos.
- Para clases condicionales, usar bindings completos y explícitos.
- Usar `ngClass` solo cuando simplifique clases condicionales complejas; para casos simples, preferir bindings de clase.
- Extraer un componente Angular reutilizable cuando un bloque visual se repita con comportamiento propio.
- No abusar de `@apply`; reservarlo para patrones visuales realmente repetidos y compatibles con la configuración existente.
- Mantener CSS o SCSS local únicamente para animaciones, selectores complejos o casos que Tailwind no resuelva de forma clara.
- No agregar estilos globales para resolver un problema exclusivamente local.

```html
<button
  type="button"
  class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white
         transition-colors hover:bg-blue-700 focus-visible:outline-none
         focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
         disabled:cursor-not-allowed disabled:opacity-50"
  [disabled]="loading()"
>
  Guardar
</button>
```

## Inyección de dependencias

- Usar `inject()` en código nuevo.
- Evitar inyección mediante constructor en clases nuevas.
- Marcar dependencias como `private readonly` cuando corresponda.
- No crear manualmente instancias de servicios con `new`.

```ts
private readonly service = inject(ItemService);
private readonly router = inject(Router);
private readonly destroyRef = inject(DestroyRef);
```

## Signals

- Usar `signal()` para estado local sincrónico.
- Usar `computed()` para valores derivados.
- No guardar manualmente un dato que pueda calcularse.
- Usar `effect()` únicamente para efectos secundarios reales.
- No modificar signals dentro de un `computed()`.
- Usar `set()` o `update()` sin mutar directamente arrays u objetos.
- Mantener RxJS para HTTP, flujos asíncronos y eventos complejos.
- Usar `toSignal()` o `toObservable()` cuando simplifique de manera real la integración.

```ts
readonly items = signal<Item[]>([]);
readonly loading = signal(false);
readonly selectedItem = signal<Item | null>(null);
readonly hasItems = computed(() => this.items().length > 0);
```

## Inputs y outputs

- Preferir `input()`, `input.required()` y `output()` en componentes nuevos cuando sean compatibles con el estilo existente.
- Mantener consistencia con los componentes existentes.
- No duplicar un input en una propiedad local sin necesidad.
- Tipar correctamente inputs, outputs y eventos.
- No usar `EventEmitter<any>` ni tipos `any`.

```ts
readonly item = input.required<Item>();
readonly disabled = input(false);
readonly selected = output<Item>();
```

## Formularios reactivos

- Usar Reactive Forms tipados.
- No usar formularios template-driven en código nuevo.
- Preferir `FormBuilder.nonNullable`.
- Importar `ReactiveFormsModule` en el componente que lo necesite.
- Definir las validaciones en el formulario.
- Mostrar errores cuando el campo esté tocado, modificado o se haya intentado enviar.
- Antes de rechazar un envío inválido, ejecutar `markAllAsTouched()`.
- Usar `getRawValue()` cuando se necesite obtener el valor completo.
- Deshabilitar el botón mientras se procesa el envío.
- No usar formularios, controles o valores sin tipo.

```ts
private readonly formBuilder = inject(FormBuilder);

readonly form = this.formBuilder.nonNullable.group({
  name: ['', [Validators.required, Validators.maxLength(80)]],
  quantity: [1, [Validators.required, Validators.min(1)]],
});
```

## RxJS y destrucción

- Usar `takeUntilDestroyed()` en suscripciones que puedan permanecer activas durante la vida del componente.
- Importarlo desde `@angular/core/rxjs-interop`.
- Inyectar `DestroyRef` cuando la suscripción no se cree directamente en un contexto de inyección.
- No crear manualmente `destroy$` si `takeUntilDestroyed()` resuelve el caso.
- No hacer `subscribe()` dentro de otro `subscribe()`.
- Componer flujos con operadores como `switchMap`, `map`, `filter`, `tap`, `finalize` y `catchError`.
- No usar `subscribe()` si el observable puede consumirse claramente mediante `async`, `toSignal()` o composición RxJS.
- Evitar efectos secundarios ocultos en operadores destinados a transformar datos.

```ts
private readonly destroyRef = inject(DestroyRef);

ngOnInit(): void {
  this.service.getItems()
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: items => this.items.set(items),
      error: () => this.error.set('No se pudieron cargar los datos.'),
    });
}
```

## Servicios y HTTP

- Los componentes se encargan de presentación e interacción.
- Los servicios se encargan de comunicación HTTP y lógica reutilizable.
- No realizar peticiones HTTP directamente desde componentes.
- Usar `HttpClient` y tipar requests, responses, parámetros y errores.
- No usar `Observable<any>`.
- Centralizar la URL base según la configuración existente.
- No repetir endpoints ni lógica HTTP.
- Usar interceptores funcionales si se necesita crear uno nuevo.
- No agregar autenticación, interceptores o manejo global de errores si la consigna no lo solicita.

## Routing

- Mantener las rutas en el archivo de rutas existente.
- Usar `routerLink` para navegación desde templates.
- Usar `Router` para navegación programática.
- Mantener la ruta comodín al final.
- Preferir guards funcionales en código nuevo.
- Usar carga diferida cuando corresponda.
- No usar `window.location` para navegar dentro de la SPA.

```ts
{
  path: 'items',
  loadComponent: () =>
    import('./pages/items/items.component')
      .then(component => component.ItemsComponent),
}
```

## Modelos y tipado

- Crear o reutilizar interfaces para DTOs y modelos.
- Evitar `any`; usar `unknown` cuando el valor todavía deba validarse.
- No duplicar interfaces equivalentes.
- Separar modelos de API de modelos visuales solo cuando exista una diferencia real.
- Usar enums o uniones literales para estados conocidos.
- Mantener los nombres enviados por el backend salvo que exista un mapper.

## Componentes

- Mantener componentes pequeños y con una responsabilidad clara.
- Reutilizar componentes existentes antes de crear uno nuevo.
- No colocar lógica de negocio compleja en componentes.
- No manipular directamente el DOM.
- Usar bindings, directivas o `Renderer2` cuando sea necesario.
- Mantener los estilos encapsulados.
- Separar componentes de página de componentes reutilizables según la estructura existente.

## Estados de pantalla

Toda operación asíncrona visible debe contemplar cuando corresponda:

- Estado de carga.
- Estado exitoso.
- Estado vacío.
- Estado de error.
- Bloqueo de acciones duplicadas.

No ocultar errores silenciosamente ni dejar botones habilitados durante envíos duplicados.

## Accesibilidad

- Usar elementos HTML semánticos.
- Asociar cada `label` con su control.
- Agregar texto alternativo a imágenes informativas.
- No usar un `div` como botón.
- Permitir navegación por teclado.
- Mantener foco visible y contraste legible.
- Usar atributos ARIA únicamente cuando HTML semántico no sea suficiente.

## Calidad

- Usar nombres descriptivos.
- Evitar métodos extensos y responsabilidades mezcladas.
- Eliminar imports, variables y código sin uso.
- No dejar `console.log`, código comentado o datos simulados innecesarios.
- No usar valores mágicos repetidos.
- Evitar ternarios anidados.
- Mantener el idioma y estilo existentes en la aplicación.
- No cambiar contratos del backend.
- No implementar funcionalidades no solicitadas.
- No refactorizar áreas ajenas a la consigna.

## Verificación

Antes de finalizar:

1. Comprobar que el proyecto compile.
2. Revisar errores de TypeScript y templates.
3. Ejecutar los tests existentes si están disponibles.
4. Comprobar que no existan imports ni variables sin uso.
5. Verificar formularios, validaciones, loading, errores y estados vacíos.
6. Verificar el diseño en tamaños de pantalla pequeños y grandes.
7. Confirmar que Tailwind se haya usado de acuerdo con la configuración existente.
8. Confirmar que no se haya roto ni reemplazado la estructura existente.
9. Informar qué archivos fueron modificados y qué se verificó.

## Integración con las instrucciones del repositorio

Agregar en `FE/AGENTS.md` o en el archivo de instrucciones equivalente:

```md
Para cambios funcionales de frontend, leer antes de editar:

- `FE/.ai/rules/frontend-angular.md`
```
