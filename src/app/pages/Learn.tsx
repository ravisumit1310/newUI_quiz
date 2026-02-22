import { BookOpen, Video, FileText } from "lucide-react";

export function Learn() {
  const TOPICS = [
    { title: "Number Systems", count: 12, icon: FileText, color: "bg-blue-500" },
    { title: "Algebra", count: 8, icon: Video, color: "bg-purple-500" },
    { title: "Geometry", count: 15, icon: FileText, color: "bg-green-500" },
    { title: "Data Interpretation", count: 5, icon: Video, color: "bg-pink-500" },
  ];

  return (
    <div className="flex flex-col gap-6 pb-8">
      <div className="flex items-center gap-2 mb-2 pt-4">
        <BookOpen className="w-6 h-6 text-blue-500" />
        <h1 className="text-2xl font-bold text-slate-800">Learning Hub</h1>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {TOPICS.map((topic, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-3 hover:shadow-md transition-shadow cursor-pointer">
                <div className={`w-10 h-10 rounded-full ${topic.color} flex items-center justify-center text-white`}>
                    <topic.icon className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">{topic.title}</h3>
                    <p className="text-xs text-slate-500">{topic.count} Lessons</p>
                </div>
            </div>
        ))}
      </div>
      
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-6 text-white mt-4 relative overflow-hidden">
        <div className="relative z-10">
            <h3 className="text-lg font-bold mb-2">Daily Concept</h3>
            <p className="text-slate-300 text-sm mb-4">Learn a new shortcut for calculating percentages quickly.</p>
            <button className="bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold">Watch Video</button>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4">
            <Video className="w-32 h-32" />
        </div>
      </div>
    </div>
  );
}
