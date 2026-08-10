type FormFieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
};

function FormField({ label, htmlFor, error, children }: FormFieldProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-start">
        <label htmlFor={htmlFor} className="w-full text-sm font-semibold tracking-wide text-slate-700 md:w-40 md:pt-2">
          {label}
        </label>
        <div className="flex-1 space-y-2">
          <div className="min-h-11">
            {children}
          </div>
          {error && <p className="text-sm font-medium text-red-500">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default FormField;