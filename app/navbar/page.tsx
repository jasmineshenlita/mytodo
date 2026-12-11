import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";

export default function Navbar() {
  return (
    <div className="flex min-h-screen w-full h-screen">
      {/* menu kiri */}
      <aside className="w-[20%] bg-rose-300 p-6 text-white">
        {/* logo */}
        <div className="flex flex-col items-center my-10">
          <span className="text-4xl text-white">✦</span>

          <h2 className="text-xl font-bold text-white">WhimsyMaxxing</h2>
        </div>

        <nav className="flex flex-col gap-3">
          <a href="#" className="p-3 rounded-4xl bg-white/30 cursor-pointer">
            Home
          </a>

          <a
            href="#"
            className="p-3 rounded-4xl hover:bg-white/30 cursor-pointer"
          >
            My Todos
          </a>

          <a
            href="#"
            className="p-3 rounded-4xl hover:bg-white/30 cursor-pointer"
          >
            Stats
          </a>

          <a
            href="#"
            className="p-3 rounded-4xl hover:bg-white/30 cursor-pointer"
          >
            Settings
          </a>

          <hr className="mt-40 mx-5 border-gray-200" />
          <button className="bg-rose-300 mx-5 text-white px-4 py-2 rounded-2xl border border-white hover:bg-white hover:text-rose-300 transition duration-500 cursor-pointer">
            Logout
          </button>
        </nav>
      </aside>
    </div>
  );
}
