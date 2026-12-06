# List – Gestor de tareas

List es una aplicación móvil desarrollada con Ionic y Angular que permite organizar tareas y categorías de manera sencilla, con una interfaz moderna e intuitiva.

## Funcionalidades

- Creación, finalización y eliminación de tareas.
- Creación, edición y eliminación de categorías.
- Asignación de categorías a las tareas.
- Búsqueda y filtrado de tareas.
- Resumen de progreso de tareas completadas.
- Paginación de resultados.
- Persistencia local mediante LocalStorage.
- Control de funcionalidades mediante Firebase Remote Config.

## Tecnologías utilizadas

| Tecnología | Versión |
|---|---|
| Angular | 22.3.0 |
| Ionic | 9 |
| TypeScript | 6 |
| Node.js | 22 |
| Firebase | 13.4.0 |
| Ionicons | 8 |
| RxJS | 7.8 |
| Vitest | 5.1 |
| Playwright | 1.64 |
| ESLint | 10 |
| Prettier | 3.9 |

## Instalación y ejecución

### Requisitos previos

- Node.js 22 compatible con las dependencias del proyecto.
- npm.
- Git.

### Instalar dependencias

Desde la raíz del proyecto, ejecutar:

```bash
npm install
```

### Ejecutar la aplicación

```bash
npm start
```

Abrir en el navegador:

```text
http://localhost:4200
```

También se puede ejecutar la aplicación y abrir automáticamente el navegador mediante:

```bash
npx ng serve app --open
```

### Compilar la aplicación

```bash
npm run build
```

## Arquitectura

El proyecto utiliza una arquitectura organizada por funcionalidades (*feature-based*) y componentes standalone de Angular, separando las responsabilidades para facilitar el mantenimiento y la escalabilidad.

```text
src/
├── app/
│   ├── core/
│   ├── features/
│   │   ├── tasks/
│   │   └── categories/
│   ├── shared/
│   └── home/
├── environments/
├── assets/
└── theme/
```

- **Core:** servicios, modelos y constantes.
- **Features:** funcionalidades de tareas y categorías.
- **Shared:** componentes reutilizables.
- **Home:** pantalla principal y navegación.
- **Environments:** configuración de Firebase.

## Gestión del estado

Se utilizan Angular Signals para gestionar el estado reactivo de la aplicación y `computed()` para calcular valores derivados, como las tareas filtradas, el progreso y la paginación.

El estado se centraliza en `TaskStore`, mientras que la persistencia local se gestiona mediante `ListStorageService`.

También se utiliza la estrategia de detección de cambios `OnPush` para optimizar la actualización de los componentes.

## Firebase Remote Config

La aplicación permite activar o desactivar el resumen de progreso mediante el parámetro `show_progress_summary`, sin necesidad de generar una nueva versión de la aplicación.

La configuración remota se gestiona mediante `RemoteConfigService`.

## Optimización del rendimiento

- Paginación de 5 tareas por página.
- Detección de cambios mediante OnPush.
- Valores derivados mediante Signals y computed.
- Identificación de elementos mediante `track task.id`.
- Búsqueda con debounce de 300 milisegundos.

## Pruebas y calidad de código

Ejecutar pruebas unitarias:

```bash
npm run test:unit
```

Instalar los navegadores de Playwright:

```bash
npx playwright install
```

Ejecutar pruebas E2E:

```bash
npm run test:e2e
```

Ejecutar todas las pruebas:

```bash
npm test
```

Validar la calidad del código:

```bash
npm run lint
```

## Autor

Carlos Enrique Garizado Osorio – Ingeniero de Sistemas.