'use client'

export interface TextProps {
  text?: string
  color?: string
  size?: 'sm' | 'base' | 'lg' | 'xl'
  align?: 'left' | 'center' | 'right'
}

export default function Text({
  text = 'Text content goes here.',
  color = 'text-text-secondary',
  size = 'base',
  align = 'center',
}: TextProps) {
  return (
    <p className={`text-${size} ${color} text-${align} px-6 py-2 whitespace-pre-line`}>
      {text}
    </p>
  )
}
