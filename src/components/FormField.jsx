import { useId } from 'react'

export default function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  required = false,
  options = [],
  rows = 3,
  inputRef,
  autoComplete,
}) {
  const id = useId()
  const errorId = `${id}-error`
  const hasError = Boolean(error)

  const sharedClasses = `w-full rounded-[16px] border px-3.5 py-2.5 text-sm text-static-black placeholder:text-placeholder-ash transition-colors duration-150 focus:outline-none ${
    hasError
      ? 'border-static-black bg-riot-pink/15'
      : 'border-static-black bg-card-white focus:bg-paper-cream'
  }`

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-static-black">
        {label}
        {required && <span className="ml-0.5 text-static-black" aria-hidden="true">*</span>}
      </label>

      {type === 'select' ? (
        <select
          ref={inputRef}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={sharedClasses}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-card-white text-static-black">
              {opt.label}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          ref={inputRef}
          id={id}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={sharedClasses}
        />
      ) : (
        <input
          ref={inputRef}
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={sharedClasses}
        />
      )}

      {hasError && (
        <p
          id={errorId}
          role="alert"
          aria-live="polite"
          className="mt-1.5 inline-block rounded-[8px] border border-static-black bg-riot-pink/20 px-2 py-0.5 text-xs font-medium text-static-black"
        >
          {error}
        </p>
      )}
    </div>
  )
}
