"use client";
import Image from "next/image";
import { useState } from "react";

export default function Chat() {
  const [inputUser, setInputUser] = useState("");
  const gantiValueInput = (e) => {
    setInputUser(e.target.value);
  };
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-gray-100 dark:bg-black sm:items-start">
        <div className="flex flex-col gap-6">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              Hello, I'm Kanye West AI, chat me below !
            </h1>
          </div>
          <div className="w-full">
            <div className="mx-auto flex gap-2">
              <textarea
                value={inputUser}
                onChange={gantiValueInput}
                placeholder="Message..."
                className="flex-1 rounded-xl bg-white border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="rounded-xl bg-blue-500 px-6 text-white hover:bg-blue-600">
                Send Text
              </button>
              {inputUser}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
