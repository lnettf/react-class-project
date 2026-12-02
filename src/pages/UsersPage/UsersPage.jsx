import { Link, useSearchParams } from "react-router";
import { useFetch } from "../../hooks/useFetch";
import { useDebounce } from "../../hooks/useDebounce";
import { UserCard } from "../../components/UserCard/UserCard";
import { SearchBar } from "../../components/SearchBar/SearchBar";
import { EmptyMessage, ErrorMessage, Loading } from "../../components/FetchStatus/FetchStatus";

const USERS_URL = "https://jsonplaceholder.typicode.com/users";

export const UsersPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";
  const debouncedSearch = useDebounce(search, 300);

  const { data, isLoading, error } = useFetch(
    `${USERS_URL}?q=${encodeURIComponent(debouncedSearch)}`,
  );
  const users = data ?? [];

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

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
        onChange={handleSearch}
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
