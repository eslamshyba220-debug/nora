import React from 'react'
import Image from 'next/image'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1a0a2e] border-b border-white/5 px-6 py-1.5 flex justify-between items-center shadow-md">
      
      {/* لوجو الشريط العلوي */}
      <div className="flex items-center">
        <Image 
          src="/nora-logo.png" // الاسم الجديد بحروف صغيرة
          alt="NORA Logo"
          width={110}
          height={45}
          priority 
          className="object-contain"
        />
      </div>

      {/* حالة النظام */}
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