import styles from "./Input.module.css";

/**
 * Reusable form input field.
 * Works with react-hook-form via register() or Controller.
 *
 * @param {object} props
 * @param {string} props.name - Field name
 * @param {string} [props.type="text"] - Input type
 * @param {string} [props.placeholder]
 * @param {string} [props.autoComplete]
 * @param {string} [props.error] - Error message to display
 * @param {boolean} [props.disabled]
 * @param {object} [props.register] - react-hook-form register return value
 * @param {React.Ref} [props.inputRef]
 */
function Input({
  name,
  type = "text",
  placeholder,
  autoComplete,
  error,
  disabled = false,
  register,
  className = "",
  ...rest
}) {
  const inputProps = register
    ? { ...register, ...rest }
    : { name, ...rest };

  return (
    <div className={`${styles.field} ${className}`}>
      <input
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        className={error ? styles.inputError : ""}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <span id={`${name}-error`} className={styles.errorText} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default Input;
