import { useState } from 'react';
import { api } from '../../api';
import { User, Lock, Eye, EyeOff, LogIn } from 'lucide-react';

export default function Login({ onLogin, onSwitch }) {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/login', formData);
      localStorage.setItem('user', JSON.stringify(res.data));
      onLogin(res.data);
    } catch (err) { alert('Username atau Password salah!'); }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 w-full max-w-md">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Selamat Datang</h2>
        <p className="text-slate-400 text-sm mt-1">Masuk untuk mulai kuis</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Username</label>
          <div className="relative">
            <User className="absolute left-3 top-3.5 text-slate-300" size={18} />
            <input type="text" required value={formData.username}
              onChange={e => setFormData({...formData, username: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 p-3 pl-10 rounded-xl outline-none focus:border-sky-500 transition"
              placeholder="Username kamu" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-slate-300" size={18} />
            <input type={showPw ? 'text' : 'password'} required value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 p-3 pl-10 pr-10 rounded-xl outline-none focus:border-sky-500 transition"
              placeholder="••••••••" />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-3.5 text-slate-400">
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button className="w-full bg-sky-600 hover:bg-sky-700 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-sky-100">
          Masuk <LogIn size={18} />
        </button>
      </form>

      <p className="mt-8 text-center text-slate-500 text-sm">
        Belum punya akun? <button onClick={onSwitch} className="text-sky-600 font-bold hover:underline">Daftar Sekarang</button>
      </p>
    </div>
  );
}