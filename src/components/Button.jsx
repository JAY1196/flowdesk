import { Loader2 } from 'lucide-react'

const VARIANTS = {
  primary:
    'bg-toxic-lime text-static-black border border-static-black font-bold hover:bg-voltage-cyan active:translate-y-px',
  secondary:
    'bg-card-white text-static-black border border-static-black font-medium hover:bg-sticker-khaki active:translate-y-px',
  ghost:
    'bg-transparent text-static-black border border-transparent font-medium hover:border-static-black hover:bg-card-white active:translate-y-px',
}

const SIZES = {
  sm: 'h-[36px] px-3.5 text-sm rounded-[16px] gap-1.5',
  md: 'h-[44px] px-5 text-sm rounded-[16px] gap-2',
  lg: 'h-[48px] px-6 text-base rounded-[16px] gap-2.5',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  as: Component = 'button',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const isDisabled = disabled || loading
  const base =
    'inline-flex items-center justify-center whitespace-nowrap select-none cursor-pointer transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none'

  return (
    <Component
      type={Component === 'button' ? type : undefined}
      disabled={Component === 'button' ? isDisabled : undefined}
      aria-busy={loading || undefined}
      className={`${base} ${VARIANTS[variant] ?? VARIANTS.primary} ${SIZES[size] ?? SIZES.md} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </Component>
  )
}
