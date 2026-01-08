import { Menu, Maximize2 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 h-14 bg-accent text-white flex items-center justify-between px-5 shadow-sm">
  
      <div className="flex items-center gap-3">
        <button className="md:hidden hover:opacity-80">
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2">
          <span className="font-bold text-lg tracking-wide">
            Palgeo
          </span>
        </div>
      </div>

     
      <div className="flex items-center gap-4">
        <button className="hover:opacity-80">
          <Maximize2 size={18} />
        </button>

        <img
          src="/admin.png"
          alt="Admin"
          className="w-8 h-8 rounded-full border border-white/30"
        />
      </div>
    </header>
  );
}
