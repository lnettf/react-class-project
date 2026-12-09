/*
  EJERCICIO 2 — Uniones de literales y `as const`

  Objetivo: 0 errores en este fichero (npm run typecheck).

  Recordatorio:
    type Size = "S" | "M" | "L";            ← solo esos 3 strings, no cualquier string
    Record<Size, string>                     ← un objeto con TODAS esas claves
    const SIZES = ["S", "M", "L"] as const;  ← readonly ["S", "M", "L"] en vez de string[]
    type Size2 = (typeof SIZES)[number];     ← "S" | "M" | "L" sacado del array

  Enunciado:
  Parte A · Estados de un pedido
  1. Cambia `type OrderStatus = string` por la unión
     "pending" | "shipped" | "delivered" | "cancelled".
  2. Anota STATUS_LABEL como Record<OrderStatus, string>.
     Prueba: añade "returned" a OrderStatus. ¿Qué pasa en STATUS_LABEL? Arréglalo.

  Parte B · Categorías con as const
  3. Pasa el ratón por encima de CATEGORIES: ¿qué tipo tiene? Añade `as const`
     y vuelve a mirarlo.
  4. Cambia `type Category = string` para que salga del array (sin repetir los textos).
     Si mañana añades una categoría al array, el tipo se actualiza solo.

  Parte C · Unión discriminada
  5. Reescribe FetchState como una unión de 4 objetos que comparten `status`:
       { status: "idle" } | { status: "loading" }
       | { status: "success"; data: string[] } | { status: "error"; message: string }
     Así TS sabe que `data` solo existe cuando status === "success".
  6. Añade un `default` al switch que guarde el estado en una variable de tipo `never`:
       default: { const _exhaustive: never = state; return _exhaustive; }
     Prueba: añade { status: "empty" } a FetchState. ¿Dónde se queja TS?

  Pistas:
  - Dentro de cada `case`, TS "estrecha" el tipo (narrowing): en "success" sabe que hay data.
  - Es la misma idea que las acciones de un reducer: { type: "add", ... } | { type: "remove", ... }
*/

// ─── Parte A ───
type OrderStatus = string; // TODO 1

// TODO 2: anota el tipo
export const STATUS_LABEL = {
  pending: "Pendiente",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
};

export const getStatusLabel = (status: OrderStatus) => STATUS_LABEL[status];

// ─── Parte B ───
export const CATEGORIES = ["beauty", "fragrances", "furniture", "groceries"]; // TODO 3

type Category = string; // TODO 4

export const filterByCategory = (items: { title: string; category: Category }[], category: Category) =>
  items.filter((item) => item.category === category);

// ─── Parte C ───
// TODO 5
type FetchState = {
  status: string;
  data?: string[];
  message?: string;
};

export const describeState = (state: FetchState): string => {
  switch (state.status) {
    case "idle":
      return "Escribe algo para buscar";
    case "loading":
      return "Cargando...";
    case "success":
      return `${state.data.length} resultados`;
    case "error":
      return `Error: ${state.message}`;
    // TODO 6: default con never
  }
};

// ───────── Comprobaciones: NO las toques ─────────
export const okLabel: string = getStatusLabel("shipped");
export const okCategory: Category = "beauty";
export const okState: FetchState = { status: "success", data: ["Mascara"] };

// @ts-expect-error — "sent" no es un estado válido
getStatusLabel("sent");

// @ts-expect-error — "toys" no está en CATEGORIES
export const badCategory: Category = "toys";

// @ts-expect-error — un "success" sin data no vale
export const badState: FetchState = { status: "success" };

// @ts-expect-error — un "loading" no tiene message
export const badLoading: FetchState = { status: "loading", message: "hola" };
