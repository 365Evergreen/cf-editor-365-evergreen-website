import styles from "./Input.module.css";

type InputProps = {
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "search" | "tel" | "url";
  name?: string;
  value?: string;
  defaultValue?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  hint?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function Input({
  label,
  placeholder,
  type = "text",
  name,
  value,
  defaultValue,
  required = false,
  disabled = false,
  error,
  hint,
  onChange,
}: InputProps) {
  const inputId = name || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        required={required}
        disabled={disabled}
        onChange={onChange}
        className={`${styles.input} ${error ? styles.error : ""}`}
      />
      {error ? (
        <p className={styles.errorText}>{error}</p>
      ) : hint ? (
        <p className={styles.hint}>{hint}</p>
      ) : null}
    </div>
  );
}
