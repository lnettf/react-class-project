// Círculo con las iniciales del nombre: "Leanne Graham" → "LG"
const getInitials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

const SIZES = {
  md: "h-12 w-12 text-base",
  lg: "h-16 w-16 text-2xl",
};

export const Avatar = ({ name, size = "md" }) => {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 ${SIZES[size]}`}
    >
      {getInitials(name)}
    </span>
  );
};
