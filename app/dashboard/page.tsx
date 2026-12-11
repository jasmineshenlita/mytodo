import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";

export default function Dashboard() {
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

      <main className="flex-1 p-10 bg-gray-50">
        <div className="mt-10 mb-7">
          <h1 className="text-3xl font-bold">Hello there! 👋</h1>
          <p>Let's make today productive!</p>
        </div>

        {/* total */}
        <div className="grid grid-cols-3 gap-4 mb-7">
          <div className="flex flex-col bg-blue-300 p-5 rounded-2xl bg-pink-100">
            <span className="text-3xl font-bold">12</span>
            <span className="text-sm text-gray-500">Total Todos</span>
          </div>
          <div className="flex flex-col bg-blue-300 p-5 rounded-2xl bg-pink-100">
            <span className="text-3xl font-bold">3</span>
            <span className="text-sm text-gray-500">Completed Today</span>
          </div>
          <div className="flex flex-col bg-blue-300 p-5 rounded-2xl bg-pink-100">
            <span className="text-3xl font-bold">80%</span>
            <span className="text-sm text-gray-500">Completion Rate</span>
          </div>
        </div>

        {/* To do list */}
        <div className="grid grid-cols-3 gap-6">
          {/* checkbox */}
          <div className="col-span-2 border border-gray-200 rounded-2xl p-6">
            <div className="flex justify-between">
              <h2 className="text-xl font-bold">My Todos</h2>
              <button className="bg-rose-300 text-white text-sm px-4 py-2 rounded-2xl cursor-pointer hover:bg-rose-400 transition duration-300">
                + Add Todo
              </button>
            </div>
            <hr className="my-4 border-gray-200" />
            {/* Daftar checkbox */}
          </div>

          {/* Motivation Card */}
          <div className="bg-pink-100 rounded-2xl p-6">
            <img
              src="/samoyed.png"
              alt="samoyed"
              className="h-50 mx-auto my-auto"
            />

            <h2 className="text-xl font-bold text-center text-rose-400">
              You're doing great!
            </h2>
            <p className="text-center text-gray-600">
              Keep going and make it happen ♡
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
