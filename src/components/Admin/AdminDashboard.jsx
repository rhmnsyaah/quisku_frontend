import { useState, useEffect } from 'react';
import { api } from '../../api';
import { 
  Plus, Trash2, Edit3, LayoutDashboard, BookOpen, 
  Users, Search, LogOut, ChevronRight 
} from 'lucide-react';
import ManageStudents from './ManageStudents';

export default function AdminDashboard({ user, onLogout }) {
  // State Navigasi: 'overview' | 'manage_questions' | 'manage_students'
  const [subView, setSubView] = useState('overview');
  
  const [list, setList] = useState([]);
  const [totalSiswa, setTotalSiswa] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ id: null, question: '', answer: '', options: ['', '', ''] });
  const [searchTerm, setSearchTerm] = useState("");

  const loadData = async () => {
    const config = { headers: { 'x-role': 'admin' } };
    try {
      // Ambil data soal
      const resQ = await api.get('/admin/questions', config);
      setList(resQ.data);
      
      // Ambil data user & hitung yang role-nya 'user'
      const resU = await api.get('/admin/users', config); 
      setTotalSiswa(resU.data.filter(u => u.role === 'user').length);
    } catch (e) { 
      console.error("Gagal sinkronisasi data!"); 
    }
  };

  useEffect(() => { 
    loadData();
  }, []);

  const save = async (e) => {
    e.preventDefault();
    const config = { headers: { 'x-role': 'admin' } };
    try {
      if (form.id) {
        await api.put(`/admin/questions/${form.id}`, form, config);
      } else {
        await api.post('/admin/questions', form, config);
      }
      setShowModal(false);
      loadData();
    } catch (e) { 
      alert("Gagal simpan soal! Periksa koneksi backend."); 
    }
  };

  const handleDelete = async (id) => {
    if(confirm('Hapus soal ini secara permanen?')) { 
      try {
        await api.delete(`/admin/questions/${id}`, { headers: { 'x-role': 'admin' } });
        loadData(); 
      } catch (e) {
        alert("Gagal menghapus!");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* --- NAVBAR --- */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setSubView('overview')}>
            <div className="bg-sky-600 p-1 rounded-md">
              <LayoutDashboard size={16} className="text-white" />
            </div>
            <span className="font-black text-lg text-slate-800 tracking-tighter uppercase">QuisKu.</span>
          </div>
          
          <div className="flex items-center gap-5">
            <div className="flex gap-4">
              <button 
                onClick={() => setSubView('overview')} 
                className={`text-xs font-bold transition ${subView === 'overview' ? 'text-sky-600' : 'text-slate-400 hover:text-slate-600'}`}
              >Dashboard</button>
              <button 
                onClick={() => setSubView('manage_questions')} 
                className={`text-xs font-bold transition ${subView === 'manage_questions' ? 'text-sky-600' : 'text-slate-400 hover:text-slate-600'}`}
              >Kelola Soal</button>
              <button 
                onClick={() => setSubView('manage_students')} 
                className={`text-xs font-bold transition ${subView === 'manage_students' ? 'text-sky-600' : 'text-slate-400 hover:text-slate-600'}`}
              >Kelola Siswa</button>
            </div>
            <button onClick={onLogout} className="text-xs font-bold text-red-500 hover:bg-red-50 px-2 py-1 rounded-lg transition flex items-center gap-1">
              Logout <LogOut size={14} />
            </button>
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        
        {/* VIEW 1: OVERVIEW / DASHBOARD UTAMA */}
        {subView === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Dashboard</h2>
              <p className="text-slate-400 text-sm font-medium italic">Halo Pak Guru {user.username}, semangat kerjanya!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card Kelola Soal */}
              <div 
                onClick={() => setSubView('manage_questions')} 
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-sky-300 transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800">{list.length}</h3>
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">Total Pertanyaan</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-300 group-hover:text-sky-600 transition-transform group-hover:translate-x-1" />
              </div>

              {/* Card Kelola Siswa */}
              <div 
                onClick={() => setSubView('manage_students')}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-300 transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Users size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800">{totalSiswa}</h3>
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">Siswa Terdaftar</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-300 group-hover:text-emerald-600 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: KELOLA SOAL */}
        {subView === 'manage_questions' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Kelola Soal</h2>
                <button 
                    onClick={() => { setForm({id:null, question:'', answer:'', options:['','','']}); setShowModal(true) }} 
                    className="bg-sky-600 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-md hover:bg-sky-700 transition active:scale-95 flex items-center gap-2"
                >
                    <Plus size={16} /> Tambah Soal
                </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50/30 flex justify-between items-center">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
                  <input 
                    type="text" 
                    placeholder="Cari soal..." 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-1.5 w-full bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-sky-500 transition" 
                  />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">{list.length} Item</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="text-slate-400 text-[9px] font-black uppercase tracking-widest border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-3">Pertanyaan</th>
                      <th className="px-6 py-3">Jawaban</th>
                      <th className="px-6 py-3 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-xs">
                    {list.filter(q => q.question.toLowerCase().includes(searchTerm.toLowerCase())).map((q) => (
                      <tr key={q.id} className="hover:bg-slate-50/50 transition">
                        <td className="px-6 py-4 font-semibold text-slate-700">{q.question}</td>
                        <td className="px-6 py-4">
                          <span className="text-sky-600 font-bold px-2 py-0.5 bg-sky-50 rounded border border-sky-100">{q.answer}</span>
                        </td>
                        <td className="px-6 py-4 text-center space-x-2">
                            <button onClick={() => {setForm(q); setShowModal(true)}} className="text-slate-400 hover:text-sky-600 transition"><Edit3 size={16} /></button>
                            <button onClick={() => handleDelete(q.id)} className="text-slate-400 hover:text-red-500 transition"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: KELOLA SISWA */}
        {subView === 'manage_students' && (
          <ManageStudents onBack={() => setSubView('overview')} />
        )}
      </main>

      {/* --- MODAL FORM SOAL --- */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 overflow-hidden animate-in zoom-in duration-200">
            <h3 className="text-lg font-black text-slate-800 mb-4">{form.id ? 'Edit Soal' : 'Soal Baru'}</h3>
            <form onSubmit={save} className="space-y-3">
              <textarea 
                value={form.question} 
                onChange={e => setForm({...form, question: e.target.value})} 
                className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-sky-500 text-sm font-medium" 
                rows="3" 
                placeholder="Tulis pertanyaan di sini..." 
              />
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Opsi Jawaban</label>
                {form.options.map((opt, i) => (
                  <div key={i} className="flex gap-2 items-center">
                    <span className="text-[10px] font-bold text-slate-300">{i+1}.</span>
                    <input 
                      value={opt} 
                      onChange={e => { 
                        let n = [...form.options]; 
                        n[i] = e.target.value; 
                        setForm({...form, options: n}); 
                      }} 
                      className="w-full bg-slate-50 border border-slate-200 p-2 rounded-lg outline-none focus:border-sky-500 text-xs font-medium" 
                      placeholder={`Isi pilihan ke-${i+1}`} 
                    />
                  </div>
                ))}
              </div>

              <div className="pt-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Kunci Jawaban</label>
                 <select 
                    value={form.answer} 
                    onChange={e => setForm({...form, answer: e.target.value})} 
                    className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-sky-500 text-xs font-bold cursor-pointer"
                 >
                   <option value="">-- Pilih Jawaban Yang Benar --</option>
                   {/* Filter biar cuma munculin opsi yang sudah ada isinya & pake index i sebagai key */}
                   {form.options.filter(o => o.trim() !== "").map((o, i) => (
                     <option key={i} value={o}>{o}</option>
                   ))}
                 </select>
              </div>

              <div className="flex gap-2 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2 text-sm font-bold text-slate-400">Batal</button>
                <button className="flex-1 bg-sky-600 text-white py-2 rounded-xl text-sm font-bold shadow-md hover:bg-sky-700 transition active:scale-95">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}