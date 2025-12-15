import { NavLink } from "react-router-dom";
import { Code2, Trophy, History, LogOut, LayoutDashboard } from "lucide-react";

export default function UserSidebar({ onLogout }) {
  return (
    <div className="w-64 min-h-screen bg-white shadow-xl border-r border-gray-200 p-5 fixed">
      <h1 className="text-2xl font-bold text-orange-500 mb-10">CodeArena</h1>

      <nav className="flex flex-col gap-4 text-gray-700">

        <NavLink
          to="/user/dashboard"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-100 transition"
        >
          <LayoutDashboard size={22} /> Dashboard
        </NavLink>

        <NavLink
          to="/user/problems"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-100 transition"
        >
          <Code2 size={22} /> Solve Problems
        </NavLink>

        <NavLink
          to="/user/rank"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-100 transition"
        >
          <Trophy size={22} /> Leaderboard
        </NavLink>

        <NavLink
          to="/user/history"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-100 transition"
        >
          <History size={22} /> Submissions
        </NavLink>

        <button
          onClick={onLogout}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 text-red-500 transition mt-10"
        >
          <LogOut size={22} /> Logout
        </button>
      </nav>
    </div>
  );
}
