import { Link } from "react-router";
import { AlertCircle } from "lucide-react";

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6">
      <AlertCircle className="w-16 h-16 text-orange-500 mb-4" />
      <h1 className="text-2xl font-bold text-slate-800 mb-2">Page Not Found</h1>
      <p className="text-slate-500 mb-6">The page you are looking for does not exist.</p>
      <Link 
        to="/" 
        className="px-6 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors"
      >
        Go Home
      </Link>
    </div>
  );
}
