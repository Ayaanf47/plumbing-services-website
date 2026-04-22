import React from "react";

function FormField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
  disabled,
}) {
  const describedBy = error ? `${id}-error` : undefined;

  return (
    <div className="auth-form__field">
      <label className="auth-form__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="auth-form__input"
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        disabled={disabled}
      />
      {error ? (
        <p className="auth-form__error" id={describedBy}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default FormField;

