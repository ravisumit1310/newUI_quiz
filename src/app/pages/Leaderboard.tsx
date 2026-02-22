import { Trophy, Medal, User } from "lucide-react";

export function Leaderboard() {
  const LEADERBOARD_DATA = [
    { rank: 1, name: "Sarah J.", score: 9850, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" },
    { rank: 2, name: "Mike T.", score: 9720, avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80" },
    { rank: 3, name: "Emma W.", score: 9650, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80" },
    { rank: 4, name: "You", score: 8940, avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80", isUser: true },
    { rank: 5, name: "David L.", score: 8890, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" },
  ];

  return (
    <div className="flex flex-col gap-6 pb-8">
      <div className="flex items-center gap-2 mb-2 pt-4">
        <Trophy className="w-6 h-6 text-orange-500" />
        <h1 className="text-2xl font-bold text-slate-800">Leaderboard</h1>
      </div>

      <div className="bg-orange-500 rounded-2xl p-6 text-white shadow-lg shadow-orange-200">
        <div className="flex items-center justify-between">
          <div>
             <p className="text-orange-100 text-sm font-medium mb-1">Your current rank</p>
             <h2 className="text-4xl font-bold">#4</h2>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Medal className="w-6 h-6 text-white" />
          </div>
        </div>
        <p className="text-sm mt-4 text-orange-50 bg-white/10 w-fit px-3 py-1 rounded-full">
            Top 5% of test takers
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {LEADERBOARD_DATA.map((user) => (
            <div 
                key={user.rank}
                className={`flex items-center justify-between p-4 rounded-xl border ${user.isUser ? 'bg-orange-50 border-orange-200 shadow-sm' : 'bg-white border-slate-100'}`}
            >
                <div className="flex items-center gap-4">
                    <span className={`font-bold w-6 text-center ${user.rank <= 3 ? 'text-orange-500 text-xl' : 'text-slate-400'}`}>
                        {user.rank}
                    </span>
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                    <span className={`font-medium ${user.isUser ? 'text-slate-800' : 'text-slate-600'}`}>
                        {user.name} {user.isUser && '(You)'}
                    </span>
                </div>
                <span className="font-bold text-slate-700">{user.score}</span>
            </div>
        ))}
      </div>
    </div>
  );
}
