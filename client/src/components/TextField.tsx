interface Props {
  id: string;
  label: string;
  value: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
  onChange: (v: string) => void;
}

export default function TextField({
  id,
  label,
  value,
  type = "text",
  autoComplete,
  placeholder,
  error,
  onChange,
}: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs text-neutral-600">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={!!error}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-md border border-neutral-500 px-3 text-sm outline-none placeholder:text-xs focus:border-brand focus:ring-1 focus:ring-brand"
      />
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
