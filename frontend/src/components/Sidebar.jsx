import  React from 'react';
import { X, LogOut } from 'lucide-react';
import logo from  "../../public/logo.png"
import profile from "../../public/user.png"

export default function Sidebar({ user }) {
  return (
    <div className="h-full flex flex-col bg-[#14367e]">
      <div className="p-4 border-b border-blue-700 flex items-center justify-between">
        <img src={logo} alt="DeepLens Logo" className="h-12 mb-4" />
        <div className="text-3xl font-bold text-white">DeepLens</div>
        <button>
          <X className="text-gray-300 w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-auto px-4 py-3 space-y-2">
        <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl mb-4">+ New Chat</button>
        <div className="text-gray-500 text-sm mt-20 text-center">No Chat History yet</div>
      </div>

      <div className="p-4 border-t border-blue-700">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 cursor-pointer">
            <img className="w-8 h-8 rounded-full" src={profile} alt="Profile" />
            <span className="text-gray-300">
              {user?.FirstName} {user?.LastName}
            </span>
          </div>
          <button
            className="flex items-center gap-2 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-950 duration-300 transition"
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}