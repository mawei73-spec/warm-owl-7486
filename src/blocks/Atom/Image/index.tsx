'use client'

export interface ImageBlockProps {
  src?: string
  alt?: string
  width?: number
  height?: number
  rounded?: boolean
}

export default function ImageBlock({
  src = 'https://placehold.co/800x400/1e293b/94a3b8?text=Image',
  alt = 'Image',
  rounded = true,
}: ImageBlockProps) {
  return (
    <div className="px-6 py-4 flex justify-center">
      <img
        src={src}
        alt={alt}
        className={`max-w-full h-auto ${rounded ? 'rounded-xl' : ''}`}
      />
    </div>
  )
}
