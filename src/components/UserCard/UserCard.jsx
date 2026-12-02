import { Link } from "react-router";

const getInitials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export const UserCard = ({ user, to }) => {
  return (
    <Link
      to={to}
      className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
        {getInitials(user.name)}
      </span>
      <div className="min-w-0">
        <p className="truncate font-semibold text-slate-800">{user.name}</p>
        <p className="truncate text-sm text-slate-500">{user.email}</p>
      </div>
      <span className="ml-auto hidden text-sm text-slate-400 sm:block">{user.address?.city}</span>
    </Link>
  );
};
