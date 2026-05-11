import { useState, useEffect, useRef } from 'react';
import { api } from '../../api';
import { 
  CheckCircle2, ArrowRight, HelpCircle, Timer, 
  XCircle, AlertTriangle, Trophy, Home, ChevronRight 
} from 'lucide-react';

export default function QuizBoard({ user, onFinish }) {
  // --- States ---
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal States
  const [showAbortModal, setShowAbortModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  
  // Data Hasil Akhir
  const [resultData, setResultData] = useState({ score: 0, details: [] });
  
  // Timer State (600 detik = 10 menit)
  const [timeLeft, setTimeLeft] = useState(600);
  const timerRef = useRef(null);

  // --- 1. Load Data Soal ---
  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const res = await api.get('/questions');
        setQuestions(res.data);
      } catch (e) {
        console.error("Gagal memuat kuis");
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, []);

  // --- 2. Anti-Reload Logic ---
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (!showResultModal) {
        e.preventDefault();
        e.returnValue = ''; 
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [showResultModal]);

  // --- 3. Timer Logic ---
  useEffect(() => {
    if (!loading && questions.length > 0 && !showResultModal) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            submitQuiz(); 
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [loading, questions, showResultModal]);

  // --- 4. Functions ---
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSelect = (option) => {
    const newAnswers = [...answers];
    newAnswers[currentIdx] = { questionId: questions[currentIdx].id, answer: option };
    setAnswers(newAnswers);
  };

  const submitQuiz = async () => {
    clearInterval(timerRef.current);
    try {
      const res = await api.post('/submit', { userId: user.id, answers });
      setResultData(res.data);
      localStorage.setItem('lastScore', res.data.score);
      setShowResultModal(true);
    } catch (e) {
      console.error("Gagal mengirim jawaban");
    }
  };

  if (loading) return (
    <div className="py-20 text-center font-black text-slate-300 animate-pulse uppercase tracking-[0.3em] text-xs">
      Menyusun Lembar Soal...
    </div>
  );

  const currentQ = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto pb-20 animate-in fade-in zoom-in duration-500">
      
      {/* HEADER: Timer & Batalkan */}
      <div className="flex justify-between items-center mb-6">
        <div className={`px-4 py-2 rounded-2xl font-black border flex items-center gap-2 transition-all ${timeLeft < 60 ? 'bg-red-50 border-red-100 text-red-500 animate-pulse' : 'bg-white border-slate-200 text-slate-700'}`}>
          <Timer size={18} />
          <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
        </div>
        
        <button 
          onClick={() => setShowAbortModal(true)}
          className="flex items-center gap-1 text-slate-400 hover:text-red-500 font-bold text-xs transition"
        >
          <XCircle size={16} /> Batalkan Kuis
        </button>
      </div>

      {/* PROGRESS BAR */}
      <div className="space-y-2 mb-8">
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-sky-600 transition-all duration-500" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">
          Soal {currentIdx + 1} dari {questions.length}
        </p>
      </div>

      {/* QUESTION CARD */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm text-center mb-6">
        <div className="w-10 h-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center mx-auto mb-4">
          <HelpCircle size={20} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 leading-relaxed">
          {currentQ?.question}
        </h3>
      </div>

      {/* OPTIONS */}
      <div className="grid grid-cols-1 gap-3">
        {currentQ?.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(opt)}
            className={`p-5 rounded-2xl border-2 text-left font-bold transition-all flex items-center justify-between group ${
              answers[currentIdx]?.answer === opt 
              ? 'border-sky-600 bg-sky-50 text-sky-700 shadow-md shadow-sky-100' 
              : 'border-slate-100 bg-white text-slate-500 hover:border-slate-300'
            }`}
          >
            <span className="flex items-center gap-4">
              <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs transition-colors ${
                answers[currentIdx]?.answer === opt ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
            </span>
            {answers[currentIdx]?.answer === opt && <CheckCircle2 size={20} className="text-sky-600" />}
          </button>
        ))}
      </div>

      {/* FOOTER NAVIGATION */}
      <div className="flex gap-4 mt-10">
        <button 
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx(currentIdx - 1)}
          className="flex-1 py-4 font-bold text-slate-400 disabled:opacity-0 transition"
        >
          Kembali
        </button>
        
        {currentIdx < questions.length - 1 ? (
          <button 
            disabled={!answers[currentIdx]}
            onClick={() => setCurrentIdx(currentIdx + 1)}
            className="flex-[2] bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition disabled:opacity-50"
          >
            Selanjutnya
          </button>
        ) : (
          <button 
            disabled={!answers[currentIdx]}
            onClick={submitQuiz}
            className="flex-[2] bg-sky-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-sky-100 hover:bg-sky-700 transition disabled:opacity-50"
          >
            Selesaikan Kuis
          </button>
        )}
      </div>

      {/* RESULT MODAL (SCORE + PEMBAHASAN) */}
      {showResultModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-8 text-center animate-in zoom-in duration-300 my-auto">
            {!showDetails ? (
              // Tampilan Skor Utama
              <>
                <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-3">
                  <Trophy size={48} />
                </div>
                <h4 className="text-3xl font-black text-slate-800 tracking-tight">Kuis Selesai!</h4>
                <div className="my-8 py-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Skor Akhir Kamu</p>
                    <h2 className="text-6xl font-black text-sky-600 mt-2">{resultData.score}</h2>
                </div>
                <div className="flex flex-col gap-3">
                    <button 
                        onClick={() => setShowDetails(true)}
                        className="w-full bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition"
                    >
                        Lihat Pembahasan <ChevronRight size={18} />
                    </button>
                    <button onClick={onFinish} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
                        <Home size={18} /> Selesai
                    </button>
                </div>
              </>
            ) : (
              // Tampilan List Pembahasan
              <div className="text-left animate-in fade-in">
                <div className="flex justify-between items-center mb-6">
                    <h4 className="font-black text-xl text-slate-800">Pembahasan</h4>
                    <button onClick={() => setShowDetails(false)} className="text-sky-600 font-bold text-xs">Kembali</button>
                </div>
                
                <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                    {resultData.details.map((item, idx) => (
                        <div key={idx} className={`p-4 rounded-2xl border ${item.isCorrect ? 'border-emerald-100 bg-emerald-50/50' : 'border-red-100 bg-red-50/50'}`}>
                            <p className="text-xs font-bold text-slate-700 leading-relaxed mb-2">{idx + 1}. {item.question}</p>
                            <div className="space-y-1">
                                <p className={`text-[10px] font-bold ${item.isCorrect ? 'text-emerald-600' : 'text-red-500'}`}>
                                    Jawaban Kamu: {item.userAnswer}
                                </p>
                                {!item.isCorrect && (
                                    <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">
                                        Seharusnya: {item.correctAnswer}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <button onClick={onFinish} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold mt-8 flex items-center justify-center gap-2">
                    <Home size={18} /> Keluar ke Menu
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ABORT MODAL */}
      {showAbortModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
          <div className="bg-white w-full max-w-xs rounded-3xl p-8 text-center shadow-2xl animate-in zoom-in duration-200">
            <AlertTriangle size={40} className="text-red-500 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-slate-800 tracking-tight">Batalkan Kuis?</h4>
            <p className="text-slate-400 text-sm mt-2 font-medium italic">Progres pengerjaanmu akan hilang.</p>
            <div className="flex flex-col gap-2 mt-6">
              <button onClick={onFinish} className="w-full bg-red-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-red-100 transition">Ya, Keluar</button>
              <button onClick={() => setShowAbortModal(false)} className="w-full py-3 text-slate-400 font-bold hover:text-slate-600 transition">Lanjutkan</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}