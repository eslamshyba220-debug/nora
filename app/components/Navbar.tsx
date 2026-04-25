import React from 'react'
import Image from 'next/image'

export default function Navbar() {
  return (
    // تقليل الـ padding من py-3 لـ py-1.5 لجعل الشريط أنحف
    <nav className="fixed top-0 w-full z-50 bg-[#1a0a2e] border-b border-white/5 px-6 py-1.5 flex justify-between items-center shadow-md">
      
      {/* --- مكان اللوجو (تم تصغير الـ width والـ height) --- */}
      <div className="flex items-center">
        <Image 
          src="/3.PNG" 
          alt="NORA Logo"
          width={110}  // صغرنا العرض من 150 لـ 110
          height={45}  // صغرنا الارتفاع ليناسب الشريط الجديد
          priority 
          className="object-contain"
        />
      </div>

      {/* --- نص حالة النظام (تصغير المسافات والخط قليلاً) --- */}
      <div className="flex items-center gap-2 border border-white/5 rounded-full px-3 py-1 bg-white/5">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
        </span>
        <div className="text-[9px] uppercase tracking-[0.15em] text-white/90 font-mono font-medium">
          Status: Deploying...
        </div>
      </div>

    </nav>
  )
}