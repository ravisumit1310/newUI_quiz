import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  format,
  subDays,
  addDays,
  isSameDay,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
} from "date-fns";
import { Play, CheckCircle, Lock, Star, Flame } from "lucide-react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

// Mock data for streak tracking
const STREAK_DATA = {
  currentStreak: 12,
  longestStreak: 24,
  completedDates: [
    subDays(new Date(), 1),
    subDays(new Date(), 2),
    subDays(new Date(), 3),
    subDays(new Date(), 5),
  ],
};

const MOTIVATIONAL_MESSAGES = [
  "Ready for today's challenge?",
  "Keep that streak alive!",
  "Consistency is key!",
  "You're doing great!",
  "Time to crush CAT!",
];

export function Home() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [messageIndex, setMessageIndex] = useState(0);
  const [isBubbleVisible, setIsBubbleVisible] = useState(true);
  const today = new Date();

  useEffect(() => {
    let mounted = true;
    let timeoutId: NodeJS.Timeout;

    const runCycle = () => {
      // Show message
      if (!mounted) return;
      setIsBubbleVisible(true);

      // Hide after 2 seconds
      timeoutId = setTimeout(() => {
        if (!mounted) return;
        setIsBubbleVisible(false);

        // Wait 5 seconds then switch message and show again
        timeoutId = setTimeout(() => {
          if (!mounted) return;
          setMessageIndex((prev) => (prev + 1) % MOTIVATIONAL_MESSAGES.length);
          runCycle();
        }, 5000);
      }, 2000);
    };

    runCycle();

    return () => {
      mounted = false;
      clearTimeout(timeoutId);
    };
  }, []);

  // Generate calendar strip for current week
  const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // Monday start
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({
    start: weekStart,
    end: weekEnd,
  });

  const isDateCompleted = (date: Date) => {
    return STREAK_DATA.completedDates.some((d) =>
      isSameDay(d, date),
    );
  };

  const isDateLocked = (date: Date) => {
    return date > today;
  };

  return (
    <div className="flex flex-col gap-6 pb-8 relative">
      {/* Streak Badge */}
      <motion.div 
        className="absolute top-2 right-2 z-10"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="relative group cursor-pointer">
          {/* Pulsing Glow Effect */}
          <motion.div
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -inset-1 bg-orange-400 rounded-full blur-md opacity-40"
          />
          
          <div className="relative flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-orange-100">
            <div className="relative">
               <motion.div
                 animate={{ 
                   scale: [1, 1.2, 0.9, 1.1, 1],
                   rotate: [0, -5, 5, -3, 0],
                   filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"]
                 }}
                 transition={{ 
                   duration: 2.5, 
                   repeat: Infinity,
                   ease: "easeInOut"
                 }}
               >
                 <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
               </motion.div>
               {/* Inner spark */}
               <motion.div 
                 animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
                 transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-yellow-300 rounded-full blur-[0.5px]"
               />
            </div>
            
            <span className="font-bold text-orange-600 text-sm">
              {STREAK_DATA.currentStreak}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Mascot Section */}
      <div className="flex flex-col items-center justify-center pt-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
          className="relative w-48 h-48 mb-4"
        >
          <div className="absolute inset-0 bg-orange-100 rounded-full blur-xl opacity-50 transform scale-90 translate-y-4"></div>
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1459259591494-013098e98714?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            alt="Study Squirrel Mascot"
            className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg relative z-10"
          />

          {/* Speech Bubble */}
          <AnimatePresence mode="wait">
            {isBubbleVisible && (
              <motion.div
                key={messageIndex}
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="absolute -top-4 -right-8 bg-white px-3 py-2 rounded-2xl rounded-bl-none shadow-md border border-slate-100 z-20 whitespace-nowrap"
              >
                <p className="text-xs font-bold text-slate-700">
                  {MOTIVATIONAL_MESSAGES[messageIndex]}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <h1 className="text-2xl font-bold text-slate-800 text-center">
          Good Morning, Alex!
        </h1>
      </div>

      {/* Streak Calendar Strip */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold text-slate-700">
            This Week
          </h2>
          <span className="text-xs font-medium text-orange-500 bg-orange-50 px-2 py-1 rounded-full">
            Week 12
          </span>
        </div>
        <div className="flex justify-between">
          {weekDays.map((day, idx) => {
            const isToday = isSameDay(day, today);
            const isCompleted = isDateCompleted(day);
            const isSelected = isSameDay(day, selectedDate);
            const isFuture = day > today;

            return (
              <button
                key={idx}
                onClick={() =>
                  !isFuture && setSelectedDate(day)
                }
                disabled={isFuture}
                className={`
                                    flex flex-col items-center gap-1 p-1 rounded-lg transition-all
                                    ${isSelected ? "bg-orange-50 ring-2 ring-orange-200" : ""}
                                    ${isFuture ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
                                `}
              >
                <span className="text-[10px] font-medium text-slate-400">
                  {format(day, "EEE")}
                </span>
                <div
                  className={`
                                    w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
                                    ${
                                      isCompleted
                                        ? "bg-green-500 text-white shadow-md shadow-green-200"
                                        : isToday
                                          ? "bg-orange-500 text-white shadow-md shadow-orange-200 animate-pulse"
                                          : "bg-slate-100 text-slate-400"
                                    }
                                `}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    format(day, "d")
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() =>
          navigate(
            `/test/${format(selectedDate, "yyyy-MM-dd")}`,
          )
        }
        className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200 cursor-pointer relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-2xl"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold mb-1">
                Daily CAT Mix
              </h3>
              <p className="text-indigo-100 text-sm">
                5 questions • 15 mins
              </p>
            </div>
            <div className="bg-white/20 p-2 rounded-lg">
              <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 bg-white/20 w-fit px-4 py-2 rounded-full font-bold text-sm backdrop-blur-sm hover:bg-white/30 transition-colors">
            <Play className="w-4 h-4 fill-white" />
            Start Test
          </div>
        </div>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-2">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
            Avg. Percentile
          </span>
          <span className="text-2xl font-bold text-slate-800">
            87.5%
          </span>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[87.5%] rounded-full"></div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-2">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
            Accuracy
          </span>
          <span className="text-2xl font-bold text-slate-800">
            92%
          </span>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 w-[92%] rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}