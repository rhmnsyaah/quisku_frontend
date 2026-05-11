import { useState } from 'react';
import { api } from '../../api';
import { UserPlus, User, Lock, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Register({ onSwitch }) {
  const [formData, setFormData] = useState({ username: '', password: '', role: 'user' });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Role otomatis terkirim sebagai 'user'
      await api.post('/register', formData);
      setShowSuccess(true);
    } catch (err) { 
      alert('Gagal mendaftar, coba username lain.'); 
    }
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200 border border-slate-100 w-full max-w-md animate-in fade-in zoom-in duration-300">
      <div className="mb-8 text-center md:text-left">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">Buat Akun.</h2>
        <p className="text-slate-400 text-sm mt-1 font-medium italic">Daftar sebagai Siswa untuk mulai kuis.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Username</label>
          <div className="relative">
            <User className="absolute left-4 top-4 text-slate-300" size={18} />
            <input 
              type="text" 
              required 
              value={formData.username}
              onChange={e => setFormData({...formData, username: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 p-4 pl-12 rounded-2xl outline-none focus:border-sky-500 focus:bg-white transition-all font-medium"
              placeholder="Username baru" 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-4 text-slate-300" size={18} />
            <input 
              type="password" 
              required 
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 p-4 pl-12 rounded-2xl outline-none focus:border-sky-500 focus:bg-white transition-all font-medium"
              placeholder="Min. 6 Karakter" 
            />
          </div>
        </div>

        {/* Hidden Input Role (Opsional, buat mastiin aja) */}
        <input type="hidden" value="user" />

        <button className="w-full bg-slate-900 hover:bg-sky-600 text-white p-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-slate-200 active:scale-95 group">
          Daftar Sekarang <UserPlus size={20} className="group-hover:rotate-12 transition-transform" />
        </button>
      </form>

      <p className="mt-8 text-center text-slate-500 text-sm font-medium">
        Sudah punya akun? <button onClick={onSwitch} className="text-sky-600 font-black hover:underline underline-offset-4">Masuk di sini</button>
      </p>

      {/* CUSTOM SUCCESS MODAL (Ganti Alert) */}
      {showSuccess && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-xs rounded-[2.5rem] shadow-2xl p-8 text-center animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={32} />
            </div>
            <h4 className="text-2xl font-black text-slate-800 tracking-tight">Berhasil!</h4>
            <p className="text-slate-400 text-sm mt-2 font-medium">Akun kamu sudah aktif. Silakan login untuk mulai kuis.</p>
            <button 
              onClick={onSwitch}
              className="w-full bg-sky-600 text-white py-4 rounded-2xl font-bold mt-8 flex items-center justify-center gap-2 hover:bg-sky-700 transition"
            >
              Login Sekarang <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}