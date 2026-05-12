'use client'

import Image from 'next/image'

const photos = [
  { src: '/uploads/photo-1.png', alt: 'Landscape photograph by Sarah' },
  { src: '/uploads/photo-2.png', alt: 'Landscape photograph by Sarah' },
  { src: '/uploads/photo-3.png', alt: 'Landscape photograph by Sarah' },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans">

      {/* ── Header / Nav ── */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
        <span className="text-sm tracking-widest uppercase text-gray-400 font-medium">
          Portfolio
        </span>
        <nav className="flex gap-8 text-sm text-gray-500">
          <a href="#gallery" className="hover:text-gray-900 transition-colors">Work</a>
          <a href="#about"   className="hover:text-gray-900 transition-colors">About</a>
        </nav>
      </header>

      {/* ── Hero ── */}
      <section className="px-8 pt-24 pb-16 text-center">
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-gray-900 mb-4">
          Sarah
        </h1>
        <p className="text-lg text-gray-400 tracking-wide italic">
          Mountains and weather, mostly.
        </p>
      </section>

      {/* ── Gallery ── */}
      <section id="gallery" className="px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-[4/3] overflow-hidden bg-gray-100 group"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── About ── */}
      <section
        id="about"
        className="border-t border-gray-100 px-8 py-20 max-w-2xl mx-auto text-center"
      >
        <h2 className="text-xs tracking-widest uppercase text-gray-400 font-medium mb-8">
          About
        </h2>
        <p className="text-gray-600 leading-relaxed text-lg">
          Sarah is a landscape photographer drawn to high-altitude light and unpredictable
          skies. Working primarily in the mountain ranges of the American West, she chases
          storms, alpenglow, and the brief windows when weather turns the ordinary into
          something worth keeping.
        </p>
        <p className="mt-6 text-gray-500 leading-relaxed">
          Her work has appeared in print and online publications focused on wilderness and
          outdoor culture. She is based wherever the forecast looks interesting.
        </p>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-100 px-8 py-8 text-center text-xs text-gray-300 tracking-wide">
        © {new Date().getFullYear()} Sarah · All rights reserved
      </footer>

    </main>
  )
}
