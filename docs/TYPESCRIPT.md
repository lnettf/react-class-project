# Práctica · Migrar NettShop a TypeScript

La tienda (`/productos`, `/usuarios`) está en JavaScript. Hoy la pasamos a TypeScript
**poco a poco y sin romperla**: la app tiene que seguir funcionando después de cada paso.

## Antes de empezar

El proyecto ya está preparado:

- `tsconfig.json` con `strict: true` y `allowJs: true` → los `.js/.jsx` siguen funcionando
  y se pueden importar desde `.ts/.tsx`. Así podemos migrar fichero a fichero.
- `npm run typecheck` → revisa los tipos de todo el proyecto (Vite no lo hace).
- Para migrar un fichero: cámbiale la extensión (`.js` → `.ts`, `.jsx` → `.tsx`),
  ejecuta `npm run typecheck` y arregla los errores. Los imports no cambian:
  `import { useFetch } from "@/modules/core/hooks/useFetch"` sirve igual.

Trabaja en una rama: `git switch -c typescript`.

**Orden: de abajo arriba.** Primero lo que no depende de nada (tipos, hooks) y al final
las páginas, que lo usan todo. Si empiezas por las páginas, todo lo que importan es `any`.

```
types.ts / api.ts  →  hooks  →  componentes  →  páginas
```

---

## Paso 1 · Los tipos de los datos

Crea `src/modules/products/types.ts` y `src/modules/users/types.ts`.

Abre en el navegador una respuesta real y escribe el tipo a partir de ella. Pon solo los
campos que **usa la app**, no hace falta copiar los 30:

- https://dummyjson.com/products/1
- https://dummyjson.com/products?limit=2 (el listado viene envuelto: `{ products, total, skip, limit }`)
- https://jsonplaceholder.typicode.com/users/1

```ts
// src/modules/products/types.ts
export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  // ... sigue tú: category, rating, discountPercentage, thumbnail, images...
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};
```

✅ Comprueba: busca en las páginas qué propiedades de `product` y `user` se usan
(`product.`, `user.`). Todas tienen que estar en tu tipo.

## Paso 2 · `api.js` → `api.ts`

`src/modules/products/api.js` y `src/modules/users/api.js`. Solo cambia la extensión:
TS infiere que son `string`.

## Paso 3 · Los hooks (`src/modules/core/hooks/`)

### `useDebounce.ts`

Tiene que servir para cualquier tipo de valor → genérico.

```ts
export const useDebounce = <T>(value: T, delay = 500): T => { ... }
```

### `useFetch.ts` ⭐ (el importante)

Hoy `data` es `null` siempre para TS (`useState(null)`). Hazlo genérico para que cada
página diga qué espera:

```ts
const { data } = useFetch<ProductsResponse>(url);   // data: ProductsResponse | null
```

1. `export const useFetch = <T>(url: string) => { ... }`
2. `useState<T | null>(null)` para `data`.
3. El error tiene un `status` que `Error` no tiene. Crea una clase:

   ```ts
   export class FetchError extends Error {
     constructor(message: string, public status: number) {
       super(message);
     }
   }
   ```

   y úsala en el `throw` y en `useState<FetchError | null>(null)`.
4. En el `catch`, `err` es `unknown`: TS no te deja hacer `err.name` sin comprobarlo.
   Usa `if (err instanceof Error && err.name === "AbortError") return;`.
   ¿Qué haces si `err` no es un `FetchError`?

### `useSearchParam.ts`

Devuelve una tupla `[value, setValue]` como `useState`. Si no lo indicas, TS infiere
`(string | ((v: string) => void))[]` y `const [search, setSearch]` deja de funcionar.
Arréglalo con `as const` en el `return` o anotando el retorno: `: [string, (value: string) => void]`.

### `useForm.ts`

Genérico en los valores del formulario:

```ts
export const useForm = <T extends Record<string, unknown>>(
  initialValues: T,
  validate: (values: T) => Partial<Record<keyof T, string>>,
) => { ... }
```

`handleChange` recibe `ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>`.

✅ Comprueba: `npm run typecheck` sin errores en `core/hooks`, y la app sigue funcionando.

## Paso 4 · Componentes

Cada uno con su `type XxxProps`:

| Componente | Props |
| --- | --- |
| `products/components/ProductCard` | `{ product: Product; to: string }` |
| `users/components/UserCard`, `Avatar` | mira qué reciben y tipa |
| `core/components/FetchStatus` | `isLoading: boolean`, `error: FetchError \| null`... |
| `core/components/SearchBar` | `value: string`, `onChange: (value: string) => void`... |
| `core/components/BackButton` | |

Pistas:

- Si recibe `children`: `children: ReactNode`.
- `rating?.toFixed(1)` en ProductCard: si en tu tipo `rating` no es opcional, sobra el `?.`.

## Paso 5 · Páginas

```ts
const { productId } = useParams<{ productId: string }>();
const { data: product, isLoading, error } = useFetch<Product>(`${PRODUCTS_URL}/${productId}`);
```

- `useParams` devuelve `string | undefined` en cada parámetro. ¿Qué pasa si `productId` es `undefined`?
- `data` puede ser `null` mientras carga: TS te va a obligar a comprobarlo antes de usarlo
  (¡justo el bug que a veces daba pantalla en blanco!).
- `NewUserPage` + `UserForm`: tipa `INITIAL_FORM` y `validate` y úsalos con `useForm`.

## Paso 6 · Cerrar la migración

1. Pasa también `MainLayout`, `HomePage`, `NotFoundPage`, `App.jsx` y `main.jsx`.
2. Cuando no quede ningún `.js/.jsx` en `src/modules/products`, `users` y `core`:
   `npm run typecheck` → **0 errores**.
3. Busca `any` en lo que has migrado (`Ctrl+Shift+F` → `: any`). Cada uno es un sitio donde
   TS no te protege. ¿Puedes quitarlos?

## Reto extra

- `FetchStatus` genérico que recibe el resultado de `useFetch` y una función `children`
  que solo se llama cuando hay `data` (ya sin `null`):

  ```tsx
  <FetchStatus result={useFetch<Product>(url)}>
    {(product) => <h1>{product.title}</h1>}
  </FetchStatus>
  ```
