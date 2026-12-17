import { Activity } from "lucide-react";

function Header() {
  return (
    <header className="mb-10 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold">Counter Dashboard</h1>
        <p className="mt-1 text-sm text-gray-400">
          Manage and monitor your counter
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
        <Activity className="text-purple-400" />
      </div>
    </header>
  );
}

export default Header;
