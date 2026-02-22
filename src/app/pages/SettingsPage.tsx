import { Settings as SettingsIcon, Bell, User, Moon, Volume2, LogOut } from "lucide-react";
import { motion } from "motion/react";

export function SettingsPage() {
  const SettingItem = ({ icon: Icon, label, value }: any) => (
    <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-medium text-slate-700">{label}</span>
      </div>
      {value && <span className="text-slate-400 text-sm">{value}</span>}
    </div>
  );

  return (
    <div className="flex flex-col gap-6 pb-8">
      <div className="flex items-center gap-2 mb-2 pt-4">
        <SettingsIcon className="w-6 h-6 text-slate-800" />
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Account</h2>
        <SettingItem icon={User} label="Profile" value="Alex Doe" />
        <SettingItem icon={Bell} label="Notifications" value="On" />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Preferences</h2>
        <SettingItem icon={Moon} label="Dark Mode" value="Off" />
        <SettingItem icon={Volume2} label="Sound Effects" value="On" />
      </div>

      <button className="mt-4 flex items-center justify-center gap-2 w-full p-4 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-colors">
        <LogOut className="w-5 h-5" />
        Log Out
      </button>
    </div>
  );
}
