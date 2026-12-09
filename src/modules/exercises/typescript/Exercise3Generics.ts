/*
  EJERCICIO 3 — Genéricos y utility types

  Objetivo: 0 errores en este fichero (npm run typecheck).

  Recordatorio:
    const identity = <T>(value: T): T => value;    ← T es un "hueco" que se rellena al usarla
    identity(5)        → T = number
    identity("hola")   → T = string

    <T, K extends keyof T>     ← K solo puede ser una de las claves de T

    Partial<User>          todas las propiedades opcionales
    Pick<User, "id">       solo esas propiedades
    Omit<User, "id">       todas menos esas
    Readonly<User>         no se pueden reasignar
    ReturnType<typeof fn>  el tipo que devuelve una función

  Enunciado:
  Parte A · Funciones genéricas
  1. first(arr): devuelve el primer elemento. Hazla genérica para que
     first([1, 2]) sea number | undefined y first(["a"]) sea string | undefined.
  2. groupBy(items, key): agrupa por una propiedad. Que `key` solo acepte
     claves reales de los objetos (pista: K extends keyof T).

  Parte B · Tipos genéricos
  3. Crea `type ApiResponse<T>` como unión discriminada:
       { ok: true; data: T } | { ok: false; error: string }
     y úsalo en el retorno de fetchProducts.
  4. dummyjson devuelve { products: [...], total, skip, limit }.
     Crea `type Paginated = { total: number; skip: number; limit: number }`
     y `type ProductsResponse = Paginated & { products: Product[] }`.

  Parte C · Utility types (sin volver a escribir los campos de User)
  5. NewUser     = un User sin id (lo que envía el formulario de alta)
     UserPatch   = un NewUser con todo opcional (para editar solo algunos campos)
     UserPreview = solo id y name (para una lista)
     FrozenProduct = un Product que no se puede modificar
     CreatedUser = el tipo que devuelve createUser (sácalo de la función)

  Reto extra:
  - type ApiList<K extends string, T> = { [key in K]: T[] } & Paginated
    para que ApiList<"users", User> y ApiList<"products", Product> salgan del mismo tipo.
*/

export type Product = { id: number; title: string; price: number; category: string };

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

const products: Product[] = [
  { id: 1, title: "Mascara", price: 9.99, category: "beauty" },
  { id: 2, title: "Sofá", price: 499, category: "furniture" },
  { id: 3, title: "Pintalabios", price: 12.5, category: "beauty" },
];

// ─── Parte A ───
// TODO 1
export const first = (arr: any[]) => arr[0];

// TODO 2
export const groupBy = (items: any[], key: string) => {
  const result: Record<string, any[]> = {};
  for (const item of items) {
    const group = String(item[key]);
    result[group] ??= [];
    result[group].push(item);
  }
  return result;
};

// ─── Parte B ───
// TODO 3: type ApiResponse<T> = ...

// TODO 4: type Paginated = ...   type ProductsResponse = ...

export const fetchProducts = async (): Promise<ApiResponse<ProductsResponse>> => {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=5");
    if (!res.ok) return { ok: false, error: `Error ${res.status}` };
    return { ok: true, data: await res.json() };
  } catch {
    return { ok: false, error: "Network error" };
  }
};

// ─── Parte C ───
type NewUser = any; // TODO 5
type UserPatch = any;
type UserPreview = any;
type FrozenProduct = any;

export const createUser = (data: NewUser): User => ({ id: Date.now(), ...data });

export const updateUser = (user: User, patch: UserPatch): User => ({ ...user, ...patch });

type CreatedUser = any;

// ───────── Comprobaciones: NO las toques ─────────
export const okNumber: number | undefined = first([1, 2, 3]);
export const okGroups: Record<string, Product[]> = groupBy(products, "category");
export const okNew: NewUser = { name: "Ana", email: "ana@tienda.com", age: 30 };
export const okPatch: UserPatch = { age: 31 };
export const okPreview: UserPreview = { id: 1, name: "Ana" };
export const okCreated: CreatedUser = createUser(okNew);
export const okResponse: ProductsResponse = { products, total: 3, skip: 0, limit: 5 };

// @ts-expect-error — first([1, 2]) devuelve number, no string
export const badFirst: string = first([1, 2]);

// @ts-expect-error — "colour" no es una propiedad de Product
groupBy(products, "colour");

// @ts-expect-error — un NewUser no lleva id
export const badNew: NewUser = { id: 1, name: "Ana", email: "a@a.com", age: 30 };

// @ts-expect-error — el preview no tiene email
export const badPreview: UserPreview = { id: 1, name: "Ana", email: "a@a.com" };

// @ts-expect-error — CreatedUser tiene que ser un User, no any
export const badCreated: CreatedUser = "no soy un usuario";

const frozen: FrozenProduct = products[0];
// @ts-expect-error — un FrozenProduct no se puede modificar
frozen.price = 0;

export const handleResponse = (response: ApiResponse<ProductsResponse>) => {
  // @ts-expect-error — sin comprobar `ok`, `data` puede no existir
  return response.data.products;
};
