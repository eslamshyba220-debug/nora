import React from 'react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen pt-20">
      
      {/* عرض اللوجو من فولدر public */}
      <div className="mb-10">
        <Image 
          src="/2.PNG" // تأكد أن الاسم مطابق تماماً للاسم في فولدر public
          alt="NORA Logo"
          width={300}  // تقدر تغير العرض حسب ما تشوفه مناسب للوجو
          height={150} // الارتفاع بيظبط تلقائياً لو استخدمت style={{height: 'auto'}}
          priority     // ضروري عشان اللوجو يحمل أول حاجة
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