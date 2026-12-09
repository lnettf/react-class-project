import { useNavigate, useParams } from "react-router";
import { USERS_URL } from "../../api";
import { useFetch } from "@/modules/core/hooks/useFetch";
import { Avatar } from "../../components/Avatar/Avatar";
import { BackButton } from "@/modules/core/components/BackButton/BackButton";
import { ErrorMessage, Loading } from "@/modules/core/components/FetchStatus/FetchStatus";

const buttonClass =
  "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40";

const Field = ({ label, children }) => (
  <div>
    <dt className="text-xs uppercase tracking-wide text-slate-400">{label}</dt>
    <dd className="font-medium text-slate-800">{children}</dd>
  </div>
);

export const UserDetailPage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  // De /usuarios/1 a /usuarios/2 el componente NO se vuelve a montar:
  // como la url depende de userId, useFetch vuelve a pedir los datos
  const { data: user, isLoading, error } = useFetch(`${USERS_URL}/${userId}`);

  const id = Number(userId); // useParams devuelve strings: "1" + 1 = "11"

  return (
    <section>
      <div className="mb-6 flex flex-wrap gap-2">
        <BackButton />
        <span className="flex-1" />
        <button
          type="button"
          className={buttonClass}
          disabled={id <= 1}
          onClick={() => navigate(`/usuarios/${id - 1}`)}
        >
          ← Anterior
        </button>
        <button type="button" className={buttonClass} onClick={() => navigate(`/usuarios/${id + 1}`)}>
          Siguiente →
        </button>
      </div>

      {isLoading && <Loading />}
      {error && (
        <ErrorMessage>{error.status === 404 ? "Usuario no encontrado" : error.message}</ErrorMessage>
      )}

      {!isLoading && user && (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-4">
            <Avatar name={user.name} size="lg" />
            <div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-slate-500">@{user.username}</p>
            </div>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2">
            <Field label="Email">{user.email}</Field>
            <Field label="Teléfono">{user.phone}</Field>
            <Field label="Web">{user.website}</Field>
            <Field label="Ciudad">{user.address?.city}</Field>
            <Field label="Empresa">{user.company?.name}</Field>
          </dl>
        </article>
      )}
    </section>
  );
};
