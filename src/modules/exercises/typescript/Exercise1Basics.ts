/*
  EJERCICIO 1 — Tipos básicos, interface y type

  ¿Cómo sé si lo he hecho bien?
    npm run typecheck      (o mira los subrayados rojos del editor)
  Objetivo: 0 errores en este fichero. Al empezar ya hay errores: son tu lista de tareas.

  Recordatorio:
    let price: number = 10;          string, number, boolean, string[], null, undefined...
    type Product = { id: number; title: string; rating?: number };   ← "?" = opcional
    interface User { id: number; name: string }
    interface Admin extends User { permissions: string[] }  ≈  type Admin = User & { permissions: string[] }

  Enunciado:
  1. Crea `type Product` con: id (number), title (string), price (number),
     rating (number, OPCIONAL) y tags (array de strings).
  2. Crea `interface Address` (street, city) y `interface User` (id, name, email, address).
  3. Crea `interface Admin` que extienda User y añada `permissions: string[]`.
     Luego escribe el mismo tipo con `type` y `&` y llámalo AdminType.
  4. Anota `products` como Product[] y `users` como User[].
  5. Tipa los parámetros y lo que devuelven formatPrice, getTotal y findUser.
     findUser puede NO encontrar a nadie: ¿qué devuelve entonces?
  6. Cuando findUser esté bien tipada, getUserCity dará error. Arréglalo:
     si no hay usuario, devuelve "Desconocida".
  7. Caza del bug: cartTotal devuelve "019.9912" en vez de 31.99.
     Crea `type CartLine = { title: string; price: number }`, cambia los `any`
     por CartLine y mira dónde se queja TS. Arregla el DATO, no la función.

  Pistas:
  - Con `strict`, un parámetro sin tipo es un error ("implicitly has an 'any' type").
  - Array.find devuelve `T | undefined`.
  - `any` apaga TypeScript: todo vale y no te avisa de nada. Evítalo.

  Reto extra:
  - Haz que formatPrice acepte solo "€" o "$" como moneda.
*/

// TODO 1: type Product = { ... }

// TODO 2: interface Address { ... }  e  interface User { ... }

// TODO 3: interface Admin extends User { ... }   y   type AdminType = User & { ... }

// TODO 4: anota los tipos
export const products = [
  { id: 1, title: "Camiseta", price: 15, rating: 4.5, tags: ["ropa"] },
  { id: 2, title: "Zapatillas", price: 60, tags: ["ropa", "deporte"] },
];

export const users = [
  { id: 1, name: "Ana", email: "ana@tienda.com", address: { street: "Gran Vía 1", city: "Madrid" } },
  { id: 2, name: "Luis", email: "luis@tienda.com", address: { street: "Diagonal 2", city: "Barcelona" } },
];

// TODO 5: tipa los parámetros y el valor de retorno
export const formatPrice = (price, currency = "€") => `${price.toFixed(2)} ${currency}`;

export const getTotal = (items) => items.reduce((acc, p) => acc + p.price, 0);

export const findUser = (list, id) => list.find((u) => u.id === id);

// TODO 6: cuando findUser esté tipada, esta función dará error. ¿Por qué?
export const getUserCity = (id: number): string => {
  const user = findUser(users, id);
  return user.address.city;
};

// TODO 7: caza del bug
const cartFromApi: any[] = [
  { title: "Camiseta", price: "19.99" },
  { title: "Gorra", price: 12 },
];

export const cartTotal = (cart: any[]) => cart.reduce((acc, item) => acc + item.price, 0);

export const total = cartTotal(cartFromApi); // 😱 "019.9912" en vez de 31.99

// ───────── Comprobaciones: NO las toques ─────────
// Las líneas normales TIENEN que compilar.
// Las que llevan @ts-expect-error TIENEN que dar error: si tu tipo es demasiado
// flojo (o es `any`), TS dice "Unused '@ts-expect-error' directive".

export const okProduct: Product = { id: 3, title: "Gorra", price: 12, tags: [] };
export const okAdmin: Admin = { ...users[0], permissions: ["borrar"] };
export const okAdminType: AdminType = okAdmin;

// @ts-expect-error — a un producto no le puede faltar el título
export const badProduct: Product = { id: 4, price: 10, tags: [] };

// @ts-expect-error — el precio es un número, no un string
formatPrice("10");

// @ts-expect-error — findUser puede devolver undefined
export const _userName = findUser(users, 1).name;
