import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";

export default function Login() {
  return (
    <div className="flex min-h-screen w-full">
      <div className="w-[50%] bg-rose-300 flex items-center justify-center text-white">
        <div className="text-center max-w-[300px]">
          <h2 className="text-xl font-bold mb-6">Welcome back!</h2>

          <div className="mx-auto bg-white p-5 rounded-2xl shadow-lg inline-block">
            <QRCodeSVG value="https://barbie.com" size={200} />
          </div>

          <p className="mt-6 text-sm">
            Scan this QR to go straight to Whimsical World
          </p>
        </div>
      </div>

      {/* Bagian kanan */}
      <div className="w-[50%] bg-white flex items-center justify-center">
        <div className="w-[80%] max-w-[450px] text-center">
          <h1 className="text-3xl font-bold text-rose-300 mb-6 cursor-default">
            WhimsyMaxxing
          </h1>

          <h3 className="text-xl font-semibold mb-8 cursor-default">Log in</h3>

          <input
            type="email"
            placeholder="Email address"
            className="w-full p-4 border border-gray-300 rounded-xl mb-3 outline-none focus:border-pink-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 border border-gray-300 rounded-xl mb-4 outline-none focus:border-pink-500"
          />

          <button
            type="button"
            className="w-full bg-rose-300 text-white py-3 rounded-full font-semibold hover:bg-pink-700 transition cursor-pointer"
          >
            Log in
          </button>

          <a
            href="#"
            className="inline-block mt-6 text-gray-700 hover:underline"
          >
            Forgot password?
          </a>
        </div>
      </div>
    </div>
  );
}
