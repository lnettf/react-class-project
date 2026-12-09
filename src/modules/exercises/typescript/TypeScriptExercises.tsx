import styles from "../Exercises.module.css";
import { Exercise4PropsState } from "./Exercise4PropsState";
import { Exercise5CartContext } from "./Exercise5CartContext";

/*
  INTRODUCCIÓN A TYPESCRIPT

  TypeScript = JavaScript + tipos. El navegador no lo entiende: Vite le quita los
  tipos al compilar. Por eso los tipos NO cambian lo que hace tu código, solo te
  avisan ANTES de ejecutarlo.

  - Vite NO comprueba los tipos (la app arranca aunque haya errores).
    Los ves en el editor (subrayado rojo) o con:  npm run typecheck
  - .ts  → código sin JSX     .tsx → componentes de React
  - Con "allowJs" en tsconfig.json, los .js/.jsx de siempre siguen funcionando
    y se pueden importar desde .ts. Así se migra un proyecto poco a poco.
*/

type PureExercise = { title: string; file: string; topics: string };

const PURE_EXERCISES: PureExercise[] = [
  {
    title: "Ejercicio 1 · Tipos básicos, interface y type",
    file: "Exercise1Basics.ts",
    topics: "string/number/boolean, arrays, opcionales (?), interface vs type, extends y &, narrowing de undefined, adiós a any",
  },
  {
    title: "Ejercicio 2 · Uniones de literales y as const",
    file: "Exercise2Literals.ts",
    topics: '"pending" | "shipped", Record<K, V>, as const + typeof X[number], uniones discriminadas y never',
  },
  {
    title: "Ejercicio 3 · Genéricos y utility types",
    file: "Exercise3Generics.ts",
    topics: "<T>, K extends keyof T, ApiResponse<T>, Partial, Pick, Omit, Readonly, ReturnType",
  },
];

const TypeScriptIntro = () => {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Introducción · ¿Cómo se hacen estos ejercicios?</h2>
      <ul className={styles.list}>
        <li>
          TypeScript solo <strong>avisa</strong>: la app funciona igual aunque haya errores de tipos.
        </li>
        <li>
          Los errores se ven en el editor o en la terminal con <code>npm run typecheck</code>.
        </li>
        <li>
          Cada ejercicio empieza con errores: son tu lista de tareas. Está terminado cuando su
          fichero tiene <strong>0 errores</strong>.
        </li>
        <li>
          Las líneas con <code>@ts-expect-error</code> del final de cada fichero son comprobaciones:
          tienen que dar error. Si tu tipo es demasiado flojo, TS dice{" "}
          <code>Unused '@ts-expect-error' directive</code>.
        </li>
      </ul>
    </section>
  );
};

export const TypeScriptExercises = () => {
  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>TypeScript</h1>
      <TypeScriptIntro />

      {PURE_EXERCISES.map((exercise) => (
        <section key={exercise.file} className={styles.card}>
          <h2 className={styles.cardTitle}>{exercise.title}</h2>
          <p>
            Fichero: <code>src/modules/exercises/typescript/{exercise.file}</code> (no se ve en la
            página, se hace en el editor).
          </p>
          <p>{exercise.topics}</p>
        </section>
      ))}

      <Exercise4PropsState />
      <Exercise5CartContext />

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>Práctica · Migrar NettShop a TypeScript</h2>
        <p>
          Pasar la tienda (<code>/productos</code>, <code>/usuarios</code>) a TypeScript paso a paso:
          tipos de la API, <code>useFetch&lt;T&gt;</code> genérico, componentes y páginas.
        </p>
        <p>
          Guía: <code>docs/TYPESCRIPT.md</code>
        </p>
      </section>
    </main>
  );
};
