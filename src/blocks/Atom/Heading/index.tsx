'use client'

export interface HeadingProps {
  text?: string
  level?: 1 | 2 | 3 | 4 | 5 | 6
  color?: string
  align?: 'left' | 'center' | 'right'
}

export default function Heading({
  text = 'Heading',
  level = 2,
  color = 'text-text-primary',
  align = 'center',
}: HeadingProps) {
  const Tag = `h${level}` as keyof HTMLElementTagNameMap
  const sizeMap: Record<number, string> = {
    1: 'text-4xl md:text-5xl',
    2: 'text-3xl md:text-4xl',
    3: 'text-2xl md:text-3xl',
    4: 'text-xl md:text-2xl',
    5: 'text-lg md:text-xl',
    6: 'text-base md:text-lg',
  }

  return (
    <Tag className={`${sizeMap[level]} font-bold ${color} text-${align} px-6 py-4`}>
      {text}
    </Tag>
  )
}
