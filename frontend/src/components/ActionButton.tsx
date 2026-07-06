export const ActionButton = ({
  onClick,
  label,
  icon,
  className,
}: {
  onClick: () => void;
  label: string;
  icon: JSX.Element;
  className: string;
}) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center px-4 py-2 transition ease-in-out delay-75 text-white text-sm font-medium rounded-md hover:-translate-y-1 hover:scale-110 ${className}`}
  >
    {icon}
    {label}
  </button>
);
