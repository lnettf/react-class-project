import { Link } from "react-router";
import { Avatar } from "../Avatar/Avatar";

export const UserCard = ({ user, to }) => {
  return (
    <Link
      to={to}
      className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
    >
      <Avatar name={user.name} />
      <div className="min-w-0">
        <p className="truncate font-semibold text-slate-800">{user.name}</p>
        <p className="truncate text-sm text-slate-500">{user.email}</p>
      </div>
      <span className="ml-auto hidden text-sm text-slate-400 sm:block">{user.address?.city}</span>
    </Link>
  );
};
