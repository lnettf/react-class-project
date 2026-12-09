# Proyecto de clase · React

Proyecto del curso de React (Vite + React 19 + React Router).

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre la URL que aparece en la terminal (normalmente http://localhost:5173).

| Comando           | Qué hace                              |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga    |
| `npm run build`   | Genera la versión de producción       |
| `npm run preview` | Sirve la versión de producción        |
| `npm run lint`    | Revisa el código con Oxlint           |
| `npm run typecheck` | Revisa los tipos de TypeScript (Vite no lo hace) |

## Proyecto: Mi tienda

La propia aplicación es el proyecto del curso: una tienda en `/` con productos,
usuarios y un formulario de alta, con el diseño en Tailwind.

Enunciado y fases: [docs/PROYECTO.md](docs/PROYECTO.md)

## Páginas

| URL                       | Contenido                                       |
| ------------------------- | ----------------------------------------------- |
| `/`                       | 🛒 Proyecto: Mi tienda (inicio)                 |
| `/productos`, `/productos/:productId` | Tienda: productos                   |
| `/usuarios`, `/usuarios/nuevo`, `/usuarios/:userId` | Tienda: usuarios      |
| `/ejercicios`             | Portada de los ejercicios (menú con todas las secciones) |
| `/ejercicios/use-state`   | Ejemplo del contador con `useState`             |
| `/ejercicios/use-effect`  | Lista de productos + ejercicios de `useEffect`  |
| `/ejercicios/router`      | Introducción y ejercicios de React Router       |
| `/ejercicios/formularios` | Ejercicios de formularios                       |
| `/ejercicios/custom-hooks`| Ejemplo y ejercicio de custom hooks             |
| `/ejercicios/context`     | Ejemplo y ejercicios de Context                 |
| `/ejercicios/typescript`  | Ejercicios de TypeScript y TS en React          |

## Estructura

```
docs/
├── PROYECTO.md               # Enunciado del proyecto
└── TYPESCRIPT.md             # Práctica: migrar la tienda a TypeScript
tsconfig.json                 # strict + allowJs (se pueden mezclar .js y .ts)
src/
├── main.jsx                  # Punto de entrada: BrowserRouter + <App />
├── app/
│   ├── App.jsx               # Todas las rutas (tienda + ejercicios)
│   └── index.css
└── modules/                  # Screaming architecture: una carpeta por dominio
    ├── core/                 # Lo compartido por varios módulos
    │   ├── components/       # BackButton, FetchStatus, SearchBar
    │   ├── hooks/
    │   │   ├── useFetch.js       # data + isLoading + error + AbortController
    │   │   ├── useDebounce.js    # Espera a que el valor deje de cambiar
    │   │   ├── useSearchParam.js # Un parámetro de la URL como si fuera useState
    │   │   └── useForm.js        # Estado del formulario + validación
    │   ├── layouts/MainLayout.jsx # Cabecera + <Outlet /> de la tienda
    │   └── pages/            # NotFoundPage
    ├── home/
    │   └── pages/            # HomePage (portada de la tienda)
    ├── products/
    │   ├── api.js            # URL de la API de productos
    │   ├── components/       # ProductCard
    │   └── pages/            # ProductsPage, ProductDetailPage
    ├── users/
    │   ├── api.js            # URL de la API de usuarios
    │   ├── components/       # Avatar, UserCard
    │   └── pages/            # UsersPage, UserDetailPage, NewUserPage
    └── exercises/
        ├── Exercises.module.css  # Estilos compartidos por todos los ejercicios
        ├── ExercisesLayout.jsx   # Menú común de /ejercicios
        ├── ExercisesHome.jsx     # Portada de /ejercicios
        ├── sections.js           # Lista de secciones (menú + portada)
        ├── components/           # Product, ProductList (usados en use-effect)
        ├── data/products.js      # Datos de productos de ejemplo
        ├── use-state/            # /ejercicios/use-state (contador)
        ├── use-effect/           # /ejercicios/use-effect (+ solved/)
        ├── forms/                # /ejercicios/formularios (+ solved/)
        ├── react-router/         # /ejercicios/router (+ solved/)
        ├── custom-hooks/         # /ejercicios/custom-hooks
        ├── context/              # /ejercicios/context (+ solved/)
        └── typescript/           # /ejercicios/typescript (.ts y .tsx)
```

Imports: dentro del mismo módulo, rutas relativas; entre módulos, el alias `@/` (apunta a `src/`), p. ej. `@/modules/core/hooks/useFetch`.

Cada ejercicio tiene el enunciado y las pistas en el comentario de arriba del fichero.
Busca los `TODO` para ver qué hay que completar. Las soluciones están en las carpetas `solved/`.

## Ejercicios

### useEffect (`/ejercicios/use-effect`)

| #     | Ejercicio                 | Qué se practica                                                     |
| ----- | ------------------------- | ------------------------------------------------------------------- |
| Intro | ¿Cómo funciona useEffect? | Las 3 formas del array de dependencias y la función de limpieza     |
| 1     | Título de la pestaña      | Efecto que cambia `document.title`                                  |
| 2     | Cronómetro                | `setInterval` + limpieza con `clearInterval`                        |
| 3     | Buscador de usuarios      | `fetch` con `try/catch/finally`, filtrar en la API con `?q=`, `AbortController` |
| 4     | Repaso: buscador de productos | Debounce con `setTimeout`, `fetch` a dummyjson, reutilizar `<Product />` |

### Formularios (`/ejercicios/formularios`)

| # | Ejercicio                       | Qué se practica                                               |
| - | ------------------------------- | ------------------------------------------------------------- |
| 1 | Formulario de contacto          | `useState` con un objeto, inputs controlados, un handler por campo, `onSubmit` |
| 2 | Registro con un solo handler    | `handleChange` único con `[name]: value`, checkbox con `checked`, `<select>` |

### React Router (`/ejercicios/router`)

| # | Ejercicio             | Qué se practica                                             |
| - | --------------------- | ----------------------------------------------------------- |
| 1 | Rutas básicas         | `Routes`, `Route`, `index`, `NavLink` activo, página 404    |
| 2 | Detalle de usuario    | Rutas dinámicas `:userId`, `useParams`, `useNavigate`       |
| 3 | Búsqueda en la URL    | `useSearchParams` (`?q=`) para no perder la búsqueda        |

### Custom hooks (`/ejercicios/custom-hooks`)

| #       | Ejercicio   | Qué se practica                                                        |
| ------- | ----------- | ---------------------------------------------------------------------- |
| Ejemplo | useCounter  | Qué es un custom hook, parámetros, cada uso tiene su propio estado     |
| 1       | useToggle   | Extraer lógica repetida (tres `useState` iguales) a un hook propio     |

### TypeScript (`/ejercicios/typescript`)

Los errores de tipos se ven en el editor o con `npm run typecheck`. Cada ejercicio
empieza con errores y está terminado cuando su fichero llega a **0 errores**.

| #        | Ejercicio                          | Qué se practica                                                        |
| -------- | ---------------------------------- | ---------------------------------------------------------------------- |
| 1        | Tipos básicos (`.ts`)              | Tipos primitivos, arrays, opcionales, `interface` vs `type`, `extends` / `&`, narrowing, quitar `any` |
| 2        | Uniones de literales (`.ts`)       | `"a" \| "b"`, `Record`, `as const` + `typeof X[number]`, uniones discriminadas, `never` |
| 3        | Genéricos (`.ts`)                  | `<T>`, `K extends keyof T`, `ApiResponse<T>`, `Partial`, `Pick`, `Omit`, `Readonly`, `ReturnType` |
| 4        | Props, useState y eventos (`.tsx`) | Tipar props y `children`, `useState<User \| null>`, `ChangeEvent`, `FormEvent` |
| 5        | Context + useReducer (`.tsx`)      | Acciones como unión discriminada, reducer tipado, `createContext<T \| null>` + hook que lanza error |
| Práctica | Migrar NettShop                    | Guía paso a paso: [docs/TYPESCRIPT.md](docs/TYPESCRIPT.md)              |

## APIs que usamos

- Usuarios: https://jsonplaceholder.typicode.com/users (`?q=texto` para buscar, `/users/1` para uno)
- Productos: https://dummyjson.com/products/search?q=texto

## Siguiente paso

El proyecto de la tienda: [docs/PROYECTO.md](docs/PROYECTO.md).
