import Image from "next/image";

export default function About() {
  return (
    <div className="h-screen w-full flex bg-[#313338] text-white overflow-hidden">
      {/* Server Sidebar */}
      <aside className="w-[72px] bg-[#1e1f22] flex flex-col items-center py-3 gap-3">
        <div className="w-12 h-12 rounded-2xl bg-[#5865f2] flex items-center justify-center text-2xl font-bold cursor-pointer">
          D
        </div>

        <div className="w-8 border-t border-gray-700"></div>

        {["G", "🎮", "💻", "🎨", "🎵"].map((server, index) => (
          <div
            key={index}
            className="w-12 h-12 rounded-full bg-[#313338] hover:bg-[#5865f2] flex items-center justify-center cursor-pointer text-xl transition-all hover:rounded-2xl"
          >
            {server}
          </div>
        ))}

        <div className="w-12 h-12 rounded-full bg-[#313338] text-green-400 flex items-center justify-center text-2xl">
          +
        </div>
      </aside>

      {/* Channel Sidebar */}
      <aside className="w-60 bg-[#2b2d31] flex flex-col">
        <div className="h-12 px-4 flex items-center border-b border-black/20 font-bold shadow-sm">
          My Discord Server
        </div>

        <div className="p-3 flex-1 overflow-y-auto">
          <div className="text-xs font-bold text-gray-400 mb-3">
            TEXT CHANNELS
          </div>

          {["general", "announcements", "memes", "development", "random"].map(
            (channel) => (
              <div
                key={channel}
                className={`px-2 py-2 rounded-md flex items-center gap-2 mb-1 cursor-pointer ${
                  channel === "general"
                    ? "bg-[#404249] text-white"
                    : "text-gray-400 hover:bg-[#35373c] hover:text-gray-200"
                }`}
              >
                <span className="text-xl text-gray-400">#</span>
                <span>{channel}</span>
              </div>
            ),
          )}

          <div className="text-xs font-bold text-gray-400 mt-6 mb-3">
            VOICE CHANNELS
          </div>

          {["General Voice", "Gaming Room"].map((channel) => (
            <div key={channel} className="px-2 py-2 text-gray-400 flex gap-2">
              <span>🔊</span>
              {channel}
            </div>
          ))}
        </div>

        {/* User Profile */}
        <div className="h-14 bg-[#232428] px-2 flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center font-bold">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold">John Doe</p>
            <p className="text-xs text-gray-400">Online</p>
          </div>
          <span className="text-gray-400">⚙</span>
        </div>
      </aside>

      {/* Main Chat */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Chat Header */}
        <header className="h-12 px-4 flex items-center justify-between border-b border-black/20 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-xl text-gray-400">#</span>
            <span className="font-bold">general</span>
            <div className="h-5 border-l border-gray-600 mx-2"></div>
            <span className="text-sm text-gray-400 hidden md:block">
              Welcome to the server!
            </span>
          </div>

          <div className="flex items-center gap-5 text-gray-400">
            <span className="cursor-pointer">🔔</span>
            <span className="cursor-pointer">📌</span>
            <span className="cursor-pointer">👥</span>
            <div className="bg-[#1e1f22] rounded px-2 py-1 text-sm">Search</div>
          </div>
        </header>

        {/* Messages */}
        <section className="flex-1 overflow-y-auto p-5 space-y-6">
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-[#5865f2] flex items-center justify-center text-3xl mx-auto mb-3">
              #
            </div>
            <h1 className="text-2xl font-bold">Welcome to #general!</h1>
            <p className="text-gray-400 text-sm mt-2">
              This is the beginning of this channel.
            </p>
          </div>

          {[
            {
              name: "Alex",
              avatar: "A",
              color: "bg-red-500",
              time: "Today at 10:30 AM",
              message: "Hey everyone! Welcome to our Discord server 👋",
            },
            {
              name: "Sarah",
              avatar: "S",
              color: "bg-pink-500",
              time: "Today at 10:32 AM",
              message: "Hello! Happy to be here!",
            },
            {
              name: "Mike",
              avatar: "M",
              color: "bg-green-500",
              time: "Today at 10:35 AM",
              message: "Anyone working on a new project?",
            },
            {
              name: "Alex",
              avatar: "A",
              color: "bg-red-500",
              time: "Today at 10:37 AM",
              message:
                "I'm currently building a React application with Tailwind CSS.",
            },
          ].map((message, index) => (
            <div key={index} className="flex gap-4 group">
              <div
                className={`w-10 h-10 rounded-full ${message.color} flex items-center justify-center font-bold shrink-0`}
              >
                {message.avatar}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold hover:underline cursor-pointer">
                    {message.name}
                  </span>
                  <span className="text-xs text-gray-500">{message.time}</span>
                </div>
                <p className="text-[#dbdee1] text-sm mt-1">{message.message}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Message Input */}
        <div className="px-5 pb-5">
          <div className="h-12 bg-[#383a40] rounded-lg flex items-center px-4 gap-3">
            <span className="text-2xl text-gray-400 cursor-pointer">+</span>
            <span className="flex-1 text-sm text-gray-400">
              Message #general
            </span>
            <span className="text-xl text-gray-400">🎁</span>
            <span className="text-xl text-gray-400">😊</span>
          </div>
        </div>
      </main>

      {/* Member Sidebar */}
      <aside className="w-60 bg-[#2b2d31] p-4 hidden xl:block overflow-y-auto">
        <p className="text-xs font-bold text-gray-400 mb-4">ONLINE — 3</p>

        {[
          { name: "Alex", role: "Admin", avatar: "A", color: "bg-red-500" },
          { name: "Sarah", role: "Member", avatar: "S", color: "bg-pink-500" },
          { name: "Mike", role: "Member", avatar: "M", color: "bg-green-500" },
        ].map((member) => (
          <div key={member.name} className="flex items-center gap-3 mb-4">
            <div
              className={`w-9 h-9 rounded-full ${member.color} flex items-center justify-center font-bold`}
            >
              {member.avatar}
            </div>
            <div>
              <p className="text-sm font-medium">{member.name}</p>
              <p className="text-xs text-gray-500">{member.role}</p>
            </div>
          </div>
        ))}
      </aside>
    </div>
  );
}
