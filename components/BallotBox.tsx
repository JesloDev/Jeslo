
import React, { useState } from 'react';
import { Candidate } from '../types';
import { NIGERIA_CANDIDATES } from '../constants';

interface BallotBoxProps {
  onVote: (candidateId: string) => void;
  onBack: () => void;
}

const BallotBox: React.FC<BallotBoxProps> = ({ onVote, onBack }) => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto px-4 pb-32">
      <div className="bg-[#008751] text-white p-10 md:p-16 rounded-b-[4rem] shadow-[0_20px_50px_rgba(0,135,81,0.3)] mb-16 text-center relative overflow-hidden">
        {/* Background Design */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        
        <button 
          onClick={onBack}
          className="absolute left-8 top-10 text-white/80 hover:text-white flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all p-2 bg-white/10 rounded-xl"
        >
          <i className="fas fa-chevron-left"></i>
          <span className="hidden sm:inline">Back</span>
        </button>

        <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">Your Secret Ballot</h1>
        <p className="opacity-80 text-sm font-bold tracking-widest uppercase">2027 Presidential Elections • Nigeria</p>
        
        <div className="mt-10 inline-flex items-center gap-3 px-6 py-3 bg-black/20 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-white/10 shadow-inner">
          <i className="fas fa-lock text-emerald-300"></i>
          End-to-End Encrypted Session
        </div>
      </div>

      <div className="grid gap-6 max-w-2xl mx-auto">
        {NIGERIA_CANDIDATES.map((cand) => (
          <div
            key={cand.id}
            onClick={() => setSelected(cand.id)}
            className={`relative p-6 md:p-8 rounded-[2.5rem] border-[3px] transition-all cursor-pointer flex items-center gap-8 ${
              selected === cand.id 
                ? 'border-[#008751] bg-green-50/50 shadow-2xl ring-4 ring-green-100 -translate-y-1' 
                : 'border-white bg-white/80 hover:border-slate-200 shadow-xl shadow-slate-200/50'
            }`}
          >
            <div className={`w-16 h-16 md:w-24 md:h-24 rounded-3xl overflow-hidden shadow-2xl flex-shrink-0 transition-transform duration-500 ${selected === cand.id ? 'scale-110 rotate-3' : ''}`}>
              <img src={cand.logo} alt={cand.party} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-grow">
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase mb-3 tracking-widest ${
                selected === cand.id ? 'bg-[#008751] text-white shadow-lg shadow-green-900/20' : 'bg-slate-100 text-slate-500'
              }`}>
                {cand.party}
              </span>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-none tracking-tighter">{cand.name}</h3>
              <p className="text-slate-400 text-[11px] font-bold mt-2 uppercase tracking-tight">{cand.description}</p>
            </div>

            <div className="flex-shrink-0">
              <div className={`w-10 h-10 rounded-full border-[3px] flex items-center justify-center transition-all ${
                selected === cand.id 
                  ? 'border-[#008751] bg-[#008751] text-white scale-110 shadow-xl' 
                  : 'border-slate-200'
              }`}>
                {selected === cand.id && <i className="fas fa-check text-lg"></i>}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 w-full p-8 md:p-12 bg-gradient-to-t from-slate-100 via-slate-100/90 to-transparent z-40">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-5">
           <button
            onClick={onBack}
            className="flex-1 py-5 bg-white border-2 border-slate-200 text-slate-400 rounded-2xl font-black text-sm hover:text-slate-700 hover:border-slate-300 transition-all shadow-xl"
          >
            Review Identity
          </button>
          <button
            disabled={!selected}
            onClick={() => selected && onVote(selected)}
            className="flex-[2] py-5 bg-[#008751] hover:bg-[#006b41] disabled:bg-slate-300 text-white rounded-2xl font-black text-xl shadow-[0_20px_40px_rgba(0,135,81,0.3)] transition-all flex items-center justify-center gap-4 transform active:scale-95 group"
          >
            <i className="fas fa-check-circle text-lg group-hover:scale-125 transition-transform"></i>
            Cast Official Vote
          </button>
        </div>
      </div>
    </div>
  );
};

export default BallotBox;
