'use client'

import cx from '@/component/cx'

export interface ButtonProps {
  text?: string
  url?: string
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

export default function Button({
  text = 'Click Me',
  url = '#',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
}: ButtonProps) {
  const variantStyles = {
    primary: 'bg-brand hover:bg-brand-hover text-white',
    secondary: 'bg-layer-3 hover:bg-layer-2 text-text-primary',
    outline: 'border-2 border-brand text-brand hover:bg-brand hover:text-white',
  }
  const sizeStyles = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  }

  return (
    <div className={cx('px-6 py-2', fullWidth ? 'w-full' : 'flex justify-center')}>
      <a
        href={url}
        className={cx(
          'inline-block rounded-lg font-semibold transition-colors text-center',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full block'
        )}
      >
        {text}
      </a>
    </div>
  )
}
