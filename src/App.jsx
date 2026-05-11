import { useState } from 'react';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import AdminDashboard from './components/Admin/AdminDashboard';
import UserDashboard from './components/User/UserDashboard';
import QuizBoard from './components/User/QuizBoard';

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [view, setView] = useState('menu'); // menu atau quiz
  const [isLoginView, setIsLoginView] = useState(true);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    window.location.reload();
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black text-sky-600 tracking-tighter uppercase">QuisKu.</h1>
        </div>
        {isLoginView ? 
          <Login onLogin={(u) => setUser(u)} onSwitch={() => setIsLoginView(false)} /> : 
          <Register onSwitch={() => setIsLoginView(true)} />
        }
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {user.role === 'admin' ? (
        <AdminDashboard user={user} onLogout={handleLogout} />
      ) : (
        <div className="max-w-5xl mx-auto px-6">
          {/* Navbar Siswa */}
          <nav className="flex justify-between items-center h-16 border-b border-slate-100 mb-8">
            <h1 className="text-xl font-black text-sky-600 uppercase">QuisKu.</h1>
            <button onClick={handleLogout} className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition">Logout</button>
          </nav>

          {/* Kondisi Tampilan Siswa */}
          {view === 'menu' ? (
            <UserDashboard user={user} onStartQuiz={() => setView('quiz')} />
          ) : (
            <QuizBoard user={user} onFinish={() => setView('menu')} />
          )}
        </div>
      )}
    </div>
  );
}

export default App;