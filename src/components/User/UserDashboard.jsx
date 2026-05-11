import { useState, useEffect } from 'react';
import { Play, Trophy, Clock, User } from 'lucide-react';

export default function UserDashboard({ user, onStartQuiz }) {
  const [lastScore, setLastScore] = useState(localStorage.getItem('lastScore') || 0);

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-3">
          <User size={14} /> User Account
        </div>
        <h2 className="text-4xl font-black text-slate-800 tracking-tight">Halo, {user.username}!</h2>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 gap-4">
        {/* Card Skor */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-2 transition hover:border-sky-200">
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <Trophy size={20} />
          </div>
          <div>
            <h3 className="text-3xl font-black text-slate-800">{lastScore}</h3>
            <p className="text-slate-400 font-bold text-[9px] uppercase tracking-widest">Skor Terakhir</p>
          </div>
        </div>

        {/* Card Waktu */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-2 transition hover:border-sky-200">
          <div className="w-10 h-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center">
            <Clock size={20} />
          </div>
          <div>
            <h3 className="text-3xl font-black text-slate-800">10</h3>
            <p className="text-slate-400 font-bold text-[9px] uppercase tracking-widest">Menit Pengerjaan</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-4">
        <button 
          onClick={onStartQuiz}
          className="w-full bg-sky-600 hover:bg-sky-700 text-white py-5 rounded-[2rem] font-black text-xl shadow-xl shadow-sky-100 flex items-center justify-center gap-3 transition-all active:scale-95 group"
        >
         
          Mulai Kuis
        </button>
      </div>

    </div>
  );
}