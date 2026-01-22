
import React, { useState } from 'react';
import { VotingStep, VoterInfo } from './types';
import PVCVerification from './components/PVCVerification';
import BiometricAuth from './components/BiometricAuth';
import BallotBox from './components/BallotBox';
import BoothFinder from './components/BoothFinder';

const App: React.FC = () => {
  const [step, setStep] = useState<VotingStep>(VotingStep.WELCOME);
  const [voter, setVoter] = useState<VoterInfo | null>(null);
  const [votedCandidateId, setVotedCandidateId] = useState<string | null>(null);

  const handlePVCVerified = (info: VoterInfo) => {
    setVoter(info);
    setStep(VotingStep.BIOMETRIC_AUTH);
  };

  const handleBiometricSuccess = () => {
    setStep(VotingStep.VOTING_BALLOT);
  };

  const handleVoteCast = (candidateId: string) => {
    setVotedCandidateId(candidateId);
    setStep(VotingStep.CONFIRMATION);
  };

  const resetFlow = () => {
    setVoter(null);
    setVotedCandidateId(null);
    setStep(VotingStep.WELCOME);
  };

  const getStepNumber = (current: VotingStep) => {
    switch (current) {
      case VotingStep.PVC_VERIFICATION: return 1;
      case VotingStep.BIOMETRIC_AUTH: return 2;
      case VotingStep.VOTING_BALLOT: return 3;
      case VotingStep.CONFIRMATION: return 4;
      default: return 0;
    }
  };

  const currentStepNum = getStepNumber(step);
  const isInProcess = currentStepNum > 0 && step !== VotingStep.CONFIRMATION;

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#008751] selection:text-white">
      {/* Sovereign Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b-2 border-[#008751]/20 px-8 py-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={resetFlow}>
          <div className="w-14 h-10 overflow-hidden rounded-md shadow-lg border-2 border-white official-seal group-hover:scale-110 transition-transform duration-500">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/7/79/Flag_of_Nigeria.svg" 
              alt="Nigeria Flag" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-3xl text-slate-900 tracking-tighter leading-none italic">NaijaVote</span>
            <span className="sans-serif text-[9px] font-black text-[#008751] uppercase tracking-[0.3em] mt-1">Sovereign Digital Mandate</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6 sans-serif">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Election Cycle</span>
            <span className="text-sm font-black text-[#008751]">Presidential 2027</span>
          </div>
          <div className="h-10 w-px bg-slate-200"></div>
          <div className="h-3 w-3 rounded-full bg-[#008751] animate-pulse"></div>
        </div>
      </header>

      {/* Progress Stepper */}
      {isInProcess && (
        <div className="bg-white/40 backdrop-blur-md border-b border-gray-100 py-6">
          <div className="max-w-xl mx-auto px-6">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 z-0 rounded-full"></div>
              <div 
                className="absolute top-1/2 left-0 h-1 bg-[#008751] -translate-y-1/2 z-0 transition-all duration-1000 ease-in-out rounded-full shadow-sm"
                style={{ width: `${((currentStepNum - 1) / 2) * 100}%` }}
              ></div>
              
              {[
                { n: 1, label: 'Credential', i: 'fa-id-card' },
                { n: 2, label: 'Identity', i: 'fa-user-check' },
                { n: 3, label: 'The Vote', i: 'fa-box-archive' }
              ].map((item) => (
                <div key={item.n} className="relative z-10 flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-black transition-all duration-700 shadow-xl border-2 ${
                    currentStepNum >= item.n 
                      ? 'bg-[#008751] border-[#008751] text-white rotate-6 scale-110' 
                      : 'bg-white border-slate-200 text-slate-300'
                  }`}>
                    <i className={`fas ${item.i}`}></i>
                  </div>
                  <span className={`sans-serif text-[10px] uppercase font-black mt-3 tracking-widest ${
                    currentStepNum >= item.n ? 'text-[#008751]' : 'text-slate-400'
                  }`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <main className="flex-grow flex flex-col items-center justify-center px-6">
        {step === VotingStep.WELCOME && (
          <div className="max-w-5xl mx-auto py-20 text-center animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="inline-block px-6 py-2 bg-white/80 border-2 border-[#008751]/20 text-[#008751] rounded-full text-xs font-black mb-10 shadow-sm sans-serif italic tracking-widest">
              "UNITY AND FAITH, PEACE AND PROGRESS"
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[0.85] tracking-tighter">
              One People. <br/>
              One Nation. <span className="text-[#008751] italic">One Choice.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-700/80 mb-14 max-w-3xl mx-auto font-medium leading-relaxed italic">
              Empowering 200 million voices through an incorruptible digital mandate. 
              The future of Nigeria is now in your hands.
            </p>
            
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
              <button
                onClick={() => setStep(VotingStep.PVC_VERIFICATION)}
                className="btn-stately min-w-[300px] px-12 py-6 rounded-[2rem] font-black text-xl shadow-2xl flex items-center justify-center gap-4 active:scale-95 group"
              >
                <i className="fas fa-fingerprint text-lg group-hover:rotate-12 transition-transform"></i>
                ENTER PORTAL
              </button>
              <button
                onClick={() => setStep(VotingStep.BOOTH_FINDER)}
                className="min-w-[300px] px-12 py-6 bg-white/90 border-2 border-slate-900 text-slate-900 rounded-[2rem] font-black text-xl transition-all flex items-center justify-center gap-4 active:scale-95 shadow-xl hover:bg-slate-900 hover:text-white"
              >
                <i className="fas fa-map-location-dot"></i>
                LOCATE UNIT
              </button>
            </div>

            <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
              <FeatureCard icon="fa-shield-halved" title="State-Grade Security" desc="Encrypted identity verification adhering to the highest constitutional standards." />
              <FeatureCard icon="fa-globe-africa" title="Diaspora Franchise" desc="Bridging the gap for every Nigerian, whether in Lagos, London, or New York." />
              <FeatureCard icon="fa-bolt" title="Direct Democracy" desc="Instant verification with a transparent, decentralized audit trail." />
            </div>
          </div>
        )}

        {/* Dynamic component rendering */}
        {step === VotingStep.PVC_VERIFICATION && <div className="w-full py-12"><PVCVerification onVerified={handlePVCVerified} onGoToBooth={() => setStep(VotingStep.BOOTH_FINDER)} onBack={() => setStep(VotingStep.WELCOME)} /></div>}
        {step === VotingStep.BIOMETRIC_AUTH && <div className="w-full py-12"><BiometricAuth onSuccess={handleBiometricSuccess} onBack={() => setStep(VotingStep.PVC_VERIFICATION)} /></div>}
        {step === VotingStep.VOTING_BALLOT && <div className="w-full"><BallotBox onVote={handleVoteCast} onBack={() => setStep(VotingStep.BIOMETRIC_AUTH)} /></div>}
        
        {step === VotingStep.CONFIRMATION && (
          <div className="max-w-2xl mx-auto py-20 px-6 text-center animate-in zoom-in-95 duration-700">
            <div className="w-28 h-28 bg-[#008751] rounded-full flex items-center justify-center mx-auto mb-10 text-white shadow-[0_20px_50px_rgba(0,135,81,0.4)]">
              <i className="fas fa-check-double text-5xl animate-bounce"></i>
            </div>
            <h2 className="text-5xl font-black text-slate-900 mb-6 italic tracking-tighter">Choice Recorded.</h2>
            <p className="text-xl text-slate-700 mb-12 font-medium leading-relaxed italic">
              Thank you, Citizen <strong>{voter?.fullName}</strong>. Your vote is now a permanent pillar of our democracy.
            </p>
            <div className="vellum-card p-10 rounded-[3rem] mb-12 text-left shadow-2xl">
              <div className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
                <span className="sans-serif text-slate-400 text-[10px] font-black uppercase tracking-widest">National ID Hash</span>
                <span className="font-mono text-sm font-black text-slate-800 tracking-tighter">{voter?.voterId}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="sans-serif text-slate-400 text-[10px] font-black uppercase tracking-widest">Verification Signature</span>
                <span className="font-mono text-[11px] text-[#008751] break-all leading-tight bg-green-50/50 p-4 rounded-2xl border border-green-100">#mandate_{Math.random().toString(36).substr(2, 12)}_{Date.now()}</span>
              </div>
            </div>
            <button
              onClick={resetFlow}
              className="btn-stately w-full py-6 rounded-[2rem] font-black text-xl active:scale-95"
            >
              SECURELY DISCONNECT
            </button>
          </div>
        )}

        {step === VotingStep.BOOTH_FINDER && <div className="w-full"><BoothFinder onBack={() => setStep(VotingStep.WELCOME)} /></div>}
      </main>

      <footer className="bg-slate-900 text-white py-24 px-10 border-t-8 border-[#008751]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
            <div className="flex items-center gap-6">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Coat_of_arms_of_Nigeria.svg/1000px-Coat_of_arms_of_Nigeria.svg.png" 
                alt="Coat of Arms of Nigeria" 
                className="h-28 w-auto drop-shadow-2xl brightness-110" 
              />
              <div className="flex flex-col">
                <p className="font-black text-2xl tracking-tighter leading-tight italic">FEDERAL REPUBLIC <br/> OF NIGERIA</p>
                <p className="sans-serif text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] mt-2">INEC Election Secretariat</p>
              </div>
            </div>
            <p className="text-slate-400 text-[12px] font-medium leading-loose max-w-sm italic opacity-70">
              "The integrity of the ballot box is the first line of defense for our democracy. We guard the mandate of the people with honor and eternal vigilance."
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <div className="px-6 py-3 border border-slate-700 rounded-xl mb-6">
              <span className="sans-serif text-[10px] text-slate-500 font-black uppercase tracking-widest">Portal Version</span>
              <p className="font-mono text-xs text-[#008751] font-bold mt-1 tracking-widest">V2.7-DEC-2027</p>
            </div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Official E-Voting Initiative</p>
            <p className="text-slate-600 text-[11px] italic max-w-xs">
              © 2025 Federal Government of Nigeria. Built on the Sovereign Decentralized Mandate Ledger. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: string; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="vellum-card p-10 rounded-[3rem] group hover:-translate-y-4 transition-all duration-500 border border-white">
    <div className="w-16 h-16 bg-[#008751]/5 rounded-[1.5rem] flex items-center justify-center text-[#008751] mb-8 group-hover:bg-[#008751] group-hover:text-white transition-all duration-500 shadow-inner">
      <i className={`fas ${icon} text-2xl`}></i>
    </div>
    <h3 className="font-black text-slate-900 text-2xl mb-4 tracking-tighter italic">{title}</h3>
    <p className="text-slate-500 text-sm font-medium leading-relaxed italic">{desc}</p>
  </div>
);

export default App;
