import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBasket, 
  Sparkles, 
  Trophy, 
  RotateCcw, 
  ArrowRight, 
  CheckCircle2, 
  Star,
  Gamepad2,
  Apple,
  Cherry,
  Citrus,
  Grape,
  Check
} from 'lucide-react';
import { SPANISH_NUMBERS, VEINTE_OPTIONS } from './constants';

type GameStep = 'start' | 'guess_veinte' | 'matching' | 'final';

export default function App() {
  const [step, setStep] = useState<GameStep>('start');
  const [score, setScore] = useState(0);
  const [leftSelected, setLeftSelected] = useState<number | null>(null);
  const [rightSelected, setRightSelected] = useState<number | null>(null);
  const [matches, setMatches] = useState<number[]>([]);
  const [shuffledLeft, setShuffledLeft] = useState([...SPANISH_NUMBERS].sort(() => Math.random() - 0.5).slice(0, 8));
  const [shuffledRight, setShuffledRight] = useState([...shuffledLeft].sort(() => Math.random() - 0.5));

  const resetMatching = () => {
    const subset = [...SPANISH_NUMBERS].sort(() => Math.random() - 0.5).slice(0, 8);
    setShuffledLeft(subset);
    setShuffledRight([...subset].sort(() => Math.random() - 0.5));
    setMatches([]);
    setLeftSelected(null);
    setRightSelected(null);
  };

  const handleMatch = (id: number, type: 'left' | 'right') => {
    if (matches.includes(id)) return;

    if (type === 'left') {
      if (leftSelected === id) {
        setLeftSelected(null);
      } else {
        setLeftSelected(id);
        if (rightSelected === id) {
          setMatches([...matches, id]);
          setLeftSelected(null);
          setRightSelected(null);
          setScore(s => s + 10);
        } else if (rightSelected !== null) {
          setRightSelected(null);
        }
      }
    } else {
      if (rightSelected === id) {
        setRightSelected(null);
      } else {
        setRightSelected(id);
        if (leftSelected === id) {
          setMatches([...matches, id]);
          setLeftSelected(null);
          setRightSelected(null);
          setScore(s => s + 10);
        } else if (leftSelected !== null) {
          setLeftSelected(null);
        }
      }
    }
  };

  useEffect(() => {
    if (matches.length === shuffledLeft.length && step === 'matching') {
      setTimeout(() => setStep('final'), 1000);
    }
  }, [matches, step]);

  return (
    <div className="min-h-screen bg-[#E0F2FE] text-slate-900 font-sans selection:bg-orange-200 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {step === 'start' && (
          <motion.div 
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 space-y-12"
          >
            <div className="relative">
              <motion.div 
                animate={{ rotate: [-2, 2, -2], y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="bg-white p-10 rounded-[4rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border-8 border-white ring-8 ring-orange-50"
              >
                <div className="w-56 h-56 md:w-72 md:h-72 bg-orange-400 rounded-[3rem] flex items-center justify-center text-white relative">
                  <ShoppingBasket size={140} strokeWidth={2} />
                  <motion.div 
                    animate={{ y: [0, -20, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-10 left-10 text-red-500"
                  >
                    <Apple size={48} fill="currentColor" />
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <div className="text-center space-y-6">
              <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-none">
                ՊԵԴՐՈՅԻ <span className="text-orange-500 block">ԶԱՄԲՅՈՒՂԸ</span>
              </h1>
              <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-xs">
                LEARN SPANISH NUMBERS • FUN 3D ADVENTURE
              </p>
            </div>

            <button 
              onClick={() => setStep('guess_veinte')}
              className="group px-14 py-8 bg-slate-900 text-white rounded-[2.5rem] font-black text-2xl uppercase tracking-widest hover:bg-black transition-all shadow-3xl flex items-center gap-6 active:scale-95 border-b-8 border-black"
            >
              ՍԿՍԵԼ <ArrowRight size={32} />
            </button>
          </motion.div>
        )}

        {step === 'guess_veinte' && (
          <motion.div 
            key="guess"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-6"
          >
            <div className="max-w-4xl w-full bg-white p-12 md:p-20 rounded-[4rem] shadow-3xl border-8 border-white ring-8 ring-orange-50 space-y-16">
               <div className="text-center space-y-4">
                  <p className="text-orange-500 font-black uppercase tracking-widest text-sm">ԱՌԱՋԻՆ ՓՈՒԼ</p>
                  <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter">ԳՈՒՇԱԿԻՐ <span className="text-orange-500">20</span> ԹԻՎԸ</h2>
               </div>

               <div className="grid grid-cols-2 gap-6 md:gap-8">
                  {VEINTE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        if (opt === "Veinte") {
                          setScore(100);
                          setStep('matching');
                          resetMatching();
                        } else {
                          alert("Փորձիր նորից!");
                        }
                      }}
                      className="group relative p-8 md:p-12 bg-slate-50 rounded-[3rem] border-4 border-slate-100 font-black text-3xl md:text-4xl text-slate-400 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600 transition-all shadow-xl active:translate-y-2 active:shadow-inner"
                    >
                      <div className="absolute top-4 right-8 opacity-10 group-hover:opacity-100 transition-opacity">
                        <ShoppingBasket size={32} />
                      </div>
                      {opt}
                    </button>
                  ))}
               </div>
            </div>
          </motion.div>
        )}

        {step === 'matching' && (
          <motion.div 
            key="matching"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen flex flex-col p-4 md:p-8"
          >
             <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col gap-8">
                <div className="flex items-center justify-between">
                   <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter">ՍՈՊՈՍՏԱՎԻՏ <span className="text-orange-500">ԹՎԵՐԸ</span></h2>
                   <div className="bg-white px-6 py-3 rounded-full shadow-xl border-4 border-orange-100 font-black text-xl text-orange-600">
                       {matches.length} / {shuffledLeft.length}
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 flex-1">
                   {/* Left Column (Spanish) */}
                   <div className="space-y-4">
                      <p className="text-xs font-black uppercase tracking-[0.4em] text-slate-400 mb-6">ԻՍՊԱՆԵՐԵՆ (SPANISH)</p>
                      {shuffledLeft.map((item) => (
                        <motion.button
                          key={item.id}
                          layout
                          onClick={() => handleMatch(item.id, 'left')}
                          className={`w-full p-6 md:p-8 rounded-[2.5rem] font-black text-2xl md:text-3xl text-left transition-all border-4 flex items-center justify-between shadow-lg ${
                            matches.includes(item.id) 
                              ? 'bg-emerald-500 border-emerald-400 text-white opacity-40 grayscale pointer-events-none'
                              : (leftSelected === item.id ? 'bg-orange-500 border-orange-400 text-white scale-105 shadow-2xl' : 'bg-white border-white hover:border-orange-200 text-slate-600')
                          }`}
                        >
                           {item.spanish}
                           {matches.includes(item.id) ? <CheckCircle2 size={32} /> : (leftSelected === item.id && <Sparkles size={32} />)}
                        </motion.button>
                      ))}
                   </div>

                   {/* Right Column (Armenian) */}
                   <div className="space-y-4">
                      <p className="text-xs font-black uppercase tracking-[0.4em] text-slate-400 mb-6">ՀԱՅԵՐԵՆ (ARMENIAN)</p>
                      {shuffledRight.map((item) => (
                        <motion.button
                          key={item.id}
                          layout
                          onClick={() => handleMatch(item.id, 'right')}
                          className={`w-full p-6 md:p-8 rounded-[2.5rem] font-black text-2xl md:text-3xl text-right transition-all border-4 flex items-center justify-between shadow-lg ${
                            matches.includes(item.id) 
                              ? 'bg-emerald-500 border-emerald-400 text-white opacity-40 grayscale pointer-events-none'
                              : (rightSelected === item.id ? 'bg-orange-500 border-orange-400 text-white scale-105 shadow-2xl' : 'bg-white border-white hover:border-orange-200 text-slate-600')
                          }`}
                        >
                           {rightSelected === item.id && <Sparkles size={32} />}
                           {item.armenian}
                           {matches.includes(item.id) && <CheckCircle2 size={32} />}
                        </motion.button>
                      ))}
                   </div>
                </div>
             </div>
          </motion.div>
        )}

        {step === 'final' && (
          <motion.div 
            key="final"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 space-y-12"
          >
             <div className="relative">
                <motion.div 
                  animate={{ y: [0, -40, 0], scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="w-72 h-72 md:w-96 md:h-96 bg-white rounded-[6rem] border-8 border-orange-500 shadow-3xl flex items-center justify-center relative overflow-hidden"
                >
                   <Trophy size={180} className="text-yellow-400 z-10" />
                   <motion.div 
                     animate={{ rotate: 360 }}
                     transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                     className="absolute inset-0 opacity-10"
                   >
                      <div className="grid grid-cols-4 gap-4 p-8">
                         {Array.from({ length: 16 }).map((_, i) => <Star key={i} />)}
                      </div>
                   </motion.div>
                </motion.div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-12 py-5 rounded-full font-black text-2xl shadow-xl border-4 border-white whitespace-nowrap uppercase">
                  ՀՐԱՇԱԼԻ Է!
                </div>
             </div>

             <div className="text-center">
                <p className="text-8xl md:text-[12rem] font-black text-orange-500 italic tracking-tighter leading-none">{score}</p>
                <p className="text-xs font-black text-slate-400 uppercase tracking-[1em] mt-4">FINAL SCORE</p>
             </div>

             <button 
               onClick={() => setStep('start')}
               className="px-16 py-8 bg-orange-600 text-white rounded-[3rem] font-black text-2xl uppercase tracking-widest hover:bg-orange-700 transition-all shadow-3xl active:scale-95 border-b-8 border-orange-900 flex items-center gap-4"
             >
               <RotateCcw size={32} /> ՆՈՐԻՑ ՍԿՍԵԼ
             </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D-ish Floating Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
         <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 60, ease: "linear" }} className="absolute top-20 left-20"><ShoppingBasket size={300} /></motion.div>
         <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 80, ease: "linear" }} className="absolute bottom-20 right-20 text-orange-900"><ShoppingBasket size={400} /></motion.div>
      </div>
    </div>
  );
}
