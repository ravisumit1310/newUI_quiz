import { Outlet, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Home, Trophy, BookOpen, Settings as SettingsIcon } from "lucide-react";
import { Link } from "react-router";

export function Layout() {
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans">
      <header className="fixed top-0 left-0 right-0 h-14 bg-white border-b border-slate-200 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
            <div className="bg-orange-500 rounded-full p-1">
                <Trophy className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-800">CAT Mastery</span>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full">
                <span className="text-orange-500 font-bold">🔥</span>
                <span className="text-sm font-semibold text-slate-700">12</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
                 <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80" alt="User" className="w-full h-full object-cover" />
            </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-20 pt-16 px-4 max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
            >
                <Outlet />
            </motion.div>
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe z-50 h-16">
        <div className="flex justify-around items-center h-full max-w-md mx-auto">
            <Link to="/" className={`flex flex-col items-center gap-1 p-2 ${location.pathname === '/' ? 'text-orange-500' : 'text-slate-400'}`}>
                <Home className="w-6 h-6" />
                <span className="text-[10px] font-medium">Home</span>
            </Link>
            <Link to="/leaderboard" className={`flex flex-col items-center gap-1 p-2 ${location.pathname === '/leaderboard' ? 'text-orange-500' : 'text-slate-400'}`}>
                <Trophy className="w-6 h-6" />
                <span className="text-[10px] font-medium">Rank</span>
            </Link>
            <Link to="/learn" className={`flex flex-col items-center gap-1 p-2 ${location.pathname === '/learn' ? 'text-orange-500' : 'text-slate-400'}`}>
                <BookOpen className="w-6 h-6" />
                <span className="text-[10px] font-medium">Learn</span>
            </Link>
             <Link to="/settings" className={`flex flex-col items-center gap-1 p-2 ${location.pathname === '/settings' ? 'text-orange-500' : 'text-slate-400'}`}>
                <SettingsIcon className="w-6 h-6" />
                <span className="text-[10px] font-medium">Settings</span>
            </Link>
        </div>
      </nav>
    </div>
  );
}
