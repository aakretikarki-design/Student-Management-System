type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger"|"ghost";
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  form?: string;
};

function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
  form,
}: ButtonProps) {
  const styles = {
    primary: "rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700",
    secondary:"rounded-lg border border-slate-300 px-4 py-2 text-slate-600 hover:bg-slate-100",
    danger:" w-full rounded-xl  text-sm font-medium text-red-600 transition hover:bg-red-50 hover:text-red-700",
    // view:"flex w-full items-center rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900",
    // edit: "flex w-full items-center rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
    ghost:"rounded-lg bg-transparent font-medium text-blue-600 hover:bg-blue-50",
  };

  return (
    <button type={type} onClick={onClick} form={form} className={styles[variant]}>
      {children}
    </button>
  );
}

export default Button;
