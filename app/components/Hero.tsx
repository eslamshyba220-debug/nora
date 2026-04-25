import React from 'react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen pt-20">
      
      {/* اللوجو المركزي الكبير */}
      <div className="mb-10">
        <Image 
          src="/hero-bg.png" // الاسم الجديد بحروف صغيرة
          alt="NORA Logo"
          width={300}
          height={150}
          priority
          className="object-contain"
        />
      </div>

      {/* نص Coming Soon */}
      <div className="flex flex-col items-center gap-2 border-t border-white/5 pt-8 w-full max-w-md">
        <p className="text-gray-400 tracking-[0.4em] uppercase text-xs md:text-sm animate-pulse text-center">
          Building Digital Excellence
        </p>
        <p className="text-blue-500 tracking-[0.2em] font-mono text-[10px] uppercase">
          [ Coming Soon ]
        </p>
      </div>

    </section>
  )
}