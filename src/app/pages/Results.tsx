import { useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Trophy, Users, BarChart2, ArrowRight, Share2, BookOpen } from "lucide-react";

export function Results() {
    const location = useLocation();
    const navigate = useNavigate();
    const { score = 3, total = 5, answers = {} } = location.state || {};

    // Mock calculations
    const accuracy = Math.round((score / total) * 100);
    const percentile = 85 + Math.round((score/total) * 14); // Mock percentile logic
    const rank = 452;
    const totalTakers = 12450;
    const marketPercentile = 92; // Percentile against market data (e.g. past CAT takers)

    const StatCard = ({ label, value, subtext, icon: Icon, color }: any) => (
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-1">
            <div className={`w-8 h-8 rounded-full ${color} flex items-center justify-center mb-2`}>
                <Icon className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs text-slate-400 font-medium uppercase">{label}</span>
            <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold text-slate-800">{value}</span>
                {subtext && <span className="text-xs text-slate-500 font-normal">{subtext}</span>}
            </div>
        </div>
    );

    return (
        <div className="flex flex-col gap-6 pb-8">
            {/* Header Section */}
            <div className="bg-orange-500 rounded-b-3xl -mx-4 px-6 pt-6 pb-12 text-white relative overflow-hidden mb-8">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                <div className="relative z-10 text-center">
                    <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg"
                    >
                        <Trophy className="w-10 h-10 text-orange-500 fill-orange-500" />
                    </motion.div>
                    <h1 className="text-3xl font-bold mb-1">Great Job!</h1>
                    <p className="text-orange-100 text-sm">You completed the daily challenge.</p>
                </div>
            </div>

            {/* Score Card - Overlapping Header */}
            <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white mx-4 rounded-2xl p-6 shadow-xl shadow-slate-200/50 -mt-16 relative z-20 border border-slate-100"
            >
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <div>
                        <span className="text-sm text-slate-500">Your Score</span>
                        <div className="text-3xl font-bold text-slate-800">{score}<span className="text-slate-300 text-xl">/{total}</span></div>
                    </div>
                    <div className="text-right">
                        <span className="text-sm text-slate-500">Accuracy</span>
                        <div className={`text-xl font-bold ${accuracy >= 80 ? 'text-green-500' : 'text-orange-500'}`}>{accuracy}%</div>
                    </div>
                </div>
                
                <div className="pt-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-xs text-slate-500">Correct: {score}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500"></div>
                        <span className="text-xs text-slate-500">Wrong: {total - score}</span>
                    </div>
                </div>
            </motion.div>

            {/* Detailed Stats Grid */}
            <div className="grid grid-cols-2 gap-4 px-4">
                <StatCard 
                    label="Global Rank" 
                    value={`#${rank}`} 
                    subtext={`of ${totalTakers}`}
                    icon={Users}
                    color="bg-blue-500"
                />
                <StatCard 
                    label="App Percentile" 
                    value={`${percentile}%`} 
                    subtext="Top 15%"
                    icon={BarChart2}
                    color="bg-purple-500"
                />
                <StatCard 
                    label="Market Percentile" 
                    value={`${marketPercentile}%`} 
                    subtext="Predicted"
                    icon={Trophy}
                    color="bg-indigo-500"
                />
                 <StatCard 
                    label="Streak" 
                    value="13 Days" 
                    subtext="+1 today"
                    icon={BarChart2}
                    color="bg-orange-500"
                />
            </div>

            {/* Actions */}
            <div className="px-4 flex flex-col gap-3">
                <button 
                    onClick={() => navigate(`/solutions/test-1`, { state: { answers } })}
                    className="w-full py-4 bg-slate-50 text-slate-700 font-bold rounded-xl border border-slate-200 flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
                >
                    <BookOpen className="w-5 h-5" />
                    View Solutions
                </button>
                
                <button className="w-full py-4 bg-orange-500 text-white font-bold rounded-xl shadow-lg shadow-orange-200 flex items-center justify-center gap-2 active:scale-95 transition-all">
                    <Share2 className="w-5 h-5" />
                    Share Results
                </button>
            </div>
        </div>
    );
}
