interface AppButtonProps {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

const AppButton: React.FC<AppButtonProps> = ({
  label,
  onClick,
  type,
  className,
}) => {
  return (
    <button
      className={`app-button ${className && className}`}
      onClick={onClick}
      type={type}
    >
      {label}
    </button>
  );
};

export default AppButton;
