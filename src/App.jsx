import { Route, Routes } from "react-router";
import { ProductList } from "./components/ProductList";
import { PRODUCTS_LIST } from "./assets/products";
import { UseEffectExercises } from "./exercises/use-effect/UseEffectExercises";
import { RouterExercises } from "./exercises/react-router/RouterExercises";
import { FormsExercises } from "./exercises/forms/FormsExercises";
import { CounterExample } from "./exercises/use-state/CounterExample";
import { CustomHooksExercises } from "./exercises/custom-hooks/CustomHooksExercises";
import { ContextExercises } from "./exercises/context/ContextExercises";
import { ExercisesLayout } from "./exercises/ExercisesLayout";
import { ExercisesHome } from "./exercises/ExercisesHome";
import { MainLayout } from "./layouts/MainLayout";
import { HomePage } from "./pages/HomePage/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";
import { ProductsPage } from "./pages/ProductsPage/ProductsPage";
import { ProductDetailPage } from "./pages/ProductDetailPage/ProductDetailPage";
import { UsersPage } from "./pages/UsersPage/UsersPage";
import { UserDetailPage } from "./pages/UserDetailPage/UserDetailPage";
import { NewUserPage } from "./pages/NewUserPage/NewUserPage";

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
      </Route>
    </Routes>
  );
};
