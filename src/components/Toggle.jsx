export default function Toggle({
  checked,
  onChange,
  leftLabel,
  rightLabel,
  badge,
  ariaLabel = 'Toggle option',
  className = '',
}) {
  return (
    <div className={`inline-flex flex-wrap items-center gap-[12px] ${className}`}>
      {leftLabel && (
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`cursor-pointer text-sm transition-colors ${
            !checked ? 'font-bold text-static-black' : 'font-medium text-hairline-smoke hover:text-static-black'
          }`}
        >
          {leftLabel}
        </button>
      )}

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-[32px] w-[56px] shrink-0 cursor-pointer items-center rounded-full border border-static-black transition-colors duration-150 ${
          checked ? 'bg-toxic-lime' : 'bg-card-white'
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute left-[4px] h-[22px] w-[22px] rounded-full bg-static-black transition-transform duration-150 ease-out"
          style={{ transform: checked ? 'translateX(24px)' : 'translateX(0px)' }}
        />
      </button>

      {rightLabel && (
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`inline-flex cursor-pointer items-center gap-[8px] text-sm transition-colors ${
            checked ? 'font-bold text-static-black' : 'font-medium text-hairline-smoke hover:text-static-black'
          }`}
        >
          <span>{rightLabel}</span>
          {badge && (
            <span className="rounded-[16px] border border-static-black bg-voltage-cyan px-[10px] py-[2px] text-xs font-bold text-static-black">
              {badge}
            </span>
          )}
        </button>
      )}
    </div>
  )
}
