export default function Footer() {
  return (
    <footer className="py-10 border-t border-white/5 text-center">
      <p className="text-[10px] text-gray-600 uppercase tracking-[0.3em]">
        &copy; {new Date().getFullYear()} Nora Studio — All Rights Reserved
      </p>
    </footer>
  )
}