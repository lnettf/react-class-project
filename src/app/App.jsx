import { Route, Routes } from "react-router";
import { ProductList } from "@/modules/exercises/components/ProductList";
import { PRODUCTS_LIST } from "@/modules/exercises/data/products";
import { UseEffectExercises } from "@/modules/exercises/use-effect/UseEffectExercises";
import { RouterExercises } from "@/modules/exercises/react-router/RouterExercises";
import { FormsExercises } from "@/modules/exercises/forms/FormsExercises";
import { CounterExample } from "@/modules/exercises/use-state/CounterExample";
import { CustomHooksExercises } from "@/modules/exercises/custom-hooks/CustomHooksExercises";
import { ContextExercises } from "@/modules/exercises/context/ContextExercises";
import { TypeScriptExercises } from "@/modules/exercises/typescript/TypeScriptExercises";
import { ExercisesLayout } from "@/modules/exercises/ExercisesLayout";
import { ExercisesHome } from "@/modules/exercises/ExercisesHome";
import { MainLayout } from "@/modules/core/layouts/MainLayout";
import { HomePage } from "@/modules/home/pages/HomePage/HomePage";
import { NotFoundPage } from "@/modules/core/pages/NotFoundPage/NotFoundPage";
import { ProductsPage } from "@/modules/products/pages/ProductsPage/ProductsPage";
import { ProductDetailPage } from "@/modules/products/pages/ProductDetailPage/ProductDetailPage";
import { UsersPage } from "@/modules/users/pages/UsersPage/UsersPage";
import { UserDetailPage } from "@/modules/users/pages/UserDetailPage/UserDetailPage";
import { NewUserPage } from "@/modules/users/pages/NewUserPage/NewUserPage";

/*
  PROYECTO · MI TIENDA — SOLUCIÓN

  - Ruta "layout" sin path: <MainLayout /> pinta la cabecera y un <Outlet />
    donde aparece la página hija.
  - "/usuarios/nuevo" y "/usuarios/:userId" no chocan: React Router elige
    la ruta más específica, da igual el orden.
*/

export const App = () => {
  return (
    <Routes>
      {/* ───────── TIENDA ───────── */}
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="productos" element={<ProductsPage />} />
        <Route path="productos/:productId" element={<ProductDetailPage />} />
        <Route path="usuarios" element={<UsersPage />} />
        <Route path="usuarios/nuevo" element={<NewUserPage />} />
        <Route path="usuarios/:userId" element={<UserDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* ───────── EJERCICIOS ───────── */}
      <Route path="/ejercicios" element={<ExercisesLayout />}>
        <Route index element={<ExercisesHome />} />
        <Route path="use-state" element={<CounterExample />} />
        <Route
          path="use-effect"
          element={
            <>
              <ProductList products={PRODUCTS_LIST} />
              <UseEffectExercises />
            </>
          }
        />
        {/* El "/*" deja que RouterExercises tenga sus propias rutas dentro */}
        <Route path="router/*" element={<RouterExercises />} />
        <Route path="formularios" element={<FormsExercises />} />
        <Route path="custom-hooks" element={<CustomHooksExercises />} />
        <Route path="context" element={<ContextExercises />} />
        <Route path="typescript" element={<TypeScriptExercises />} />
      </Route>
    </Routes>
  );
};
