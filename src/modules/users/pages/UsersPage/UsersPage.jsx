import { Link } from "react-router";
import { USERS_URL } from "../../api";
import { useFetch } from "@/modules/core/hooks/useFetch";
import { useDebounce } from "@/modules/core/hooks/useDebounce";
import { useSearchParam } from "@/modules/core/hooks/useSearchParam";
import { UserCard } from "../../components/UserCard/UserCard";
import { SearchBar } from "@/modules/core/components/SearchBar/SearchBar";
import { EmptyMessage, ErrorMessage, Loading } from "@/modules/core/components/FetchStatus/FetchStatus";

export const UsersPage = () => {
  const [search, setSearch] = useSearchParam("q");
  const debouncedSearch = useDebounce(search, 300);

  const { data, isLoading, error } = useFetch(`${USERS_URL}?q=${encodeURIComponent(debouncedSearch)}`);
  const users = data ?? [];

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Usuarios</h1>
        <Link
          to="/usuarios/nuevo"
          className="rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
        >
          + Nuevo usuario
        </Link>
      </div>

      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar usuarios (ej: lean)"
        status={isLoading ? "Buscando..." : `${users.length} usuarios`}
      />

      {error && <ErrorMessage>{error.message}</ErrorMessage>}
      {isLoading && users.length === 0 && <Loading />}
      {!isLoading && !error && users.length === 0 && <EmptyMessage>No hay resultados</EmptyMessage>}

      <ul className={`flex flex-col gap-3 ${isLoading ? "opacity-50" : ""}`}>
        {users.map((user) => (
          <li key={user.id}>
            <UserCard user={user} to={`/usuarios/${user.id}`} />
          </li>
        ))}
      </ul>
    </section>
  );
};
