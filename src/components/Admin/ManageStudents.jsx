import { useState, useEffect } from 'react';
import { api } from '../../api';
import { Trash2, User, ChevronLeft, Search, Users } from 'lucide-react';

export default function ManageStudents({ onBack }) {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const loadStudents = async () => {
    const config = { headers: { 'x-role': 'admin' } };
    try {
      const res = await api.get('/admin/users', config);
      // Filter cuma ambil yang rolenya 'user'
      setStudents(res.data.filter(u => u.role === 'user'));
    } catch (e) { console.error("Gagal load siswa"); }
  };

  useEffect(() => { loadStudents() }, []);

  const removeStudent = async (id) => {
    if (!confirm('Hapus akun siswa ini? Semua data skor mereka juga akan hilang.')) return;
    try {
      await api.delete(`/admin/users/${id}`, { headers: { 'x-role': 'admin' } });
      loadStudents();
    } catch (e) { alert("Gagal menghapus siswa"); }
  };

  const filtered = students.filter(s => s.username.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <button onClick={onBack} className="text-sky-600 text-sm font-bold flex items-center gap-1 mb-1 hover:underline">← Dashboard</button>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Kelola Siswa.</h2>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari username siswa..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full bg-white border border-slate-200 rounded-xl outline-none focus:border-sky-500 transition shadow-sm" 
            />
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">{students.length} Siswa Terdaftar</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100 bg-slate-50/30">
                <th className="px-8 py-4">Username</th>
                <th className="px-8 py-4">Role</th>
                <th className="px-8 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.length > 0 ? filtered.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/50 transition group">
                  <td className="px-8 py-5 flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                      <User size={16} />
                    </div>
                    <span className="font-bold text-slate-700">{s.username}</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-lg font-black text-[10px] uppercase tracking-tighter">
                      {s.role}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <button 
                      onClick={() => removeStudent(s.id)}
                      className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      title="Hapus Siswa"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="3" className="p-10 text-center text-slate-400 font-medium italic">Data siswa tidak ditemukan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}